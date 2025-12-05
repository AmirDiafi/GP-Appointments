import { useState, useEffect } from "react";
import { useStore } from "../../store/useStore";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { Appointment } from "../../types/appointment";

const NHS_API_KEY = "YOUR_NHS_API_KEY"; // put in secure env later

export const useFindAppointmentsLogic = () => {
  const user = useStore((s) => s.user);
  const appointments = useStore((s) => s.appointments);
  const setAppointments = useStore((s) => s.setAppointments);

  const [loading, setLoading] = useState(false);
  const [gpList, setGpList] = useState([]);
  const [slots, setSlots] = useState([]);

  // Fetch GP clinics near the user (e.g. by postcode)
  const fetchGPClinics = async (postcode = "HU1") => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.nhs.uk/service-search/gp-practices?postcode=${postcode}`,
        {
          headers: { "subscription-key": NHS_API_KEY },
        }
      );

      const json = await res.json();
      setGpList(json.items || []);
    } catch (err) {
      console.log("Error loading GP clinics:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch GP appointment slots (GP Connect)
  const fetchGPSlots = async (practiceId: string) => {
    try {
      setLoading(true);

      const res = await fetch(
        `https://api.nhs.uk/appointments/Slot?status=free&schedule.actor:Identifier=${practiceId}`,
        {
          headers: { "subscription-key": NHS_API_KEY },
        }
      );

      const json = await res.json();
      setSlots(json.entry?.map((e: any) => e.resource) || []);
    } catch (err) {
      console.log("Error loading GP slots:", err);
    } finally {
      setLoading(false);
    }
  };

  // Book GP appointment
  const bookGPAppointment = async (slot: any, practiceId: string) => {
    if (!user) return { error: "Not logged in" };

    try {
      setLoading(true);

      const body = {
        resourceType: "Appointment",
        status: "booked",
        slot: [{ reference: `Slot/${slot.id}` }],
        participant: [
          {
            actor: {
              reference: `Patient/${user.uid}`,
            },
            status: "accepted",
          },
          {
            actor: {
              reference: `HealthcareService/${practiceId}`,
            },
            status: "accepted",
          },
        ],
      };

      const res = await fetch(`https://api.nhs.uk/appointments/Appointment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/fhir+json",
          "subscription-key": NHS_API_KEY,
        },
        body: JSON.stringify(body),
      });

      const json = await res.json();

      // Save to Firestore (your app history)
      const appointmentData = {
        userId: user.uid,
        date: slot.start,
        time: slot.start.substring(11, 16),
        location: practiceId,
        gpName: slot.actor?.display || "",
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(
        collection(db, "gpAppointments"),
        appointmentData
      );

      const newAppointment = {
        id: docRef.id,
        ...appointmentData,
      } as any as Appointment;
      setAppointments([...appointments, newAppointment]);

      return { success: true };
    } catch (err) {
      console.log("Error booking GP appointment:", err);
      return { error: "Failed to book GP appointment" };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGPClinics(); // load nearby GPs
  }, []);

  return {
    gpList,
    slots,
    loading,
    fetchGPSlots,
    bookGPAppointment,
  };
};
