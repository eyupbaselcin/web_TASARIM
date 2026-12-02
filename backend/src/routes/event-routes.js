import { Router } from "express";
import {
  getEvents,
  getUpcomingEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/event-controller.js";

const router = Router();

// /upcoming, /:id'den önce tanımlanmalı (yoksa "upcoming" id gibi işlenir)
router.get("/upcoming", getUpcomingEvents);

router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/", createEvent);
router.patch("/:id", updateEvent);
router.delete("/:id", deleteEvent);

export default router;
