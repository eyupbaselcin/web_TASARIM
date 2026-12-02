import mongoose from "mongoose";

export const CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

// ---- Tarih yardımcıları (GG-AA-YYYY ↔ Date) ----
function parseDate(raw) {
  if (raw instanceof Date) return raw;
  if (typeof raw !== "string") return raw;
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(raw.trim());
  if (!m) return null; // ValidationError'a düşer
  const [, g, a, y] = m.map(Number);
  const d = new Date(Date.UTC(y, a - 1, g));
  // günsüz ay (ör. 31-02-2026) → yanlış sonuç döner, null yap
  if (d.getUTCDate() !== g || d.getUTCMonth() !== a - 1) return null;
  return d;
}

function formatDate(val) {
  if (!(val instanceof Date)) return val;
  const g = String(val.getUTCDate()).padStart(2, "0");
  const a = String(val.getUTCMonth() + 1).padStart(2, "0");
  return `${g}-${a}-${val.getUTCFullYear()}`;
}
const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: { values: CATEGORIES, message: "Geçersiz kategori: {VALUE}" },
    },
    capacity: { type: Number, default: 0, min: 0 },
    date: {
      type: Date,
      required: true,
      validate: {
        validator: (v) => v instanceof Date && !isNaN(v),
        message: "Tarih GG-AA-YYYY biçiminde olmalıdır",
      },
      set: parseDate,
      get: formatDate,
    },
    time: { type: String, default: "" },
    location: { type: String, default: "" },
    description: { type: String, default: "" },
    // Etkinliği oluşturan kullanıcı; body'den değil token'dan gelir
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,       // createdAt, updatedAt
    toJSON: { getters: true, virtuals: false },
    toObject: { getters: true },
    id: false,
  },
);

export const Event = mongoose.model("Event", eventSchema);
