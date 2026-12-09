import axios from "axios";

// Token'ın localStorage'daki anahtarı
export const TOKEN_KEY = "token";

// Bütün istekler bu tek istemciden geçer. Adres yalnızca .env'den gelir.
export const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce: token varsa "Authorization: Bearer <token>" ekle
client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// İsteğin durum kodu (yanıt hiç gelmediyse undefined)
export function getErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

// .env eksik ya da adres yanlışsa istek Vite'ın index.html'ine gider ve 200 ile
// HTML döner; bu liste sanılırsa sayfa beyaz kalır. JSON olmayan yanıt hata sayılır.
export class UnexpectedResponseError extends Error {}

client.interceptors.response.use((response) => {
  const contentType = String(response.headers["content-type"] ?? "");
  if (response.status !== 204 && !contentType.includes("application/json")) {
    return Promise.reject(new UnexpectedResponseError("API yerine başka bir yanıt geldi"));
  }
  return response;
});

// Yakalanan hatayı kullanıcıya gösterilecek tek bir cümleye çevirir
export function getErrorMessage(error: unknown): string {
  if (error instanceof UnexpectedResponseError) return "Sunucuya ulaşılamadı.";
  if (!axios.isAxiosError(error)) return "Beklenmeyen bir hata oluştu.";
  // response yoksa sunucuya hiç ulaşılamamıştır
  if (!error.response) return "Sunucuya ulaşılamadı.";

  const { status, data } = error.response;
  if (status === 401) return "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";

  const message = (data as { error?: { message?: unknown } } | undefined)?.error?.message;
  return typeof message === "string" && message ? message : "Beklenmeyen bir hata oluştu.";
}
