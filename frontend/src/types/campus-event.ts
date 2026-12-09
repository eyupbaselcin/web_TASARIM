export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

// API'den gelen etkinlik: MongoDB kimliği _id, tarih "GG-AA-YYYY"
export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string; // "15-10-2026"
  time: string;
  location: string;
  description: string;
  owner: string; // etkinliği oluşturan kullanıcının _id'si
}

// API'ye gönderilen gövde: _id ve owner yok (owner'ı backend token'dan belirler)
export type EventInput = Omit<CampusEvent, "_id" | "owner">;

// Arama ve kategori API'ye parametre olarak gider
export interface EventQuery {
  search?: string;
  category?: Category | "";
}
