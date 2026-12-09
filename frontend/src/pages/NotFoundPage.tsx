import { Link } from "react-router-dom";

function NotFoundPage() {
  return <section className="empty-state"><p className="eyebrow">404 · SAYFA BULUNAMADI</p><h2>Bu adres kampüs haritasında yok.</h2><Link className="button-link" to="/">Ana sayfaya dön</Link></section>;
}

export default NotFoundPage;
