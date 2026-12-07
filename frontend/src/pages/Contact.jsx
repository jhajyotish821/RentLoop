
import { useState } from "react";
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

const faqs = [
  {
    question: "How does RentLoop work?",
    answer:
      "RentLoop connects people who own items with people who need them temporarily. Browse items, select rental dates and send a request to the owner.",
  },
  {
    question: "How can I list my item?",
    answer:
      "Create an account, log in and use the List an Item option to add your product details, rental price and pickup location.",
  },
  {
    question: "How does item pickup work?",
    answer:
      "The owner and renter coordinate an in-person meeting to inspect and exchange the item.",
  },
  {
    question: "Is the security deposit refundable?",
    answer:
      "The security deposit is intended to be refundable after the rental period, subject to the agreed rental conditions and the item's condition.",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">

      {/* Hero */}
      <section className="bg-[#174C3C] text-white py-20 px-5">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[#C6A66B] font-semibold tracking-widest text-sm">
            GET IN TOUCH
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-5">
            We'd Love to Hear From You
          </h1>

          <p className="text-gray-200 max-w-2xl mx-auto mt-5 leading-8">
            Have a question, suggestion or need assistance?
            Our team is here to help you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Contact Information */}
          <div className="lg:col-span-1">

            <h2 className="text-2xl font-bold text-[#242824]">
              Contact Information
            </h2>

            <p className="text-gray-500 mt-3 leading-7">
              Choose any of the following ways to get in touch with us.
            </p>

            <div className="space-y-6 mt-9">

              <div className="flex items-start gap-4">
                <div className="bg-[#E5EEE9] p-3 rounded-xl">
                  <Mail size={22} className="text-[#174C3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#242824]">Email Us</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    support@rentloop.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#E5EEE9] p-3 rounded-xl">
                  <MapPin size={22} className="text-[#174C3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#242824]">Our Location</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Kolkata, West Bengal, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#E5EEE9] p-3 rounded-xl">
                  <Clock size={22} className="text-[#174C3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#242824]">Availability</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Contact support through our email.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 bg-[#E5EEE9] rounded-2xl p-6">
              <MessageCircle size={30} className="text-[#174C3C]" />

              <h3 className="font-bold text-[#174C3C] mt-4">
                Need quick answers?
              </h3>

              <p className="text-sm text-gray-600 mt-2 leading-6">
                Check our frequently asked questions to find answers
                to common queries.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">

            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-9 shadow-sm">

              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2
                    size={60}
                    className="text-[#174C3C] mx-auto"
                  />

                  <h2 className="text-2xl font-bold text-[#242824] mt-5">
                    Message Ready!
                  </h2>

                  <p className="text-gray-500 mt-3">
                    This is a frontend demo. Your message has not
                    actually been sent.
                  </p>

                  <button
                    onClick={() => {
                      setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                      setSubmitted(false);
                    }}
                    className="mt-7 bg-[#174C3C] text-white px-6 py-3 rounded-lg font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-[#242824]">
                    Send Us a Message
                  </h2>

                  <p className="text-gray-500 mt-2 mb-7">
                    Fill out the form below and let us know how we can help.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid md:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Your Name
                        </label>

                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                        />
                      </div>

                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject
                      </label>

                      <input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What is this regarding?"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Message
                      </label>

                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="6"
                        placeholder="Write your message here..."
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#174C3C] resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-sm text-red-600">{error}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#174C3C] text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-[#10382C] transition"
                    >
                      Send Message
                      <Send size={17} />
                    </button>

                  </form>
                </>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#EEEAE1] py-20 px-5">
        <div className="max-w-3xl mx-auto">

          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-[#174C3C]">
              FAQ
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#242824] mt-3">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-500 mt-3">
              Find answers to some common questions about RentLoop.
            </p>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-semibold text-[#242824]">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`text-[#174C3C] shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 text-sm text-gray-500 leading-7">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
