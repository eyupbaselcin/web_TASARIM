import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();
app.disable("x-powered-by"); // Express sürüm bilgisini yanıtlarda gösterme
// Yalnızca kendi frontend adresimize izin ver (Sprint 11)
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json({ limit: "10kb" })); // body → req.body (çok büyük body reddedilir)

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2416501043",
  });
});

app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

app.use((req, res) => { // eşleşme yoksa
  res.status(404).json({ error: { message: "Route not found" } });
});

// Hata yakalayıcı: 4 parametre görünce Express bunu hata middleware'i sayar.
// next(err) buraya gelir; ayrıntı terminalde kalır, kullanıcıya sadece "Server error".
app.use((err, req, res, next) => {
  // Body geçerli JSON değilse istemci hatası: 400
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { message: "Invalid JSON body" } });
  }
  // Body 10kb sınırını aşıyorsa: 413
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: { message: "Body is too large" } });
  }
  console.error(err.message);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;
