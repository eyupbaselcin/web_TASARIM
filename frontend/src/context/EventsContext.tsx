import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, EventInput } from "../types/campus-event";
import EventsContext from "./events-context";

export function EventsProvider({ children }: { children: ReactNode }) {
  // Başlangıç değeri sahte liste değil, boş dizi
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Uygulama ilk açıldığında bir kez listeyi iste (bağımlılık dizisi boş: [])
  useEffect(() => {
    let cancelled = false;
    eventService
      .getEvents()
      .then((list) => { if (!cancelled) setEvents(list); })
      .catch((err) => { if (!cancelled) setError(getErrorMessage(err)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  // Listeye form verisini değil, backend'in yanıtını (_id ve owner içinde) ekle
  async function addEvent(input: EventInput) {
    const created = await eventService.createEvent(input);
    setEvents((prev) => [...prev, created]);
    return created;
  }

  // Önce API, sonra state: eski kaydı backend'in döndürdüğüyle değiştir
  async function updateEvent(id: string, input: EventInput) {
    const updated = await eventService.updateEvent(id, input);
    setEvents((prev) => prev.map((item) => (item._id === id ? updated : item)));
    return updated;
  }

  // Önce API, başarılıysa listeden çıkar
  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <EventsContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}
