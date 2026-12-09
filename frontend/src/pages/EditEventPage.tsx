import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import { useAuth } from "../context/use-auth";
import { useEvents } from "../context/use-events";
import EventForm from "../components/forms/EventForm";
import { ErrorMessage, Loading } from "../components/common/Status";

function EditEventPage() {
  const { eventId = "" } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();
  // Yanıt hangi id için geldi? Adresteki id'den farklıysa hâlâ yükleniyor
  const [result, setResult] = useState<{ id: string; event: CampusEvent | null; error: string } | null>(null);

  // Adres elle de açılabilir: etkinliği API'den iste
  useEffect(() => {
    let cancelled = false;
    getEventById(eventId)
      .then((found) => { if (!cancelled) setResult({ id: eventId, event: found, error: "" }); })
      .catch((err) => { if (!cancelled) setResult({ id: eventId, event: null, error: getErrorMessage(err) }); });
    return () => { cancelled = true; };
  }, [eventId]);

  const backLink = <Link className="button-link" to="/admin">Yönetime dön</Link>;

  const loading = result?.id !== eventId;
  const event = loading ? null : result.event;
  const error = loading ? "" : result.error;

  if (loading) return <Loading />;
  if (error || !event) return <section className="empty-state"><ErrorMessage message={error || "Kayıt bulunamadı."} />{backLink}</section>;
  // Sahibi değilse form yerine mesaj
  if (!user || event.owner !== user._id) return <section className="empty-state"><ErrorMessage message="Bu etkinlik size ait değil." />{backLink}</section>;

  return (
    <section className="form-section">
      <div className="section-heading"><div><p className="eyebrow">YÖNETİM / DÜZENLE</p><h2>{event.title}</h2></div><Link className="text-link" to="/admin">← Listeye dön</Link></div>
      <EventForm key={event._id} initialValue={event} onSubmit={async (input) => { await updateEvent(event._id, input); navigate("/admin"); }} />
    </section>
  );
}

export default EditEventPage;
