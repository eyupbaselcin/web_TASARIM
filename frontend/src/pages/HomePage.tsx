import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import { formatDate } from "../utils/format-date";
import EventList from "../components/events/EventList";
import { ErrorMessage, Loading } from "../components/common/Status";

// Ana sayfa yaklaşan etkinlikleri GET /events/upcoming'ten alır
function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getUpcomingEvents()
      .then((list) => { if (!cancelled) setUpcoming(list); })
      .catch((err) => { if (!cancelled) setError(getErrorMessage(err)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const featured = upcoming[0];

  return (
    <>
      <section className="home-feature">
        <div className="home-feature-copy">
          <p className="eyebrow">SDÜ · KAMPÜS TAKVİMİ</p>
          <h2>Merak ettiğin şey, bir etkinlikle başlar.</h2>
          <p>Yeni insanlarla tanış, bir fikri dene, kampüsün ritmini yakala.</p>
          <Link className="button-link button-light" to="/events">Etkinlikleri keşfet <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="feature-ticket">
          <span className="ticket-label">SIRADAKİ BULUŞMA</span>
          {loading ? <p>Yükleniyor…</p> : featured ? (
            <>
              <p className="ticket-date">{formatDate(featured.date, { day: "2-digit", month: "long" })}</p>
              <h3>{featured.title}</h3>
              <p>{featured.time} {featured.location && <><span aria-hidden="true">·</span> {featured.location}</>}</p>
              <Link to={`/events/${featured._id}`} aria-label={`${featured.title} etkinlik detayları`}>Detaylara git <span aria-hidden="true">→</span></Link>
            </>
          ) : (
            <><h3>Takvim biraz sakin.</h3><p>Yeni etkinlikler eklendiğinde burada göreceksin.</p></>
          )}
        </div>
        <span className="feature-index" aria-hidden="true">01 / 04</span>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><p className="eyebrow">YAKLAŞANLAR</p><h2>Takvimine ekle</h2></div>
          <Link className="text-link" to="/events">Tüm etkinlikler <span aria-hidden="true">→</span></Link>
        </div>
        {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : <EventList events={upcoming.slice(0, 3)} emptyText="Henüz etkinlik yok." />}
      </section>
    </>
  );
}

export default HomePage;
