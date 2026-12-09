// Vizedeki alan kontrolleri: e-posta biçimi ve şifre uzunluğu
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD = 6; // backend ile aynı sınır

export function validateCredentials(email: string, password: string): string {
  if (!EMAIL_PATTERN.test(email.trim())) return "Geçerli bir e-posta adresi yaz.";
  if (password.length < MIN_PASSWORD) return `Şifre en az ${MIN_PASSWORD} karakter olmalı.`;
  return "";
}
