import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  ArrowUpDown,
  X,
  ChevronDown,
  PackageSearch,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: 500,
    location: "Salt Lake, Kolkata",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
  },
  {
    id: 2,
    name: "Mountain Bicycle",
    category: "Sports & Outdoors",
    price: 250,
    location: "New Town, Kolkata",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700",
  },
  {
    id: 3,
    name: "Professional Drill Machine",
    category: "Tools & Equipment",
    price: 150,
    location: "Park Street, Kolkata",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700",
  },
  {
    id: 4,
    name: "Modern Lounge Chair",
    category: "Furniture",
    price: 300,
    location: "Bidhannagar, Kolkata",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
  },
  {
    id: 5,
    name: "Sony Wireless Headphones",
    category: "Electronics",
    price: 120,
    location: "Howrah, Kolkata",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 6,
    name: "Acoustic Guitar",
    category: "Music & Entertainment",
    price: 200,
    location: "New Town, Kolkata",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=700",
  },
  {
    id: 7,
    name: "Study Desk",
    category: "Furniture",
    price: 180,
    location: "Salt Lake, Kolkata",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700",
  },
  {
    id: 8,
    name: "Camping Backpack",
    category: "Sports & Outdoors",
    price: 100,
    location: "Park Street, Kolkata",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
  },
];

const categories = [
  "All Categories",
  "Electronics",
  "Sports & Outdoors",
  "Tools & Equipment",
  "Furniture",
  "Books & Education",
  "Music & Entertainment",
];

function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [category, setCategory] = useState(
    searchParams.get("category") || "All Categories",
  );

  const [location, setLocation] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sort, setSort] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || product.category === category;

      const matchesLocation = product.location
        .toLowerCase()
        .includes(location.toLowerCase());

      const matchesPrice = product.price <= maxPrice;

      return (
        matchesSearch && matchesCategory && matchesLocation && matchesPrice
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, location, maxPrice, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setLocation("");
    setMaxPrice(2000);
    setSort("recommended");
    setSearchParams({});
  };

  const handleSearch = (value) => {
    setSearch(value);
    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  };

  const handleCategory = (value) => {
    setCategory(value);

    const params = new URLSearchParams(searchParams);

    if (value === "All Categories") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    setSearchParams(params);
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      {/* Page Header */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#174C3C]">
            Discover Something New
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-[#242824] mt-3">
            Explore Rentals
          </h1>

          <p className="text-gray-500 mt-3">
            Find the perfect item for your next need.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-2xl flex items-center bg-[#FAF9F6] border border-gray-200 rounded-xl px-4">
            <Search size={21} className="text-[#174C3C]" />

            <input
              type="text"
              placeholder="Search cameras, bikes, furniture..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-transparent outline-none px-4 py-4 text-sm"
            />

            {search && (
              <button onClick={() => handleSearch("")}>
                <X size={19} className="text-gray-500" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex justify-between items-center mb-7">
          <div>
            <h2 className="text-xl font-bold text-[#242824]">
              Available Items
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {filteredProducts.length} items found
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 px-4 py-2.5 rounded-lg text-sm font-medium"
            >
              <SlidersHorizontal size={17} />
              Filters
            </button>

            <div className="flex items-center gap-2 border border-gray-200 bg-white rounded-lg px-3 py-2.5">
              <ArrowUpDown size={16} className="text-gray-500" />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent outline-none text-sm text-gray-700"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[250px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`${showFilters ? "block" : "hidden"} lg:block bg-white border border-gray-100 rounded-2xl p-6 h-fit`}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-[#242824]">Filters</h3>

              <button
                onClick={resetFilters}
                className="text-sm text-[#174C3C] font-semibold"
              >
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div className="pb-6 border-b border-gray-100">
              <h4 className="font-semibold text-sm mb-4">Categories</h4>

              <div className="space-y-3">
                {categories.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={category === item}
                      onChange={() => handleCategory(item)}
                      className="accent-[#174C3C]"
                    />

                    {item}
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="py-6 border-b border-gray-100">
              <h4 className="font-semibold text-sm mb-4">Maximum Price</h4>

              <div className="flex justify-between text-sm mb-3">
                <span className="text-gray-500">Up to</span>
                <span className="font-bold text-[#174C3C]">
                  ₹{maxPrice}/day
                </span>
              </div>

              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#174C3C]"
              />

              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>₹100</span>
                <span>₹2000</span>
              </div>
            </div>

            {/* Location Filter */}
            <div className="pt-6">
              <h4 className="font-semibold text-sm mb-4">Location</h4>

              <div className="flex items-center border border-gray-200 rounded-lg px-3">
                <MapPin size={17} className="text-gray-400" />

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter area..."
                  className="w-full p-3 outline-none text-sm"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div>
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="h-52 overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      <span className="absolute top-3 left-3 bg-white/95 rounded-full px-3 py-1.5 text-xs font-semibold text-[#174C3C]">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-[#242824]">
                          {item.name}
                        </h3>

                        <span className="flex items-center gap-1 text-sm text-amber-500">
                          <Star size={15} fill="currentColor" />
                          {item.rating}
                        </span>
                      </div>

                      <p className="flex items-center gap-1 text-sm text-gray-500 mt-3">
                        <MapPin size={15} />
                        {item.location}
                      </p>

                      <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
                        <p className="text-xl font-bold text-[#174C3C]">
                          ₹{item.price}
                          <span className="text-xs text-gray-500 font-normal">
                            /day
                          </span>
                        </p>

                        <Link
                          to={`/product/${item.id}`}
                          state={{ product: item }}
                          className="text-sm font-semibold text-[#174C3C] hover:underline"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-gray-100 rounded-2xl py-20 px-5 text-center">
                <PackageSearch size={50} className="mx-auto text-gray-300" />

                <h3 className="text-xl font-bold text-[#242824] mt-5">
                  No items found
                </h3>

                <p className="text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-6 bg-[#174C3C] text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Explore;
