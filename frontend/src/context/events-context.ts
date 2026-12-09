import { createContext } from "react";
import type { CampusEvent, EventInput } from "../types/campus-event";

export interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  // Hepsi önce API'ye gider, başarılıysa state'i günceller
  addEvent: (input: EventInput) => Promise<CampusEvent>;
  updateEvent: (id: string, input: EventInput) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export default EventsContext;
