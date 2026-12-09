import { useEffect, useState } from "react";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { CATEGORIES } from "../types/campus-event";
import type { CampusEvent, Category } from "../types/campus-event";
import { useEvents } from "../context/use-events";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import { ErrorMessage, Loading } from "../components/common/Status";

// Arama ve kategori API'ye parametre olarak gider; süzmeyi backend yapar
function EventsPage() {
  const all = useEvents(); // filtre yokken context'teki liste
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  // Yanıt hangi arama için geldi? Şu anki aramadan farklıysa hâlâ yükleniyor
  const [result, setResult] = useState<{ key: string; list: CampusEvent[]; error: string } | null>(null);

  const search = searchText.trim();
  const hasFilter = search !== "" || category !== "";
  const queryKey = `${search}|${category}`;

  useEffect(() => {
    if (!hasFilter) return;
    let cancelled = false;
    // Her harfte istek atmamak için kısa bir bekleme
    const timer = setTimeout(() => {
      getEvents({ search, category }) // → /events?search=…&category=…
        .then((list) => { if (!cancelled) setResult({ key: queryKey, list, error: "" }); })
        .catch((err) => { if (!cancelled) setResult({ key: queryKey, list: [], error: getErrorMessage(err) }); });
    }, 300);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [hasFilter, search, category, queryKey]);

  const filterReady = result?.key === queryKey;
  const events = hasFilter ? (filterReady ? result.list : []) : all.events;
  const loading = hasFilter ? !filterReady : all.loading;
  const error = hasFilter ? (filterReady ? result.error : "") : all.error;

  return (
    <section className="content-section events-section">
      <EventFilter searchText={searchText} category={category} categories={CATEGORIES} onSearchChange={setSearchText} onCategoryChange={setCategory} />
      {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : (
        <>
          {events.length > 0 && <p className="result-count" aria-live="polite">{events.length} etkinlik listeleniyor.</p>}
          <EventList events={events} emptyText={hasFilter ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."} />
        </>
      )}
    </section>
  );
}

export default EventsPage;
