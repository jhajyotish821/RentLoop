
import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Item title is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Electronics",
        "Sports & Outdoors",
        "Tools & Equipment",
        "Furniture",
        "Books & Education",
        "Music & Entertainment",
        "Other",
      ],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Rental price is required"],
      min: [0.01, "Price must be greater than zero"],
    },

    deposit: {
      type: Number,
      required: [true, "Security deposit is required"],
      min: [0, "Deposit cannot be negative"],
    },

    location: {
      type: String,
      required: [true, "Pickup location is required"],
      trim: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;
