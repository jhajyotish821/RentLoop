
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import {
  ImagePlus,
  Package,
  IndianRupee,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  X,
} from "lucide-react";

const categories = [
  "Electronics",
  "Sports & Outdoors",
  "Tools & Equipment",
  "Furniture",
  "Books & Education",
  "Music & Entertainment",
  "Other",
];

function ListItem() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    deposit: "",
    location: "",
    image: "",
  });

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.price ||
      formData.deposit === "" ||
      !formData.location.trim() ||
      !formData.image.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (
      !Number.isFinite(Number(formData.price)) ||
      !Number.isFinite(Number(formData.deposit)) ||
      Number(formData.price) <= 0 ||
      Number(formData.deposit) < 0
    ) {
      setError("Enter a valid rental price and security deposit.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/listings", {
        ...formData,
        price: Number(formData.price),
        deposit: Number(formData.deposit),
      });

      console.log("Listing Created:", response.data.listing);

      setSubmitted(true);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      price: "",
      deposit: "",
      location: "",
      image: "",
    });

    setError("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 max-w-md w-full text-center">
          <CheckCircle2
            size={60}
            className="text-[#174C3C] mx-auto mb-5"
          />

          <h1 className="text-2xl font-bold text-[#242824]">
            Listing Submitted Successfully!
          </h1>

          <p className="text-gray-500 mt-3 leading-6">
            Your listing has been submitted and is waiting for admin approval.
            Once approved, it will be visible on RentLoop.
          </p>

          <div className="flex flex-col gap-3 mt-7">
            <button
              onClick={resetForm}
              className="bg-[#174C3C] text-white py-3 rounded-lg font-semibold"
            >
              List Another Item
            </button>

            <Link
              to="/dashboard"
              className="border border-gray-200 py-3 rounded-lg font-semibold text-[#174C3C]"
            >
              Go to Dashboard
            </Link>

            <Link
              to="/explore"
              className="text-[#174C3C] py-2 font-semibold"
            >
              Explore Items
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-10 px-5">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[#174C3C] mb-7"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mb-8">
          <span className="text-sm font-semibold text-[#174C3C]">
            RENTLOOP MARKETPLACE
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-[#242824] mt-2">
            List Your Item
          </h1>

          <p className="text-gray-500 mt-2">
            Turn unused items into extra income by renting them out.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 space-y-7"
        >
          {/* Basic Information */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Package className="text-[#174C3C]" size={22} />
              <h2 className="text-xl font-bold text-[#242824]">
                Basic Information
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Name
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Canon DSLR Camera"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C] bg-white"
                >
                  <option value="">Select a category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe your item, its condition and features..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C] resize-none"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-gray-200" />

          {/* Image */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <ImagePlus className="text-[#174C3C]" size={22} />

              <h2 className="text-xl font-bold text-[#242824]">
                Item Image
              </h2>
            </div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Image URL
            </label>

            <input
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
            />

            <p className="text-xs text-gray-400 mt-2">
              Paste a publicly accessible image URL. File uploads will be added
              later.
            </p>

            {formData.image && (
              <div className="mt-4 relative w-full h-52 rounded-xl overflow-hidden bg-[#EEEAE1]">
                <img
                  src={formData.image}
                  alt="Item preview"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, image: "" })
                  }
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
                >
                  <X size={17} />
                </button>
              </div>
            )}
          </section>

          <div className="border-t border-gray-200" />

          {/* Pricing */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <IndianRupee className="text-[#174C3C]" size={22} />

              <h2 className="text-xl font-bold text-[#242824]">
                Rental Pricing
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Rent Per Day (₹)
                </label>

                <input
                  type="number"
                  min="1"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Security Deposit (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  name="deposit"
                  value={formData.deposit}
                  onChange={handleChange}
                  placeholder="e.g. 1000"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-gray-200" />

          {/* Location */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <MapPin className="text-[#174C3C]" size={22} />

              <h2 className="text-xl font-bold text-[#242824]">
                Pickup Location
              </h2>
            </div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              City / Area
            </label>

            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Salt Lake, Kolkata"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
            />

            <p className="text-xs text-gray-400 mt-2">
              The renter and owner will arrange an in-person pickup.
            </p>
          </section>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#174C3C] text-white py-4 rounded-xl font-bold hover:bg-[#10382C] transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Publishing..." : "Publish Listing"}
          </button>

          <p className="text-xs text-center text-gray-400">
            By listing your item, you agree to RentLoop's rental guidelines.
          </p>
        </form>
      </div>
    </div>
  );
}

export default ListItem;
