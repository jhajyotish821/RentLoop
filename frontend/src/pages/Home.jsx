
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Camera,
  Bike,
  Wrench,
  Armchair,
  BookOpen,
  Music,
  ShieldCheck,
  MapPin,
  Star,
  Clock,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    icon: Camera,
    count: "120+ items",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    name: "Sports & Outdoors",
    icon: Bike,
    count: "85+ items",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600",
  },
  {
    name: "Tools & Equipment",
    icon: Wrench,
    count: "60+ items",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
  },
  {
    name: "Furniture",
    icon: Armchair,
    count: "95+ items",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600",
  },
  {
    name: "Books & Education",
    icon: BookOpen,
    count: "70+ items",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600",
  },
  {
    name: "Music & Entertainment",
    icon: Music,
    count: "45+ items",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600",
  },
];

const popularItems = [
  {
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: 500,
    location: "Salt Lake, Kolkata",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
  },
  {
    name: "Mountain Bicycle",
    category: "Sports & Outdoors",
    price: 250,
    location: "New Town, Kolkata",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700",
  },
  {
    name: "Professional Drill Machine",
    category: "Tools & Equipment",
    price: 150,
    location: "Park Street, Kolkata",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700",
  },
  {
    name: "Modern Lounge Chair",
    category: "Furniture",
    price: 300,
    location: "Bidhannagar, Kolkata",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
  },
];

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/explore?search=${encodeURIComponent(search.trim())}`);
    } else {
      navigate("/explore");
    }
  };

  return (
    <main className="bg-[#FAF9F6] min-h-screen">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Hero Content */}
          <div className="max-w-xl">

            <div className="inline-flex items-center gap-2 bg-[#E8F0EA] text-[#174C3C] px-4 py-2 rounded-full text-sm font-medium mb-7">
              <span className="w-2 h-2 bg-[#174C3C] rounded-full"></span>
              A smarter way to own less
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#242824] leading-[1.08] tracking-tight">
              Don't Buy.
              <br />
              <span className="text-[#174C3C]">Just Rent.</span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-7 max-w-lg">
              Why buy things you only need occasionally?
              Discover useful products around you or earn
              by sharing what you own.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-9 flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl shadow-lg shadow-gray-200/60 border border-gray-100"
            >
              <div className="flex items-center gap-3 px-3 flex-1">
                <Search className="text-[#174C3C] shrink-0" size={22} />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="What do you need to rent?"
                  className="w-full py-3 outline-none text-gray-800 placeholder:text-gray-400 text-sm"
                />
              </div>

              <button
                type="submit"
                className="bg-[#174C3C] hover:bg-[#10382C] text-white px-7 py-3.5 rounded-xl font-semibold transition-all"
              >
                Find Items
              </button>
            </form>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 mt-7 text-sm text-gray-500">

              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#174C3C]" />
                Easy rentals
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-[#174C3C]" />
                Nearby items
              </div>

              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#174C3C]" />
                Flexible duration
              </div>

            </div>

          </div>

          {/* Hero Images */}
          <div className="relative">

            <div className="grid grid-cols-2 gap-4">

              <div className="pt-12">
                <img
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700"
                  alt="Professional camera"
                  className="w-full h-64 md:h-80 object-cover rounded-3xl"
                />

                <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
                  <p className="font-semibold text-[#242824]">
                    Camera & Gadgets
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Rent what you need
                  </p>
                </div>
              </div>

              <div>
                <img
                  src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700"
                  alt="Bicycle"
                  className="w-full h-64 md:h-80 object-cover rounded-3xl"
                />

                <div className="bg-[#174C3C] rounded-2xl p-4 mt-4 text-white">
                  <p className="font-semibold">
                    Share & Earn
                  </p>
                  <p className="text-sm text-white/70 mt-1">
                    Turn unused items into income
                  </p>
                </div>
              </div>

            </div>

            <div className="absolute -z-10 -top-8 -right-8 w-48 h-48 bg-[#E8EDE5] rounded-full blur-3xl"></div>

          </div>

        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="bg-white py-16 md:py-20">

        <div className="max-w-7xl mx-auto px-5 md:px-8">

          <div className="flex justify-between items-end mb-9">

            <div>
              <p className="text-[#174C3C] font-semibold text-sm uppercase tracking-widest mb-3">
                Explore Collections
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-[#242824]">
                Browse Categories
              </h2>

              <p className="text-gray-500 mt-3">
                Find everything you need, all in one place.
              </p>
            </div>

            <Link
              to="/categories"
              className="hidden sm:flex items-center gap-2 text-[#174C3C] font-semibold hover:gap-3 transition-all"
            >
              View all <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  to={`/explore?category=${encodeURIComponent(category.name)}`}
                  key={category.name}
                  className="group"
                >

                  <div className="relative overflow-hidden rounded-2xl h-36 md:h-40">

                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

                    <div className="absolute bottom-3 left-3 bg-white/95 p-2 rounded-xl">
                      <Icon size={21} className="text-[#174C3C]" />
                    </div>

                  </div>

                  <h3 className="font-semibold text-[#242824] mt-3 text-sm">
                    {category.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {category.count}
                  </p>

                </Link>
              );
            })}

          </div>

        </div>
      </section>

      {/* POPULAR RENTALS */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">

        <div className="flex justify-between items-end mb-9">

          <div>
            <p className="text-[#174C3C] font-semibold text-sm uppercase tracking-widest mb-3">
              Popular Near You
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#242824]">
              Trending Rentals
            </h2>

            <p className="text-gray-500 mt-3">
              Discover items people love to rent.
            </p>
          </div>

          <Link
            to="/explore"
            className="hidden sm:flex items-center gap-2 text-[#174C3C] font-semibold hover:gap-3 transition-all"
          >
            Explore all <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {popularItems.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >

              <div className="relative h-56 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 bg-white/95 px-3 py-1.5 rounded-full text-xs font-semibold text-[#174C3C]">
                  {item.category}
                </span>

              </div>

              <div className="p-5">

                <div className="flex justify-between items-start gap-2">

                  <h3 className="font-semibold text-[#242824]">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-1 text-sm text-amber-500 shrink-0">
                    <Star size={15} fill="currentColor" />
                    {item.rating}
                  </div>

                </div>

                <p className="text-sm text-gray-500 flex items-center gap-1 mt-3">
                  <MapPin size={15} />
                  {item.location}
                </p>

                <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">

                  <p className="text-[#174C3C] font-bold text-xl">
                    ₹{item.price}
                    <span className="text-xs text-gray-500 font-normal">
                      /day
                    </span>
                  </p>

                  <Link
                    to="/explore"
                    className="text-sm font-semibold text-[#174C3C] hover:underline"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* OWNER CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">

        <div className="bg-[#174C3C] rounded-3xl px-7 py-12 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8">

          <div className="max-w-xl">

            <p className="text-[#C6A66B] uppercase tracking-widest text-sm font-semibold">
              For Item Owners
            </p>

            <h2 className="text-3xl md:text-4xl text-white font-bold mt-4 leading-tight">
              Your unused items could be someone's next favourite rental.
            </h2>

            <p className="text-white/70 mt-4 leading-relaxed">
              List your belongings, connect with people nearby
              and start earning from things you already own.
            </p>

          </div>

          <Link
            to="/login"
            className="bg-white text-[#174C3C] px-7 py-4 rounded-xl font-bold hover:bg-[#EEEAE1] transition whitespace-nowrap"
          >
            Start Listing <ArrowRight className="inline ml-2" size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Home;
