import mongoose from "mongoose";
import { todayStart } from "../utils/date.js";
import { Event, CATEGORIES } from "../models/event-model.js";

// ─── Yardımcı ────────────────────────────────────────────────────────────────
function notFound(res) {
  return res.status(404).json({ error: { message: "Event not found" } });
}

function forbidden(res) {
  return res.status(403).json({ error: { message: "You are not the owner of this event" } });
}

// owner bir ObjectId, req.user.id bir metin → ikisini de metne çevir
function isOwner(event, userId) {
  return event.owner?.toString() === String(userId);
}

const KORUNAN_ALANLAR = ["_id", "owner", "createdAt", "updatedAt", "__v"];

const IZIN_ALANLARI = [
  "title", "category", "capacity", "date",
  "time", "location", "description",
];

// ─── GET /events  (?category=Atölye  &  ?search=arama) ──────────────────────
export async function getEvents(req, res, next) {
  try {
    const { category, search } = req.query;
    const filter = {};

    if (category) {
      const match = CATEGORIES.find((c) => c === category);
      if (!match) return res.json([]);
      filter.category = match;
    }

    if (search) {
      const guvenli = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: guvenli, $options: "i" };
    }

    const events = await Event.find(filter).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

// ─── GET /events/upcoming ────────────────────────────────────────────────────
export async function getUpcomingEvents(req, res, next) {
  try {
    const events = await Event.find({ date: { $gte: todayStart() } })
      .sort({ date: 1, time: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

// ─── GET /events/:id ────────────────────────────────────────────────────────
export async function getEventById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);
    res.json(event);
  } catch (err) {
    next(err);
  }
}

// ─── POST /events ────────────────────────────────────────────────────────────
export async function createEvent(req, res, next) {
  try {
    // Body'den sadece izin verilen alanları kopyala
    const body = req.body ?? {};
    const alanlar = {};
    for (const field of IZIN_ALANLARI) {
      if (Object.prototype.hasOwnProperty.call(body, field)) alanlar[field] = body[field];
    }
    // Önce body, SONRA owner: owner token'dan gelir, body'deki sahte owner kazanamaz
    const event = await Event.create({ ...alanlar, owner: req.user.id });
    res.status(201).json(event);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// ─── PATCH /events/:id ───────────────────────────────────────────────────────
export async function updateEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    // Önce bul → yoksa 404 → sahibi değilse 403 → sonra güncelle
    const existing = await Event.findById(req.params.id);
    if (!existing) return notFound(res);
    if (!isOwner(existing, req.user.id)) return forbidden(res);

    const body = req.body ?? {};
    if (Object.keys(body).length === 0) {
      return res.status(400).json({ error: { message: "Body is empty" } });
    }

    const korunan = Object.keys(body).filter((k) => KORUNAN_ALANLAR.includes(k));
    if (korunan.length > 0) {
      return res.status(400)
        .json({ error: { message: `${korunan.join(", ")} cannot be changed` } });
    }

    const updates = {};
    for (const field of IZIN_ALANLARI) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: { message: "Body is empty" } });
    }

    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { returnDocument: "after", runValidators: true },
    );
    if (!event) return notFound(res);
    res.json(event);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// ─── DELETE /events/:id ──────────────────────────────────────────────────────
export async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res); // ikinci silme de buraya
    if (!isOwner(event, req.user.id)) return forbidden(res);

    await event.deleteOne();
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
