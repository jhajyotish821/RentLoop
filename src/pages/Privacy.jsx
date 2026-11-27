
import { Link } from "react-router-dom";
import {
  Repeat2,
  ShieldCheck,
  LockKeyhole,
  UserCheck,
  Database,
  Eye,
  Mail,
  ArrowLeft,
} from "lucide-react";

function Privacy() {
  const sections = [
    {
      icon: Database,
      title: "1. Information We Collect",
      content: [
        "Account information such as your name, email address and phone number.",
        "Profile information and details you provide when creating a rental listing.",
        "Rental activity, booking details and communication related to transactions.",
        "Basic technical information such as browser type and device information.",
      ],
    },
    {
      icon: Eye,
      title: "2. How We Use Your Information",
      content: [
        "To create and manage your RentLoop account.",
        "To connect renters with owners and facilitate rental requests.",
        "To communicate important account and transaction updates.",
        "To improve platform functionality, safety and user experience.",
        "To detect suspicious activity and prevent misuse of the platform.",
      ],
    },
    {
      icon: LockKeyhole,
      title: "3. Data Protection",
      content: [
        "We aim to use appropriate security measures to protect your personal information.",
        "Access to personal information should be limited to authorized personnel and systems.",
        "Users should keep their account credentials confidential.",
        "No online platform can guarantee absolute security of information.",
      ],
    },
    {
      icon: UserCheck,
      title: "4. Sharing of Information",
      content: [
        "Relevant profile and listing information may be visible to other users.",
        "Information may be shared when necessary to facilitate a rental transaction.",
        "We do not intend to sell users' personal information to third parties.",
        "Information may be disclosed when required by applicable law.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "5. Your Privacy Choices",
      content: [
        "You can review and update available account information through your profile.",
        "You can contact our support team regarding privacy-related concerns.",
        "You may request account deletion, subject to applicable legal and operational requirements.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">

      {/* Header */}
      <div className="border-b border-[#EEEAE1] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-5 sm:px-8">
          <Link to="/" className="flex w-fit items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174C3C] text-white">
              <Repeat2 size={22} />
            </div>
            <span className="text-xl font-bold text-[#174C3C]">
              RentLoop
            </span>
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#174C3C]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7EFEA] text-[#174C3C]">
            <ShieldCheck size={29} />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#242824] sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm leading-7 text-gray-500">
            Your privacy matters to us. This policy explains how RentLoop
            collects, uses and protects information when you use our
            marketplace.
          </p>

          <p className="mt-4 text-xs text-gray-400">
            Last updated: November 28, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#174C3C]">
            Introduction
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-500">
            RentLoop is a rental marketplace that helps people rent products
            and list items they own. This Privacy Policy describes our
            intended approach to handling personal information while using
            our website and services.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="mt-6 space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#174C3C]">
                    <Icon size={20} />
                  </div>

                  <h2 className="text-lg font-bold text-[#242824]">
                    {section.title}
                  </h2>
                </div>

                <ul className="mt-5 space-y-3">
                  {section.content.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-7 text-gray-500"
                    >
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A66B]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Contact */}
        <div className="mt-6 rounded-2xl bg-[#174C3C] p-7 text-white sm:p-9">
          <div className="flex items-center gap-3">
            <Mail size={23} />
            <h2 className="text-xl font-bold">
              Privacy Questions?
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-white/75">
            If you have questions or concerns about this Privacy Policy,
            please contact our support team.
          </p>

          <a
            href="mailto:support@rentloop.com"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] transition hover:bg-[#EEEAE1]"
          >
            <Mail size={16} />
            support@rentloop.com
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#EEEAE1] pt-7 text-sm">
          <Link to="/terms" className="font-semibold text-[#174C3C] hover:underline">
            Terms & Conditions →
          </Link>

          <Link to="/contact" className="font-semibold text-[#174C3C] hover:underline">
            Contact Us →
          </Link>
        </div>

      </main>
    </div>
  );
}

export default Privacy;
