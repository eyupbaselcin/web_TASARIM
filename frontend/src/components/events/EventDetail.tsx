import type { CampusEvent } from "../../types/campus-event";
import { formatDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
  canEdit: boolean; // yalnızca etkinliğin sahibine true
  onBack: () => void;
  onEdit: () => void;
}

function EventDetail({ event, canEdit, onBack, onEdit }: EventDetailProps) {
  return (
    <article className="detay detay-grid">
      <div className="detay-kunye">
        <h2>{event.title}</h2>
        <dl>
          <dt><strong>Tarih</strong></dt>
          <dd>{formatDate(event.date)}{event.time && `, ${event.time}`}</dd>
          <dt><strong>Yer</strong></dt>
          <dd>{event.location || "—"}</dd>
          <dt><strong>Kategori</strong></dt>
          <dd>{event.category}</dd>
          <dt><strong>Kontenjan</strong></dt>
          <dd>{event.capacity} kişi</dd>
        </dl>
      </div>
      <div className="detay-aciklama">
        <h3>Açıklama</h3>
        <p>{event.description || "Açıklama eklenmemiş."}</p>
        <button type="button" onClick={onBack}>&larr; Listeye dön</button>
        {canEdit && <button type="button" onClick={onEdit}>Bu etkinliği güncelle</button>}
      </div>
    </article>
  );
}

export default EventDetail;
