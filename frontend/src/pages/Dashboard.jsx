
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  UserRound,
  Settings,
  Plus,
  Menu,
  X,
  CalendarDays,
  IndianRupee,
  LogOut,
  Search,
  Bell,
  ChevronRight,
  Repeat2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

// Demo rentals - Rental backend will be connected later.
const myRentals = [
  {
    id: 1,
    name: "MacBook Pro",
    category: "Electronics",
    owner: "Rahul Sharma",
    price: 1200,
    status: "Ongoing",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    dates: "25 Nov - 30 Nov 2026",
  },
  {
    id: 2,
    name: "DSLR Camera",
    category: "Photography",
    owner: "Aman Verma",
    price: 500,
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    dates: "10 Nov - 12 Nov 2026",
  },
];

const menuItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "listings", label: "My Listings", icon: Package },
  { id: "rentals", label: "My Rentals", icon: ShoppingBag },
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "settings", label: "Settings", icon: Settings },
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Real listings from MongoDB
  const [myListings, setMyListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [listingsError, setListingsError] = useState("");

  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();

  // Fetch logged-in user's listings
  const fetchMyListings = async () => {
    try {
      setListingsLoading(true);
      setListingsError("");

      const response = await api.get("/listings/my");

      setMyListings(response.data.listings || []);
    } catch (error) {
      console.error("Fetching listings failed:", error);

      setListingsError(
        error.response?.data?.message ||
          "Unable to load your listings. Please try again."
      );
    } finally {
      setListingsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  // Authenticated user details
  const user = {
    name: authUser?.name || "User",
    email: authUser?.email || "",
    initials: authUser?.name
      ? authUser.name
          .split(" ")
          .map((word) => word[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "U",
    location: authUser?.location || "Not added",
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Dynamic statistics
  const approvedListings = myListings.filter(
    (item) => item.status === "approved"
  ).length;

  const stats = [
    {
      title: "Active Listings",
      value: listingsLoading
        ? "..."
        : String(approvedListings).padStart(2, "0"),
      icon: Package,
      description: "Approved products listed by you",
    },
    {
      title: "Total Rentals",
      value: "—",
      icon: ShoppingBag,
      description: "Rental feature coming soon",
    },
    {
      title: "Total Earnings",
      value: "—",
      icon: IndianRupee,
      description: "Will update after bookings",
    },
    {
      title: "Total Spent",
      value: "—",
      icon: IndianRupee,
      description: "Will update after rentals",
    },
  ];

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  // Status styling
  const statusStyle = (status) => {
    const normalizedStatus = status?.toLowerCase();

    if (
      normalizedStatus === "approved" ||
      normalizedStatus === "active" ||
      normalizedStatus === "completed"
    ) {
      return "bg-green-50 text-green-700";
    }

    if (
      normalizedStatus === "rented" ||
      normalizedStatus === "ongoing"
    ) {
      return "bg-blue-50 text-blue-700";
    }

    if (normalizedStatus === "rejected") {
      return "bg-red-50 text-red-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  const formatStatus = (status) => {
    if (!status) return "Pending";

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  // Listing card - real MongoDB data
  const ListingCard = ({ item }) => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-44 object-cover"
      />

      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-bold text-[#242824]">
              {item.title}
            </h3>

            <p className="text-xs text-gray-400 mt-1">
              {item.category}
            </p>
          </div>

          <span
            className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyle(
              item.status
            )}`}
          >
            {formatStatus(item.status)}
          </span>
        </div>

        <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
          <p className="font-bold text-[#174C3C]">
            ₹{item.price}
            <span className="text-xs text-gray-400 font-normal">
              {" "}/day
            </span>
          </p>

          <p className="text-xs text-gray-500">
            {item.location}
          </p>
        </div>
      </div>
    </div>
  );

  // Rental card - demo data for now
  const RentalCard = ({ item }) => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-44 object-cover"
      />

      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-bold text-[#242824]">
              {item.name}
            </h3>

            <p className="text-xs text-gray-400 mt-1">
              {item.category}
            </p>
          </div>

          <span
            className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyle(
              item.status
            )}`}
          >
            {item.status}
          </span>
        </div>

        <div className="mt-4 space-y-2 text-sm text-gray-500">
          <p className="flex items-center gap-2">
            <UserRound size={15} />
            Owner: {item.owner}
          </p>

          <p className="flex items-center gap-2">
            <CalendarDays size={15} />
            {item.dates}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-gray-100">
          <p className="font-bold text-[#174C3C]">
            ₹{item.price}
            <span className="text-xs text-gray-400 font-normal">
              {" "}/day
            </span>
          </p>
        </div>
      </div>
    </div>
  );

  const EmptyState = ({ title, description }) => (
    <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
      <Package size={40} className="mx-auto text-gray-300 mb-4" />

      <h3 className="font-bold text-lg text-[#242824]">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        {description}
      </p>
    </div>
  );

  // Listings loading and error states
  const ListingsLoading = () => (
    <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
      <div className="w-8 h-8 border-4 border-[#174C3C]/20 border-t-[#174C3C] rounded-full animate-spin mx-auto mb-4" />

      <p className="text-sm text-gray-500">
        Loading your listings...
      </p>
    </div>
  );

  const ListingsError = () => (
    <div className="bg-white border border-red-100 rounded-2xl p-10 text-center">
      <p className="text-red-600 font-semibold">
        {listingsError}
      </p>

      <button
        onClick={fetchMyListings}
        className="mt-4 px-5 py-2.5 rounded-xl bg-[#174C3C] text-white text-sm font-semibold hover:bg-[#103B2E] transition"
      >
        Try Again
      </button>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "listings":
        return (
          <>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">
              <div>
                <h2 className="text-2xl font-bold text-[#242824]">
                  My Listings
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Manage the products you offer for rent.
                </p>
              </div>

              <Link
                to="/list-item"
                className="bg-[#174C3C] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-[#103B2E] transition"
              >
                <Plus size={18} />
                List an Item
              </Link>
            </div>

            {listingsLoading ? (
              <ListingsLoading />
            ) : listingsError ? (
              <ListingsError />
            ) : myListings.length === 0 ? (
              <EmptyState
                title="No listings yet"
                description="You haven't listed any products. Start by listing your first item!"
              />
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {myListings.map((item) => (
                  <ListingCard key={item._id} item={item} />
                ))}
              </div>
            )}
          </>
        );

      case "rentals":
        return (
          <>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">
              <div>
                <h2 className="text-2xl font-bold text-[#242824]">
                  My Rentals
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Track the products you have rented.
                </p>
              </div>

              <Link
                to="/explore"
                className="bg-[#174C3C] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-[#103B2E] transition"
              >
                <Search size={18} />
                Explore Products
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {myRentals.map((item) => (
                <RentalCard key={item.id} item={item} />
              ))}
            </div>
          </>
        );

      case "profile":
        return (
          <>
            <h2 className="text-2xl font-bold text-[#242824] mb-2">
              My Profile
            </h2>

            <p className="text-sm text-gray-500 mb-7">
              Manage your personal information.
            </p>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 max-w-2xl">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-16 h-16 rounded-full bg-[#174C3C] text-white flex items-center justify-center text-xl font-bold">
                  {user.initials}
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    RentLoop User
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-xs text-gray-400">
                    Full Name
                  </label>

                  <p className="font-medium mt-1">
                    {user.name}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-400">
                    Email Address
                  </label>

                  <p className="font-medium mt-1">
                    {user.email}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-400">
                    Location
                  </label>

                  <p className="font-medium mt-1">
                    {user.location}
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  alert("Profile editing will be available soon.")
                }
                className="mt-7 px-5 py-3 rounded-xl bg-[#174C3C] text-white font-semibold hover:bg-[#103B2E] transition"
              >
                Edit Profile
              </button>
            </div>
          </>
        );

      case "settings":
        return (
          <>
            <h2 className="text-2xl font-bold text-[#242824] mb-2">
              Settings
            </h2>

            <p className="text-sm text-gray-500 mb-7">
              Manage your account preferences and security.
            </p>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 max-w-2xl space-y-6">
              <div>
                <h3 className="font-semibold">
                  Account Security
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Manage your password and login security.
                </p>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="font-semibold">
                  Notifications
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Manage booking and listing notifications.
                </p>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="font-semibold">
                  Account
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Manage your RentLoop account preferences.
                </p>
              </div>
            </div>
          </>
        );

      default:
        return (
          <>
            {/* Welcome */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#242824]">
                  Welcome back, {user.name.split(" ")[0]}!
                </h2>

                <p className="text-gray-500 mt-2">
                  Here's what's happening with your RentLoop account.
                </p>
              </div>

              <Link
                to="/list-item"
                className="bg-[#174C3C] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-[#103B2E] transition"
              >
                <Plus size={18} />
                List an Item
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-9">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="bg-white p-5 rounded-2xl border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#174C3C]/10 text-[#174C3C] flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-2xl font-bold text-[#242824]">
                      {stat.value}
                    </h3>

                    <p className="font-semibold text-sm mt-1">
                      {stat.title}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      {stat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Two Activities */}
            <div className="grid lg:grid-cols-2 gap-7">
              {/* My Listings */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#242824]">
                      My Listings
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Products you're offering for rent
                    </p>
                  </div>

                  <button
                    onClick={() => changeTab("listings")}
                    className="text-sm font-semibold text-[#174C3C] flex items-center gap-1"
                  >
                    View All
                    <ChevronRight size={16} />
                  </button>
                </div>

                {listingsLoading ? (
                  <ListingsLoading />
                ) : listingsError ? (
                  <ListingsError />
                ) : myListings.length === 0 ? (
                  <EmptyState
                    title="No listings yet"
                    description="Your listed products will appear here."
                  />
                ) : (
                  <div className="space-y-3">
                    {myListings.slice(0, 2).map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 rounded-xl object-cover"
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">
                            {item.title}
                          </h4>

                          <p className="text-xs text-gray-400 mt-1">
                            ₹{item.price}/day
                          </p>
                        </div>

                        <span
                          className={`text-xs px-2.5 py-1 rounded-full ${statusStyle(
                            item.status
                          )}`}
                        >
                          {formatStatus(item.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* My Rentals */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#242824]">
                      My Rentals
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Demo data - rental feature coming soon
                    </p>
                  </div>

                  <button
                    onClick={() => changeTab("rentals")}
                    className="text-sm font-semibold text-[#174C3C] flex items-center gap-1"
                  >
                    View All
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  {myRentals.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">
                          {item.name}
                        </h4>

                        <p className="text-xs text-gray-400 mt-1">
                          {item.dates}
                        </p>
                      </div>

                      <span
                        className={`text-xs px-2.5 py-1 rounded-full ${statusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Quick Actions */}
            <section className="mt-9 bg-[#174C3C] rounded-2xl p-7 sm:p-9 text-white">
              <h3 className="text-xl font-bold">
                Make the most of RentLoop
              </h3>

              <p className="text-sm text-white/70 mt-2 max-w-xl">
                Need something? Find it. Have something useful? Share it
                with others and earn.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  to="/explore"
                  className="bg-white text-[#174C3C] px-5 py-3 rounded-xl font-semibold text-sm hover:bg-gray-100 transition"
                >
                  Explore Products
                </Link>

                <Link
                  to="/list-item"
                  className="bg-[#C6A66B] text-[#242824] px-5 py-3 rounded-xl font-semibold text-sm hover:bg-[#d3b77f] transition"
                >
                  List Your Product
                </Link>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-gray-600"
            >
              {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            <Link to="/" className="flex items-center gap-2 text-[#174C3C]">
              <Repeat2 size={27} />
              <span className="text-xl font-bold">RentLoop</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden sm:block text-sm text-gray-500 hover:text-[#174C3C]"
            >
              Visit Website
            </Link>

            <button
              onClick={() => alert("Notifications coming soon.")}
              className="relative text-gray-500 hover:text-[#174C3C]"
            >
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#C6A66B]" />
            </button>

            <div className="w-9 h-9 rounded-full bg-[#174C3C] text-white flex items-center justify-center text-sm font-bold">
              {user.initials}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-16 left-0 z-40 w-72 bg-white border-r border-gray-100 h-[calc(100vh-64px)] p-5 transition-transform duration-300 ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="flex items-center gap-3 p-3 mb-7">
            <div className="w-12 h-12 rounded-full bg-[#174C3C] text-white flex items-center justify-center font-bold">
              {user.initials}
            </div>

            <div className="min-w-0">
              <h3 className="font-bold text-sm truncate">
                {user.name}
              </h3>

              <p className="text-xs text-gray-400">
                Normal User
              </p>
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-wider text-gray-400 font-bold px-3 mb-3">
            Account Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => changeTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    active
                      ? "bg-[#174C3C] text-white"
                      : "text-gray-500 hover:bg-[#174C3C]/5 hover:text-[#174C3C]"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-5 right-5 border-t border-gray-100 pt-5">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-7 lg:p-9">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
