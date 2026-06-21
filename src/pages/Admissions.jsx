import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Building2,
  UserCheck,
  CheckCircle,
  School,
  FileBadge,
  CreditCard,
  ArrowRight,
} from "lucide-react";

export default function Admissions() {
  const onlineSteps = [
    "Fill out the Admission Form",
    "Submit Required Documents",
    "Verification Process",
    "Receive Admission Confirmation",
  ];

  const offlineSteps = [
    "Visit Our School Campus",
    "Meet the Admission Counselor",
    "Submit Form & Documents",
    "Confirm Admission & Begin Learning",
  ];

  const eligibility = [
    { class: "Playgroup", age: "2+ Years" },
    { class: "Nursery", age: "3+ Years" },
    { class: "LKG", age: "4+ Years" },
    { class: "UKG", age: "5+ Years" },
  ];

  const documents = [
    "Birth Certificate",
    "Aadhaar Card (Child)",
    "Aadhaar Card (Parent)",
    "Passport Size Photographs",
    "Address Proof",
    "Previous School Record (If Applicable)",
  ];

  const fees = [
    {
      class: "Playgroup",
      admission: "Contact For Details",
      tuition: "Contact For Details",
      activity: "Contact For Details",
    },
    {
      class: "Nursery",
      admission: "Contact For Details",
      tuition: "Contact For Details",
      activity: "Contact For Details",
    },
    {
      class: "LKG",
      admission: "Contact For Details",
      tuition: "Contact For Details",
      activity: "Contact For Details",
    },
    {
      class: "UKG",
      admission: "Contact For Details",
      tuition: "Contact For Details",
      activity: "Contact For Details",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-pink-50 via-white to-blue-50 min-h-screen">

      {/* Hero Section */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <span className="bg-pink-500 text-white px-6 py-2 rounded-full font-semibold">
            Admissions Open
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-500 mt-6 mb-4">
            Admissions Made Easy 🎓
          </h1>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg">
            Join Doraland Preschool and give your child a joyful beginning
            filled with learning, creativity, and growth.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">
            Admission Process
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Online */}
            <div className="bg-white rounded-[35px] shadow-xl p-8">
              <div className="flex items-center justify-center gap-3 mb-8">
                <FileText className="text-pink-500" size={32} />
                <h3 className="text-2xl font-bold text-pink-500">
                  Online Admission
                </h3>
              </div>

              <div className="space-y-5">
                {onlineSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-pink-50 p-4 rounded-2xl"
                  >
                    <div className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>

                    <p className="font-medium text-gray-700">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Offline */}
            <div className="bg-white rounded-[35px] shadow-xl p-8">
              <div className="flex items-center justify-center gap-3 mb-8">
                <Building2 className="text-blue-500" size={32} />
                <h3 className="text-2xl font-bold text-blue-500">
                  Offline Admission
                </h3>
              </div>

              <div className="space-y-5">
                {offlineSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-blue-50 p-4 rounded-2xl"
                  >
                    <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>

                    <p className="font-medium text-gray-700">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-pink-500 mb-10">
            Age Eligibility
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {eligibility.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 text-center"
              >
                <School
                  className="mx-auto text-pink-500 mb-4"
                  size={40}
                />

                <h3 className="text-xl font-bold mb-2">
                  {item.class}
                </h3>

                <p className="text-blue-600 font-semibold text-lg">
                  {item.age}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Documents */}
      <section className="pb-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-[35px] shadow-xl p-10">

          <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
            Required Documents
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {documents.map((doc, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-blue-50 p-4 rounded-2xl"
              >
                <FileBadge className="text-blue-500" />
                <span>{doc}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Fee Structure */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-pink-500 mb-10">
            Fee Structure
          </h2>

          <div className="bg-white rounded-[35px] shadow-xl overflow-hidden">

            <div className="overflow-x-auto">
              <table className="w-full">

                <thead>
                  <tr className="bg-pink-500 text-white">
                    <th className="p-4">Class</th>
                    <th className="p-4">Admission Fee</th>
                    <th className="p-4">Tuition Fee</th>
                    <th className="p-4">Activity Fee</th>
                  </tr>
                </thead>

                <tbody>
                  {fees.map((fee, index) => (
                    <tr
                      key={index}
                      className="border-b text-center"
                    >
                      <td className="p-4 font-semibold">
                        {fee.class}
                      </td>

                      <td className="p-4">
                        {fee.admission}
                      </td>

                      <td className="p-4">
                        {fee.tuition}
                      </td>

                      <td className="p-4">
                        {fee.activity}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

          <div className="mt-6 bg-yellow-100 rounded-3xl p-6 text-center">
            <CreditCard
              className="mx-auto text-yellow-600 mb-3"
              size={40}
            />

            <p className="text-gray-700">
              Registration Fee, Development Fee, Transport Fee, and Day Care
              Fee (if applicable) can be discussed during admission counseling.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-pink-500 to-blue-500 text-white rounded-[40px] p-10 text-center shadow-xl">

          <UserCheck size={60} className="mx-auto mb-5" />

          <h2 className="text-4xl font-bold mb-4">
            Ready To Begin Your Child's Journey?
          </h2>

          <p className="text-lg max-w-3xl mx-auto mb-8">
            Contact our admissions team today and take the first step toward
            a bright and joyful future for your child.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-pink-500 px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            Enquire Now
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

    </div>
  );
}