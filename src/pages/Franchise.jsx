
import React from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  GraduationCap,
  BookOpen,
  School,
  Users,
  Rocket,
  ArrowRight,
} from "lucide-react";

export default function Franchise() {
  const benefits = [
    {
      title: "Strong Brand Support",
      icon: <BadgeCheck size={40} className="text-pink-500" />,
      description:
        "Build your preschool with the support of the trusted Doraland Preschool brand.",
    },
    {
      title: "Training & Guidance",
      icon: <GraduationCap size={40} className="text-blue-500" />,
      description:
        "Receive continuous guidance for academics, operations, and management.",
    },
    {
      title: "Quality Education Model",
      icon: <BookOpen size={40} className="text-green-500" />,
      description:
        "Implement a child-focused learning approach designed for holistic development.",
    },
  ];

  const reasons = [
    {
      icon: "🌈",
      title: "Trusted Preschool Brand",
    },
    {
      icon: "📚",
      title: "Child-Friendly Learning",
    },
    {
      icon: "👩‍🏫",
      title: "Teacher Training Support",
    },
    {
      icon: "🎯",
      title: "Proven Academic System",
    },
    {
      icon: "🤝",
      title: "Operational Guidance",
    },
    {
      icon: "🚀",
      title: "Growth Opportunities",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-pink-50 via-white to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-pink-500 text-white px-6 py-2 rounded-full font-semibold">
            Franchise Opportunities Available!
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-500 mt-6 mb-5">
            Grow With Doraland Preschool
          </h1>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Doraland Pre-School is expanding and welcomes passionate educators
            and entrepreneurs to become a part of our growing preschool network.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link
              to="/contact"
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition"
            >
              Contact Us
            </Link>

            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition"
            >
              Apply for Franchise
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-pink-50 flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[35px] shadow-xl p-10">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">
            Why Partner With Doraland?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((item, index) => (
              <div
                key={index}
                className="bg-pink-50 rounded-3xl p-6 text-center"
              >
                <div className="text-5xl mb-4">{item.icon}</div>

                <h3 className="font-bold text-lg text-gray-800">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Franchise Process */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-pink-500 mb-12">
            Franchise Process
          </h2>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              "Submit Inquiry",
              "Discussion & Consultation",
              "Location Evaluation",
              "Training & Setup",
              "Launch Preschool",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-md p-6 text-center"
              >
                <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {index + 1}
                </div>

                <p className="font-semibold text-gray-700">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Notice */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto bg-yellow-100 rounded-[35px] p-10 text-center shadow-lg">
          <h2 className="text-3xl font-bold text-yellow-700 mb-4">
            Investment Details Coming Soon
          </h2>

          <p className="text-gray-700 text-lg">
            Franchise plans and investment information will be announced soon.
            Contact us today to receive future updates and opportunities.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-pink-500 to-blue-500 text-white rounded-[40px] p-10 md:p-14 text-center shadow-2xl">
          <School size={60} className="mx-auto mb-6" />

          <h2 className="text-4xl font-bold mb-4">
            Ready to Build Young Minds?
          </h2>

          <p className="max-w-2xl mx-auto text-lg mb-8">
            Join the Doraland Preschool family and become a part of a growing
            educational journey that inspires children to learn, explore, and
            succeed.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-pink-500 px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition"
          >
            Contact Us Today
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}

