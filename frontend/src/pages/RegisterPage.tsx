import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth-service";
import { getErrorMessage, getErrorStatus } from "../api/client";
import { useAuth } from "../context/use-auth";
import AuthAside from "./AuthAside";
import { validateCredentials } from "./auth-shared";

function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    // 1. Alan kontrolleri
    if (name.trim().length < 2) { setError("Ad soyad en az 2 karakter olmalı."); return; }
    const fieldError = validateCredentials(email, password);
    if (fieldError) { setError(fieldError); return; }

    setSubmitting(true);
    setError("");
    try {
      await register(name.trim(), email.trim(), password); // 2. servisteki register
      await login(email.trim(), password); // 3. aynı bilgilerle giriş
      navigate("/admin", { replace: true });
    } catch (err) {
      // 4. Hata mesajı
      setError(getErrorStatus(err) === 409 ? "Bu e-posta zaten kayıtlı." : getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-layout">
      <AuthAside />
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div><p className="eyebrow">YENİ HESAP</p><h2>Kayıt ol</h2></div>
        {error && <p className="status-message status-error" role="alert">{error}</p>}
        <label htmlFor="name">Ad soyad<input id="name" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label htmlFor="email">E-posta<input id="email" type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label htmlFor="password">Şifre<input id="password" type="password" name="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button className="button-link" type="submit" disabled={submitting}>{submitting ? "Kayıt yapılıyor…" : <>Hesap oluştur <span aria-hidden="true">→</span></>}</button>
        <div className="auth-links"><Link to="/login">Zaten hesabın var mı? Giriş yap</Link></div>
      </form>
    </section>
  );
}

export default RegisterPage;
