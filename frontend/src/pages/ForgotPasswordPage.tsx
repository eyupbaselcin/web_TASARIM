import { useState } from "react";
import { Link } from "react-router-dom";
import AuthAside from "./AuthAside";

// Backend'de şifre yenileme yok; vizedeki sayfa olduğu gibi kalır
function ForgotPasswordPage() {
  const [message, setMessage] = useState("");
  return (
    <section className="auth-layout">
      <AuthAside />
      <form className="auth-form" onSubmit={(e) => { e.preventDefault(); setMessage("Yenileme bağlantısı e-posta adresin için hazırlandı."); }}>
        <div><p className="eyebrow">HESAP DESTEĞİ</p><h2>Şifremi unuttum</h2></div>
        <label htmlFor="email">E-posta<input id="email" type="email" name="email" autoComplete="email" required /></label>
        <button className="button-link" type="submit">Bağlantı gönder <span aria-hidden="true">→</span></button>
        {message && <p className="form-success" role="status">{message}</p>}
        <div className="auth-links"><Link to="/login">Giriş yap</Link><Link to="/register">Kayıt ol</Link></div>
      </form>
    </section>
  );
}

export default ForgotPasswordPage;
