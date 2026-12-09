import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import { useAuth } from "../context/use-auth";
import EventDetail from "../components/events/EventDetail";
import { ErrorMessage, Loading } from "../components/common/Status";

// Detay listeden bulunmaz; adresteki id ile API'den istenir
function EventDetailPage() {
  const { eventId = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  // Yanıt hangi id için geldi? Adresteki id'den farklıysa hâlâ yükleniyor
  const [result, setResult] = useState<{ id: string; event: CampusEvent | null; error: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    getEventById(eventId)
      .then((found) => { if (!cancelled) setResult({ id: eventId, event: found, error: "" }); })
      .catch((err) => { if (!cancelled) setResult({ id: eventId, event: null, error: getErrorMessage(err) }); }) // 404 → "Kayıt bulunamadı.";
    return () => { cancelled = true; };
  }, [eventId]);

  const loading = result?.id !== eventId;
  const event = loading ? null : result.event;
  const error = loading ? "" : result.error;

  if (loading) return <Loading />;
  if (error || !event) {
    return (
      <section className="empty-state">
        <ErrorMessage message={error || "Kayıt bulunamadı."} />
        <Link className="button-link" to="/events">Etkinlik listesine dön</Link>
      </section>
    );
  }

  // "Bu etkinliği güncelle" yalnızca sahibine
  const isOwner = user !== null && event.owner === user._id;
  return <EventDetail event={event} canEdit={isOwner} onBack={() => navigate("/events")} onEdit={() => navigate(`/admin/${event._id}/edit`)} />;
}

export default EventDetailPage;
