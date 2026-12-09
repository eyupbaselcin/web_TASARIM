import type { CampusEvent } from "../../types/campus-event";
import { EmptyMessage } from "../common/Status";
import EventCard from "./EventCard";

interface EventListProps {
  events: CampusEvent[];
  emptyText?: string;
}

function EventList({ events, emptyText = "Henüz etkinlik yok." }: EventListProps) {
  if (events.length === 0) return <EmptyMessage text={emptyText} />;

  return (
    <section className="grid-container">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </section>
  );
}

export default EventList;
