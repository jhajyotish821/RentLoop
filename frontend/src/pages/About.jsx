
import { Link } from "react-router-dom";
import {
  Repeat2,
  Users,
  Leaf,
  ShieldCheck,
  Target,
  ArrowRight,
} from "lucide-react";

function About() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">

      {/* Hero */}
      <section className="bg-[#174C3C] text-white py-24 px-5">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[#C6A66B] font-semibold tracking-widest text-sm">
            ABOUT RENTLOOP
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-5 leading-tight">
            Don't Buy.
            <br />
            Just Rent.
          </h1>

          <p className="text-gray-200 max-w-2xl mx-auto mt-6 text-lg leading-8">
            We believe access matters more than ownership. RentLoop makes
            renting everyday products simple, affordable and convenient.
          </p>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 bg-[#C6A66B] text-[#242824] px-7 py-3.5 rounded-lg font-bold mt-9 hover:bg-[#d8b97f] transition"
          >
            Explore Rentals <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-[#174C3C] font-semibold text-sm">
              OUR STORY
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#242824] mt-3">
              A smarter way to use the things we need.
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              How often do we buy something expensive just to use it a few
              times? A camera for a weekend trip, tools for a home project,
              or furniture for a temporary stay.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              RentLoop aims to connect people who have useful items with
              people who need them temporarily. Instead of buying everything,
              people can share resources and make better use of what already
              exists.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
              alt="People collaborating"
              className="w-full h-[380px] object-cover"
            />
          </div>

        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#EEEAE1] py-20 px-5">
        <div className="max-w-5xl mx-auto text-center">
          <Target size={42} className="text-[#174C3C] mx-auto" />

          <h2 className="text-3xl md:text-4xl font-bold text-[#242824] mt-5">
            Our Mission
          </h2>

          <p className="text-gray-600 text-lg leading-8 max-w-3xl mx-auto mt-5">
            To build a community-driven rental marketplace where people can
            save money, earn from unused belongings and make everyday
            resources more accessible.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center mb-12">
          <span className="text-[#174C3C] font-semibold text-sm">
            WHAT WE BELIEVE IN
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#242824] mt-3">
            Our Core Values
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7">

          <div className="bg-white border border-gray-200 rounded-2xl p-7">
            <div className="bg-[#E5EEE9] w-14 h-14 rounded-xl flex items-center justify-center">
              <Users size={27} className="text-[#174C3C]" />
            </div>
            <h3 className="text-xl font-bold mt-5">Community First</h3>
            <p className="text-gray-500 leading-7 mt-3">
              Connecting people and helping communities share resources.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-7">
            <div className="bg-[#E5EEE9] w-14 h-14 rounded-xl flex items-center justify-center">
              <Leaf size={27} className="text-[#174C3C]" />
            </div>
            <h3 className="text-xl font-bold mt-5">Sustainable Living</h3>
            <p className="text-gray-500 leading-7 mt-3">
              Encouraging reuse and reducing unnecessary purchases.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-7">
            <div className="bg-[#E5EEE9] w-14 h-14 rounded-xl flex items-center justify-center">
              <ShieldCheck size={27} className="text-[#174C3C]" />
            </div>
            <h3 className="text-xl font-bold mt-5">Trust & Transparency</h3>
            <p className="text-gray-500 leading-7 mt-3">
              Building a rental experience based on clear expectations and
              responsible interactions.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="bg-[#174C3C] rounded-3xl p-10 md:p-16 text-center text-white">
          <Repeat2 size={38} className="mx-auto text-[#C6A66B]" />

          <h2 className="text-3xl md:text-4xl font-bold mt-5">
            Be Part of the Loop
          </h2>

          <p className="text-gray-200 mt-4 max-w-xl mx-auto leading-7">
            Start sharing, renting and making better use of everyday things.
          </p>

          <Link
            to="/explore"
            className="inline-block bg-[#C6A66B] text-[#242824] px-7 py-3.5 rounded-lg font-bold mt-8 hover:bg-[#d8b97f] transition"
          >
            Start Exploring
          </Link>
        </div>
      </section>

    </div>
  );
}

export default About;
