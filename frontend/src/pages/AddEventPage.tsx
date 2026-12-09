import { Link, useNavigate } from "react-router-dom";
import { useEvents } from "../context/use-events";
import EventForm from "../components/forms/EventForm";

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <section className="form-section">
      <div className="section-heading"><div><p className="eyebrow">YÖNETİM / YENİ</p><h2>Etkinlik bilgileri</h2></div><Link className="text-link" to="/admin">← Listeye dön</Link></div>
      {/* Başarılıysa yönetime git; hata olursa EventForm mesajı gösterir */}
      <EventForm onSubmit={async (input) => { await addEvent(input); navigate("/admin"); }} />
    </section>
  );
}

export default AddEventPage;
