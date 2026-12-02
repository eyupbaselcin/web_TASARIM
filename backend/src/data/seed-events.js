// Bazı etkinlikler geçmiş tarihli olmalı → /upcoming bu kayıtları eleyecek
// Bugün: 25-11-2026 → "15-10-2026" ve "05-11-2026" geçmişte kalır
export const seedEvents = [
  {
    title: "Kariyer Günleri 2026",
    category: "Seminer",
    capacity: 150,
    date: "01-12-2026",
    time: "14:00",
    location: "Kongre Merkezi Büyük Salon",
    description: "Kampüsten çıkan start-up kurucuları fikirden ürüne giden yolu anlatıyor.",
  },
  {
    title: "Robotik Atölyesi",
    category: "Atölye",
    capacity: 24,
    date: "15-10-2026",   // GEÇMİŞ — /upcoming dışında kalır
    time: "10:00",
    location: "Mühendislik Fakültesi Elektronik Lab",
    description: "Uçuş kontrol kartı ve motorlarla mini drone montajı.",
  },
  {
    title: "Siber Güvenlik Söyleşisi",
    category: "Söyleşi",
    capacity: 60,
    date: "08-12-2026",
    time: "13:30",
    location: "Merkezi Kütüphane Etkinlik Odası",
    description: "Siber güvenlik uzmanlarıyla gerçek saldırı senaryoları üzerine sohbet.",
  },
  {
    title: "Web Tasarım Atölyesi",
    category: "Atölye",
    capacity: 35,
    date: "05-11-2026",   // GEÇMİŞ — /upcoming dışında kalır
    time: "15:00",
    location: "Bilgisayar Mühendisliği Lab 3",
    description: "Modern CSS ve Figma ile arayüz tasarımı temelleri.",
  },
  {
    title: "Kodlama Yarışması",
    category: "Yarışma",
    capacity: 80,
    date: "15-12-2026",
    time: "09:00",
    location: "Teknokent Kuluçka Merkezi",
    description: "Üç kişilik takımlar kampüs hayatını kolaylaştıran uygulama geliştiriyor.",
  },
  {
    title: "Yapay Zekâ Semineri",
    category: "Seminer",
    capacity: 90,
    date: "17-12-2026",
    time: "11:00",
    location: "Tıp Fakültesi Amfi 1",
    description: "Hastane verileriyle tahmin modelleri kurmanın fırsatları ve etik sınırları.",
  },
];
