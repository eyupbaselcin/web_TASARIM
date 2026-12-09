import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage, getErrorStatus } from "../api/client";
import { useAuth } from "../context/use-auth";
import AuthAside from "./AuthAside";
import { validateCredentials } from "./auth-shared";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    // 1. Önce alan kontrolleri
    const fieldError = validateCredentials(email, password);
    if (fieldError) { setError(fieldError); return; }

    setSubmitting(true);
    setError("");
    try {
      await login(email.trim(), password); // 2. context'teki login
      // 3. Başarılıysa yönetim sayfasına (ya da giriş istenen sayfaya)
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && from.startsWith("/admin") ? from : "/admin", { replace: true });
    } catch (err) {
      // 4. Hata: form temizlenmez, mesaj formun üstünde
      setError(getErrorStatus(err) === 401 ? "E-posta ya da şifre hatalı." : getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-layout">
      <AuthAside />
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div><p className="eyebrow">HESABIN</p><h2>Giriş yap</h2></div>
        {error && <p className="status-message status-error" role="alert">{error}</p>}
        <label htmlFor="email">E-posta<input id="email" type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label htmlFor="password">Şifre<input id="password" type="password" name="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button className="button-link" type="submit" disabled={submitting}>{submitting ? "Giriş yapılıyor…" : <>Giriş yap <span aria-hidden="true">→</span></>}</button>
        <div className="auth-links"><Link to="/register">Hesabın yok mu? Kayıt ol</Link><Link to="/forgot-password">Şifremi unuttum</Link></div>
      </form>
    </section>
  );
}

export default LoginPage;
