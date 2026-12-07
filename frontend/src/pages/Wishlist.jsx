
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  MapPin,
  Star,
  Trash2,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const initialWishlist = [
  {
    id: "1",
    name: "Sony WH-1000XM5 Headphones",
    category: "Electronics",
    price: 250,
    rating: 4.9,
    location: "Salt Lake, Kolkata",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800",
    condition: "Like New",
  },
  {
    id: "2",
    name: "Canon EOS 1500D DSLR Camera",
    category: "Electronics",
    price: 600,
    rating: 4.8,
    location: "New Town, Kolkata",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    condition: "Good",
  },
  {
    id: "3",
    name: "Mountain Bicycle",
    category: "Sports & Outdoors",
    price: 300,
    rating: 4.7,
    location: "Park Street, Kolkata",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
    condition: "Good",
  },
];

function Wishlist() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeItem = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
            <Link to="/" className="hover:text-[#174C3C]">Home</Link>
            <span>/</span>
            <span className="text-[#174C3C]">Wishlist</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7EFEA]">
                  <Heart className="fill-[#174C3C] text-[#174C3C]" size={22} />
                </div>
                <h1 className="text-3xl font-bold text-[#242824]">
                  My Wishlist
                </h1>
              </div>

              <p className="text-sm text-gray-500">
                Keep track of the items you'd love to rent.
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#E7EFEA] px-4 py-2 text-sm font-semibold text-[#174C3C]">
              {wishlist.length} Saved Items
            </span>
          </div>
        </div>

        {/* Wishlist Items */}
        {wishlist.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#EEEAE1] bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#174C3C]">
                    {item.condition}
                  </span>

                  <button
                    onClick={() => removeItem(item.id)}
                    title="Remove from wishlist"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-sm transition hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A18B64]">
                    {item.category}
                  </p>

                  <h2 className="mt-2 min-h-12 text-lg font-bold text-[#242824]">
                    {item.name}
                  </h2>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm text-[#C6A66B]">
                      <Star size={15} className="fill-current" />
                      {item.rating}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EEEAE1] pt-4">
                    <div>
                      <span className="text-2xl font-bold text-[#174C3C]">
                        ₹{item.price}
                      </span>
                      <span className="text-xs text-gray-400"> / day</span>
                    </div>

                    <Link
                      to={`/product/${item.id}`}
                      className="flex items-center gap-2 rounded-xl bg-[#174C3C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#10392D]"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#D8D5CC] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E7EFEA]">
              <ShoppingBag size={34} className="text-[#174C3C]" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#242824]">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              You haven't saved any items yet. Explore RentLoop and save
              products you might want to rent later.
            </p>

            <Link
              to="/explore"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 font-semibold text-white transition hover:bg-[#10392D]"
            >
              Explore Products
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
