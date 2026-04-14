import express from "express";
import * as controller from "../controllers/booking.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/book",authMiddleware,controller.bookSeats)

export default router