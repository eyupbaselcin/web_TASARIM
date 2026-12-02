import { Router } from "express";
import {
  getEvents,
  getUpcomingEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/event-controller.js";
import { auth } from "../middleware/auth.js";

const router = Router();

// /upcoming, /:id'den önce tanımlanmalı (yoksa "upcoming" id gibi işlenir)
router.get("/upcoming", getUpcomingEvents);

router.get("/", getEvents);
router.get("/:id", getEventById);
// Yazma işlemleri token ister; GET'ler herkese açık
router.post("/", auth, createEvent);
router.patch("/:id", auth, updateEvent);
router.delete("/:id", auth, deleteEvent);

export default router;
