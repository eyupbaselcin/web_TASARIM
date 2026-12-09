// Veri gösteren her sayfanın üç durumu: yükleniyor, hata, boş

export function Loading() {
  return (
    <p className="status-message status-loading" role="status" aria-live="polite">
      Yükleniyor…
    </p>
  );
}

export function ErrorMessage({ message }: { message: string }) {
  return (
    <p className="status-message status-error" role="alert">
      {message}
    </p>
  );
}

export function EmptyMessage({ text = "Henüz etkinlik yok." }: { text?: string }) {
  return <p className="status-message status-empty">{text}</p>;
}
