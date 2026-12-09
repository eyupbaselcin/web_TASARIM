import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import { useAuth } from "../context/use-auth";
import { useEvents } from "../context/use-events";
import { apiDateToInput, formatDate } from "../utils/format-date";
import { EmptyMessage, ErrorMessage, Loading } from "../components/common/Status";

const TODAY = new Date().toISOString().slice(0, 10);

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const sortedEvents = [...events].sort((a, b) => apiDateToInput(a.date).localeCompare(apiDateToInput(b.date)));
  const isOwner = (event: CampusEvent) => user !== null && event.owner === user._id;

  async function handleDelete(event: CampusEvent) {
    if (!window.confirm(`“${event.title}” etkinliği silinsin mi?`)) return; // önce onay
    setActionError("");
    setDeletingId(event._id);
    try {
      await deleteEvent(event._id); // önce API, sonra state (context içinde)
    } catch (err) {
      setActionError(getErrorMessage(err)); // 403 → "Bu etkinlik size ait değil."
    } finally {
      setDeletingId("");
    }
  }

  function renderActions(event: CampusEvent) {
    if (!isOwner(event)) return <span className="owner-note">Başkasına ait</span>;
    return (
      <>
        <button className="quiet-button" type="button" onClick={() => navigate(`/admin/${event._id}/edit`)}>Düzenle</button>
        <button className="danger-button" type="button" disabled={deletingId === event._id} onClick={() => handleDelete(event)}>{deletingId === event._id ? "Siliniyor…" : "Sil"}</button>
      </>
    );
  }

  return (
    <section className="content-section admin-section">
      <div className="section-heading admin-heading">
        <div><p className="eyebrow">KONTROL MASASI</p><h2>Etkinlik listesi</h2></div>
        <Link className="button-link" to="/admin/new"><span aria-hidden="true">＋</span> Etkinlik ekle</Link>
      </div>
      {actionError && <ErrorMessage message={actionError} />}
      {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : sortedEvents.length === 0 ? <EmptyMessage text="Henüz etkinlik yok." /> : (
        <>
          <div className="admin-metrics">
            <div><span>Toplam etkinlik</span><strong>{events.length.toString().padStart(2, "0")}</strong></div>
            <div><span>Benim etkinliklerim</span><strong>{events.filter(isOwner).length.toString().padStart(2, "0")}</strong></div>
            <div><span>Yaklaşan</span><strong>{events.filter((event) => apiDateToInput(event.date) >= TODAY).length.toString().padStart(2, "0")}</strong></div>
          </div>
          <div className="table-scroll">
            <table className="admin-table">
              <thead><tr><th>Etkinlik</th><th>Kategori</th><th>Tarih</th><th>Yer</th><th>İşlem</th></tr></thead>
              <tbody>{sortedEvents.map((event) => <tr key={event._id}>
                <td><Link to={`/events/${event._id}`} className="table-event-title">{event.title}</Link><span className="table-time">{event.time}</span></td>
                <td><span className="category-pill">{event.category}</span></td>
                <td>{formatDate(event.date, { day: "numeric", month: "short", year: "numeric" })}</td>
                <td>{event.location}</td>
                <td className="table-actions">{renderActions(event)}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <div className="admin-mobile-list">{sortedEvents.map((event) => (
            <article className="admin-mobile-card" key={event._id}>
              <div><span className="category-pill">{event.category}</span><h3>{event.title}</h3><p>{formatDate(event.date, { day: "numeric", month: "long" })} · {event.time}</p><p>{event.location}</p></div>
              <div className="table-actions">{renderActions(event)}</div>
            </article>
          ))}</div>
        </>
      )}
    </section>
  );
}

export default AdminPage;
