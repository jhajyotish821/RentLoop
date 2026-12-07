
import { Link } from "react-router-dom";
import {
  Repeat2,
  FileText,
  UserCheck,
  Package,
  CreditCard,
  AlertTriangle,
  ShieldCheck,
  Mail,
  ArrowLeft,
} from "lucide-react";

function Terms() {
  const sections = [
    {
      icon: UserCheck,
      title: "1. Account Registration",
      content: [
        "Users must provide accurate and complete information while creating an account.",
        "You are responsible for maintaining the confidentiality of your login credentials.",
        "Each user is responsible for all activities performed through their account.",
        "RentLoop reserves the right to restrict accounts involved in suspicious or prohibited activities.",
      ],
    },
    {
      icon: Package,
      title: "2. Listing Products",
      content: [
        "Owners must have the legal right to rent out the products they list.",
        "Product descriptions, photographs, condition and rental prices must be accurate.",
        "Owners must ensure that listed products are safe and suitable for their intended use.",
        "RentLoop may remove listings that violate platform policies.",
      ],
    },
    {
      icon: UserCheck,
      title: "3. Renting Products",
      content: [
        "Renters should carefully review product descriptions and rental conditions before booking.",
        "Renters must use rented products responsibly and return them in the agreed condition.",
        "Owners and renters should mutually confirm pickup and return arrangements.",
        "Users should communicate honestly and respectfully throughout the rental process.",
      ],
    },
    {
      icon: CreditCard,
      title: "4. Pricing and Payments",
      content: [
        "Rental prices are displayed by owners and may vary depending on the product and duration.",
        "Any applicable deposits, additional charges and payment conditions should be disclosed before confirming a rental.",
        "Users must follow the payment terms communicated through the platform.",
        "Refunds and disputes will be handled according to the applicable platform policies.",
      ],
    },
    {
      icon: AlertTriangle,
      title: "5. Cancellation and Disputes",
      content: [
        "Users should communicate cancellations as early as possible.",
        "Cancellation charges, if applicable, should be disclosed before booking confirmation.",
        "Users should report damaged, missing or misrepresented products promptly.",
        "RentLoop may assist users in resolving disputes but does not guarantee a particular outcome.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "6. Prohibited Activities",
      content: [
        "Listing stolen, illegal or prohibited products.",
        "Providing false identity or misleading product information.",
        "Using the platform for fraudulent or unlawful activities.",
        "Harassing, threatening or abusing other users.",
        "Attempting to bypass platform security or misuse user information.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">

      {/* Header */}
      <header className="border-b border-[#EEEAE1] bg-white">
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
      </header>

      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#174C3C]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Title */}
        <div className="mb-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7EFEA] text-[#174C3C]">
            <FileText size={29} />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#242824] sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-4 text-sm leading-7 text-gray-500">
            Please read these terms carefully before using RentLoop. By
            accessing or using our platform, you agree to follow these
            terms and conditions.
          </p>

          <p className="mt-4 text-xs text-gray-400">
            Last updated: November 28, 2026
          </p>
        </div>

        {/* Introduction */}
        <section className="rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#174C3C]">
            1. Introduction
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            RentLoop is an online marketplace that allows individuals to
            list products for rent and discover products offered by other
            users. These terms govern your access to and use of the
            platform.
          </p>
        </section>

        {/* Terms Sections */}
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

        {/* Liability */}
        <section className="mt-6 rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#242824]">
            7. Platform Responsibility
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            RentLoop provides a platform for users to connect with each
            other. Unless expressly stated otherwise, RentLoop does not
            own, inspect or guarantee every product listed by users.
            Rental agreements and product handovers are primarily between
            the respective owner and renter.
          </p>
        </section>

        {/* Changes */}
        <section className="mt-6 rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#242824]">
            8. Changes to These Terms
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            RentLoop may update these terms from time to time. Updated
            versions will be published on this page. Continued use of the
            platform after changes take effect indicates acceptance of
            the revised terms, to the extent permitted by applicable law.
          </p>
        </section>

        {/* Termination */}
        <section className="mt-6 rounded-2xl border border-[#EEEAE1] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#242824]">
            9. Account Suspension or Termination
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            RentLoop may suspend or restrict access to accounts that
            violate these terms, engage in fraudulent activities or
            create risks for other users. Users may also request account
            closure subject to applicable requirements.
          </p>
        </section>

        {/* Contact */}
        <div className="mt-6 rounded-2xl bg-[#174C3C] p-7 text-white sm:p-9">
          <div className="flex items-center gap-3">
            <Mail size={23} />
            <h2 className="text-xl font-bold">
              Need Help?
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-white/75">
            If you have questions about these terms, please contact our
            support team.
          </p>

          <a
            href="mailto:support@rentloop.com"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] transition hover:bg-[#EEEAE1]"
          >
            <Mail size={16} />
            support@rentloop.com
          </a>
        </div>

        {/* Footer Links */}
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#EEEAE1] pt-7 text-sm">
          <Link
            to="/privacy"
            className="font-semibold text-[#174C3C] hover:underline"
          >
            ← Privacy Policy
          </Link>

          <Link
            to="/contact"
            className="font-semibold text-[#174C3C] hover:underline"
          >
            Contact Us →
          </Link>
        </div>

      </main>
    </div>
  );
}

export default Terms;
