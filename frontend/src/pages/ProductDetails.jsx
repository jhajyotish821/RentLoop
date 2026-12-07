
import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  ShieldCheck,
  CalendarDays,
  Clock,
  Package,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const demoProducts = {
  "1": {
    name: "Premium DSLR Camera",
    category: "Electronics",
    price: 800,
    location: "Kolkata, West Bengal",
    rating: 4.8,
    reviews: 24,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200",
    description:
      "Capture beautiful moments with this premium DSLR camera. Perfect for photography, events, travel and content creation.",
    deposit: 2000,
  },
  "2": {
    name: "Mountain Bicycle",
    category: "Sports & Outdoors",
    price: 350,
    location: "Salt Lake, Kolkata",
    rating: 4.7,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1200",
    description:
      "A well-maintained mountain bicycle, ideal for exploring the city, fitness and weekend adventures.",
    deposit: 1000,
  },
  "3": {
    name: "Professional Power Drill",
    category: "Tools & Equipment",
    price: 250,
    location: "New Town, Kolkata",
    rating: 4.9,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1200",
    description:
      "A reliable power drill for home improvement, DIY projects and professional repair work.",
    deposit: 800,
  },
  "4": {
    name: "Study Desk",
    category: "Furniture",
    price: 150,
    location: "Howrah, West Bengal",
    rating: 4.6,
    reviews: 9,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    description:
      "A spacious and comfortable study desk suitable for students, remote workers and home offices.",
    deposit: 500,
  },
};

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();

  const passedProduct = location.state?.product;
  const fallbackProduct = demoProducts[id];

  const product = passedProduct || fallbackProduct;

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [requestSent, setRequestSent] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center px-5">
        <Package size={55} className="text-[#174C3C] mb-4" />
        <h1 className="text-2xl font-bold text-[#242824]">
          Product Not Found
        </h1>
        <p className="text-gray-500 mt-2">
          This rental item may no longer be available.
        </p>
        <Link
          to="/explore"
          className="mt-6 bg-[#174C3C] text-white px-6 py-3 rounded-lg"
        >
          Explore Items
        </Link>
      </div>
    );
  }

  const productName = product.name || product.title || "Rental Item";
  const price = Number(product.price ?? product.pricePerDay ?? 0);
  const deposit = Number(product.deposit ?? 1000);

  const image =
    product.image ||
    product.imageUrl ||
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1200";

  const locationName = product.location || "Kolkata, West Bengal";
  const rating = product.rating || 4.8;
  const reviews = product.reviews || 12;

  const start = startDate ? new Date(`${startDate}T00:00:00`) : null;
  const end = endDate ? new Date(`${endDate}T00:00:00`) : null;

  const rentalDays =
    start && end && end >= start
      ? Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)))
      : 0;

  const rentalCost = rentalDays * price;
  const estimatedTotal = rentalCost + deposit;

  const handleBooking = (e) => {
    e.preventDefault();

    if (!startDate || !endDate || rentalDays <= 0) {
      return;
    }

    setRequestSent(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">

        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#174C3C] mb-7"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Product Information */}
          <div className="lg:col-span-2">

            <div className="rounded-2xl overflow-hidden bg-[#EEEAE1]">
              <img
                src={image}
                alt={productName}
                className="w-full h-[300px] md:h-[480px] object-cover"
              />
            </div>

            <div className="mt-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="bg-[#E5EEE9] text-[#174C3C] px-4 py-1.5 rounded-full text-sm font-semibold">
                  {product.category || "Rental Item"}
                </span>

                <div className="flex items-center gap-1 text-sm">
                  <Star size={17} fill="#C6A66B" color="#C6A66B" />
                  <span className="font-semibold">{rating}</span>
                  <span className="text-gray-500">({reviews} reviews)</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#242824] mt-4">
                {productName}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 mt-3">
                <MapPin size={18} />
                <span>{locationName}</span>
              </div>

              <div className="mt-8 border-t border-gray-200 pt-7">
                <h2 className="text-xl font-bold text-[#242824]">
                  About this item
                </h2>
                <p className="text-gray-600 leading-7 mt-3">
                  {product.description ||
                    "A quality rental item available for short-term use. Contact the owner for more information and availability."}
                </p>
              </div>

              {/* Owner Information */}
              <div className="mt-8 border-t border-gray-200 pt-7">
                <h2 className="text-xl font-bold text-[#242824] mb-5">
                  Meet the Owner
                </h2>

                <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-gray-200 rounded-2xl p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#E5EEE9] text-[#174C3C] flex items-center justify-center text-xl font-bold">
                      R
                    </div>
                    <div>
                      <h3 className="font-bold text-[#242824]">
                        Rahul Sharma
                      </h3>
                      <p className="text-sm text-gray-500">
                        RentLoop member
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        <MapPin size={12} className="inline mr-1" />
                        {locationName}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      alert("Messaging feature will be available soon!")
                    }
                    className="flex items-center gap-2 border border-[#174C3C] text-[#174C3C] px-4 py-2.5 rounded-lg font-semibold hover:bg-[#E5EEE9]"
                  >
                    <MessageCircle size={17} />
                    Contact Owner
                  </button>
                </div>
              </div>

              {/* Safety Information */}
              <div className="mt-7 bg-[#E5EEE9] rounded-2xl p-5 flex gap-4">
                <ShieldCheck className="text-[#174C3C] shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-[#174C3C]">
                    Rent with Confidence
                  </h3>
                  <p className="text-sm text-gray-600 mt-1 leading-6">
                    Meet the owner in person, inspect the item before pickup
                    and agree on the rental terms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Section */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-28">

              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-[#174C3C]">
                  ₹{price}
                </span>
                <span className="text-gray-500 mb-1">/ day</span>
              </div>

              <div className="border-t border-gray-200 my-5" />

              {requestSent ? (
                <div className="text-center py-8">
                  <CheckCircle2
                    size={55}
                    className="text-[#174C3C] mx-auto mb-4"
                  />
                  <h2 className="text-xl font-bold text-[#174C3C]">
                    Request Submitted!
                  </h2>
                  <p className="text-sm text-gray-500 mt-2 leading-6">
                    This is a demo confirmation. Real booking requests will
                    work after backend integration.
                  </p>
                  <button
                    onClick={() => setRequestSent(false)}
                    className="mt-5 text-[#174C3C] font-semibold underline"
                  >
                    Make another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBooking}>
                  <h2 className="text-lg font-bold text-[#242824] mb-5">
                    Select Rental Dates
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700">
                        Pickup Date
                      </label>
                      <div className="relative mt-2">
                        <CalendarDays
                          size={18}
                          className="absolute left-3 top-3.5 text-gray-400"
                        />
                        <input
                          type="date"
                          min={today}
                          required
                          value={startDate}
                          onChange={(e) => {
                            setStartDate(e.target.value);
                            if (endDate && e.target.value > endDate) {
                              setEndDate("");
                            }
                          }}
                          className="w-full border border-gray-200 rounded-lg py-3 pl-10 pr-3 outline-none focus:border-[#174C3C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-700">
                        Return Date
                      </label>
                      <div className="relative mt-2">
                        <Clock
                          size={18}
                          className="absolute left-3 top-3.5 text-gray-400"
                        />
                        <input
                          type="date"
                          min={startDate || today}
                          required
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full border border-gray-200 rounded-lg py-3 pl-10 pr-3 outline-none focus:border-[#174C3C]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Rental duration</span>
                      <span>{rentalDays} days</span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Rental cost</span>
                      <span>₹{rentalCost}</span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Refundable security deposit</span>
                      <span>₹{deposit}</span>
                    </div>

                    <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-[#242824] text-base">
                      <span>Estimated total</span>
                      <span>₹{estimatedTotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!startDate || !endDate || rentalDays <= 0}
                    className="w-full mt-6 bg-[#174C3C] text-white py-3.5 rounded-xl font-semibold hover:bg-[#10382C] transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Request to Rent
                  </button>

                  <p className="text-xs text-center text-gray-400 mt-4">
                    No payment is collected in this demo.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
