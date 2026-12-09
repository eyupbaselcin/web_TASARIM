# Kampüs Etkinlikleri

**Sprint 11 · Backend bağlantısı** · Eyüp Başelçin · 2416501043

Kampüsteki seminer, atölye, söyleşi ve yarışmaları keşfetmek ve yönetmek için duyarlı bir web uygulaması.

**Canlı uygulama:** [eyupbaselcin-frontend.vercel.app](https://eyupbaselcin-frontend.vercel.app)
**GitHub:** [eyupbaselcin/sprint-06](https://github.com/eyupbaselcin/sprint-06)

## Özellikler

- Yaklaşan etkinlikleri ana sayfada görüntüleme
- Etkinlikleri ada göre arama ve kategoriye göre filtreleme
- Etkinlik detaylarını ayrı URL’lerde açma
- Etkinlik ekleme, düzenleme ve silme
- Form alanlarında doğrulama ve kullanıcıya hata mesajı gösterme
- Yönetim listesini geniş ekranda tablo, mobilde kart olarak görüntüleme
- Tüm veriler Axios ile backend API'den gelir (tek ortak istemci: `src/api/client.ts`)
- Kayıt, giriş ve JWT; token `localStorage`'da saklanır, sayfa yenilenince `/auth/me` ile kullanıcı geri yüklenir
- Yönetim sayfaları yalnızca giriş yapan kullanıcıya açıktır; düzenleme ve silme yalnızca etkinliğin sahibine görünür
- Yükleniyor, hata, boş liste ve bulunamadı durumları
- Giriş, kayıt ve şifre yenileme ekranları
- Bilinmeyen adresler için 404 sayfası

> Şifre yenileme ekranı arayüz demosudur; kayıt ve giriş gerçek backend'e bağlıdır.

## Sayfalar

| Adres | Açıklama |
| --- | --- |
| `/` | Ana sayfa ve yaklaşan etkinlikler |
| `/events` | Etkinlik arama ve filtreleme |
| `/events/:eventId` | Etkinlik detayı |
| `/admin` | Etkinlik yönetim listesi |
| `/admin/new` | Etkinlik oluşturma |
| `/admin/:eventId/edit` | Etkinlik düzenleme |
| `/login` | Giriş arayüzü |
| `/register` | Kayıt arayüzü |
| `/forgot-password` | Şifre yenileme arayüzü |
| Diğer adresler | 404 sayfası |

## Teknolojiler

- React 19 ve TypeScript
- React Router 7
- Vite 8
- Axios
- Oxlint

## Geliştirme

Node.js `22.12` veya üzeri gereklidir.

Önce backend çalışıyor olmalıdır (`../backend/README.md`). İki ayrı terminal kullanılır:

```bash
# 1. terminal
cd backend
npm run dev            # http://localhost:3000

# 2. terminal
cd frontend
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm run dev            # http://localhost:5173
```

| Değişken | Örnek | Açıklama |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:3000` | Backend adresi; kodda sabit adres yoktur |

`.env` GitHub'a gönderilmez; backend `.env` içindeki `CORS_ORIGIN` frontend adresiyle aynı olmalıdır.

Üretim derlemesi ve kalite kontrolü:

```bash
npm run build
npm run lint
npm run preview
```

## Vercel Dağıtımı

Proje GitHub deposuna bağlıdır ve `main` branch’ine gönderilen commit’ler production dağıtımını tetikler.

- Proje adı: `eyupbaselcin-frontend`
- Framework: Vite
- Root Directory: `.`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Rewrite: `vercel.json`, React Router adreslerinin doğrudan açılmasını sağlar.
