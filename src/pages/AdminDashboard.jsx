
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Package,
  CalendarDays,
  IndianRupee,
  Search,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

const initialListings = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Headphones",
    owner: "Rahul Sharma",
    category: "Electronics",
    price: 250,
    status: "Pending",
  },
  {
    id: 2,
    name: "Canon EOS 1500D DSLR",
    owner: "Aman Verma",
    category: "Electronics",
    price: 600,
    status: "Approved",
  },
  {
    id: 3,
    name: "Mountain Bicycle",
    owner: "Rohit Singh",
    category: "Sports",
    price: 300,
    status: "Pending",
  },
  {
    id: 4,
    name: "MacBook Pro M2",
    owner: "Priya Das",
    category: "Electronics",
    price: 1200,
    status: "Approved",
  },
];

const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    joined: "Nov 20, 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Aman Verma",
    email: "aman@example.com",
    joined: "Nov 21, 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Das",
    email: "priya@example.com",
    joined: "Nov 22, 2026",
    status: "Active",
  },
  {
    id: 4,
    name: "Rohit Singh",
    email: "rohit@example.com",
    joined: "Nov 24, 2026",
    status: "Blocked",
  },
];

const bookings = [
  {
    id: "#RL1024",
    product: "Sony Headphones",
    renter: "Amit Kumar",
    owner: "Rahul Sharma",
    amount: 750,
    status: "Ongoing",
  },
  {
    id: "#RL1023",
    product: "Canon DSLR",
    renter: "Neha Gupta",
    owner: "Aman Verma",
    amount: 1200,
    status: "Completed",
  },
  {
    id: "#RL1022",
    product: "Mountain Bicycle",
    renter: "Vikas Raj",
    owner: "Rohit Singh",
    amount: 600,
    status: "Pending",
  },
];

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [listings, setListings] = useState(initialListings);
  const [userList, setUserList] = useState(users);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Listings", icon: Package },
    { name: "Users", icon: Users },
    { name: "Bookings", icon: CalendarDays },
  ];

  const updateListing = (id, status) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const toggleUserStatus = (id) => {
    setUserList((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    );
  };

  const filteredListings = listings.filter((item) =>
    `${item.name} ${item.owner} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredUsers = userList.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const stats = [
    {
      title: "Total Users",
      value: "1,248",
      change: "+12.5%",
      icon: Users,
    },
    {
      title: "Total Listings",
      value: "856",
      change: "+8.2%",
      icon: Package,
    },
    {
      title: "Total Bookings",
      value: "2,430",
      change: "+18.4%",
      icon: CalendarDays,
    },
    {
      title: "Platform Revenue",
      value: "₹1.8L",
      change: "+14.6%",
      icon: IndianRupee,
    },
  ];

  const statusStyle = (status) => {
    if (status === "Approved" || status === "Active" || status === "Completed") {
      return "bg-green-50 text-green-700";
    }
    if (status === "Blocked" || status === "Rejected") {
      return "bg-red-50 text-red-600";
    }
    if (status === "Ongoing") {
      return "bg-blue-50 text-blue-700";
    }
    return "bg-amber-50 text-amber-700";
  };

  return (
    <div className="min-h-screen bg-[#F7F8F6] lg:flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#EEEAE1] bg-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#EEEAE1] px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174C3C] text-white">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#174C3C]">RentLoop</h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Admin Panel
              </p>
            </div>
          </div>

          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X size={21} />
          </button>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
            Management
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setSearch("");
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    activeTab === item.name
                      ? "bg-[#174C3C] text-white"
                      : "text-gray-500 hover:bg-[#F4F6F3] hover:text-[#174C3C]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#EEEAE1] p-5">
          <div className="flex items-center gap-3 rounded-xl bg-[#F7F8F6] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174C3C] font-bold text-white">
              A
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#242824]">
                Administrator
              </p>
              <p className="text-xs text-gray-400">admin@rentloop.com</p>
            </div>
          </div>

          <button
            onClick={() => {
              window.location.href = "/login";
            }}
            className="mt-4 w-full rounded-xl border border-[#EEEAE1] py-3 text-sm font-semibold text-gray-500 hover:bg-gray-50"
          >
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#EEEAE1] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-600 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-[#242824]">
                {activeTab}
              </h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Manage your RentLoop marketplace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => alert("No new notifications.")}
              className="relative rounded-xl border border-[#EEEAE1] p-2.5 text-gray-500"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#E7EFEA] font-bold text-[#174C3C] sm:flex">
              A
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">

          {/* Overview */}
          {activeTab === "Overview" && (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#242824]">
                    Welcome back, Admin!
                  </h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Here's what's happening with your marketplace.
                  </p>
                </div>

                <span className="rounded-xl bg-[#E7EFEA] px-4 py-2 text-sm font-semibold text-[#174C3C]">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-600" />
                  Platform Active
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl border border-[#EEEAE1] bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#174C3C]">
                          <Icon size={21} />
                        </div>
                        <MoreHorizontal size={20} className="text-gray-300" />
                      </div>

                      <p className="mt-5 text-sm text-gray-500">
                        {stat.title}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-[#242824]">
                        {stat.value}
                      </h3>
                      <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-green-600">
                        <TrendingUp size={14} />
                        {stat.change} this month
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-6 xl:grid-cols-3">

                <div className="rounded-2xl border border-[#EEEAE1] bg-white p-6 xl:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-[#242824]">
                        Recent Listings
                      </h3>
                      <p className="mt-1 text-xs text-gray-400">
                        Latest products added to RentLoop
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveTab("Listings")}
                      className="flex items-center gap-1 text-sm font-semibold text-[#174C3C]"
                    >
                      View All <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="mt-6 space-y-4">
                    {listings.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F0EC] pb-4 last:border-0"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#242824]">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {item.owner} · {item.category}
                          </p>
                        </div>

                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EEEAE1] bg-white p-6">
                  <h3 className="font-bold text-[#242824]">
                    Pending Approvals
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Listings waiting for review
                  </p>

                  <div className="mt-7 text-center">
                    <p className="text-5xl font-bold text-[#174C3C]">
                      {listings.filter((item) => item.status === "Pending").length}
                    </p>
                    <p className="mt-2 text-sm text-gray-400">
                      Pending listings
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab("Listings")}
                    className="mt-7 w-full rounded-xl bg-[#174C3C] py-3 text-sm font-semibold text-white hover:bg-[#10392D]"
                  >
                    Review Listings
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Listings */}
          {activeTab === "Listings" && (
            <div className="rounded-2xl border border-[#EEEAE1] bg-white p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#242824]">
                    Manage Listings
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Review and manage product submissions.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#EEEAE1] px-3 py-2">
                  <Search size={17} className="text-gray-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search listings..."
                    className="w-36 text-sm outline-none sm:w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead>
                    <tr className="border-b border-[#EEEAE1] text-xs uppercase text-gray-400">
                      <th className="pb-4">Product</th>
                      <th className="pb-4">Owner</th>
                      <th className="pb-4">Price / Day</th>
                      <th className="pb-4">Status</th>
                      <th className="pb-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredListings.map((item) => (
                      <tr key={item.id} className="border-b border-[#F1F0EC]">
                        <td className="py-5">
                          <p className="text-sm font-semibold text-[#242824]">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {item.category}
                          </p>
                        </td>
                        <td className="py-5 text-sm text-gray-500">
                          {item.owner}
                        </td>
                        <td className="py-5 text-sm font-semibold text-[#174C3C]">
                          ₹{item.price}
                        </td>
                        <td className="py-5">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-5">
                          {item.status === "Pending" ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => updateListing(item.id, "Approved")}
                                title="Approve"
                                className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100"
                              >
                                <CheckCircle2 size={18} />
                              </button>
                              <button
                                onClick={() => updateListing(item.id, "Rejected")}
                                title="Reject"
                                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                              >
                                <XCircle size={18} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => updateListing(item.id, "Pending")}
                              className="text-xs font-semibold text-[#174C3C] underline"
                            >
                              Reset Status
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredListings.length === 0 && (
                  <p className="py-10 text-center text-sm text-gray-400">
                    No listings found.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Users */}
          {activeTab === "Users" && (
            <div className="rounded-2xl border border-[#EEEAE1] bg-white p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#242824]">
                    Manage Users
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    View and manage registered members.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#EEEAE1] px-3 py-2">
                  <Search size={17} className="text-gray-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-36 text-sm outline-none sm:w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-b border-[#EEEAE1] text-xs uppercase text-gray-400">
                      <th className="pb-4">User</th>
                      <th className="pb-4">Joined</th>
                      <th className="pb-4">Status</th>
                      <th className="pb-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-[#F1F0EC]">
                        <td className="py-5">
                          <p className="text-sm font-semibold text-[#242824]">
                            {user.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {user.email}
                          </p>
                        </td>
                        <td className="py-5 text-sm text-gray-500">
                          {user.joined}
                        </td>
                        <td className="py-5">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-5">
                          <button
                            onClick={() => toggleUserStatus(user.id)}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                              user.status === "Active"
                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                : "bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                          >
                            {user.status === "Active" ? "Block User" : "Unblock"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredUsers.length === 0 && (
                  <p className="py-10 text-center text-sm text-gray-400">
                    No users found.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Bookings */}
          {activeTab === "Bookings" && (
            <div className="rounded-2xl border border-[#EEEAE1] bg-white p-5 sm:p-7">
              <h3 className="text-lg font-bold text-[#242824]">
                Rental Bookings
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                Monitor all marketplace rental transactions.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead>
                    <tr className="border-b border-[#EEEAE1] text-xs uppercase text-gray-400">
                      <th className="pb-4">Booking ID</th>
                      <th className="pb-4">Product</th>
                      <th className="pb-4">Renter / Owner</th>
                      <th className="pb-4">Amount</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-[#F1F0EC]">
                        <td className="py-5 text-sm font-semibold text-[#174C3C]">
                          {booking.id}
                        </td>
                        <td className="py-5 text-sm text-[#242824]">
                          {booking.product}
                        </td>
                        <td className="py-5 text-sm text-gray-500">
                          <p>{booking.renter}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            Owner: {booking.owner}
                          </p>
                        </td>
                        <td className="py-5 text-sm font-semibold text-[#242824]">
                          ₹{booking.amount}
                        </td>
                        <td className="py-5">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(booking.status)}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
