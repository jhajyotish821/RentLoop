
import Listing from "../models/Listing.js";

// @desc    Create a new listing
// @route   POST /api/listings
// @access  Private (User only)

export const createListing = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      image,
      price,
      deposit,
      location,
    } = req.body;

    // Check required fields
    if (
      !title?.trim() ||
      !category ||
      !description?.trim() ||
      !image?.trim() ||
      price === undefined ||
      price === "" ||
      deposit === undefined ||
      deposit === "" ||
      !location?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all fields.",
      });
    }

    // Validate pricing
    const rentalPrice = Number(price);
    const securityDeposit = Number(deposit);

    if (
      !Number.isFinite(rentalPrice) ||
      !Number.isFinite(securityDeposit) ||
      rentalPrice <= 0 ||
      securityDeposit < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid rental pricing.",
      });
    }

    // Create listing
    const listing = await Listing.create({
      title,
      category,
      description,
      image,
      price: rentalPrice,
      deposit: securityDeposit,
      location,
      owner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Listing submitted successfully. Waiting for admin approval.",
      listing,
    });

  } catch (error) {
    console.error("Create Listing Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while creating listing.",
    });
  }
};


// @desc    Get logged-in user's listings
// @route   GET /api/listings/my
// @access  Private (User only)

export const getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: listings.length,
      listings,
    });
  } catch (error) {
    console.error("Get My Listings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching your listings.",
    });
  }
};
