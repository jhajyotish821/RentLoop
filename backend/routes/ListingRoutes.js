
import express from "express";

import {
  createListing,
  getMyListings,
} from "../controllers/ListingController.js";

import {
  protect,
  userOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's listings
router.get("/my", protect, userOnly, getMyListings);

// Create a new listing
router.post("/", protect, userOnly, createListing);

export default router;
