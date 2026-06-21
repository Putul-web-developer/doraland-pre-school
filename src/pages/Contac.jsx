
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-gradient-to-b from-pink-50 via-white to-blue-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <span className="bg-pink-500 text-white px-6 py-2 rounded-full font-semibold">
            Get In Touch
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-500 mt-6 mb-4">
            We'd Love To Hear From You!
          </h1>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg">
            Have questions about admissions, programs, or franchise
            opportunities? Our team is always happy to help.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="pb-14 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-6">

          {/* Call Us */}
          <div className="bg-white rounded-3xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300">
            <Phone className="mx-auto text-pink-500 mb-4" size={40} />
            <h3 className="font-bold text-lg mb-2">Call Us</h3>

            <p>7054511371</p>
            <p>9026457962</p>
            <p>7007339108</p>

            <p className="text-sm text-gray-500 mt-3">
              Reach us for admissions and general enquiries.
            </p>
          </div>

          {/* Email */}
          <div className="bg-white rounded-3xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300">
            <Mail className="mx-auto text-blue-500 mb-4" size={40} />
            <h3 className="font-bold text-lg mb-2">Email Us</h3>

            <a
              href="mailto:doralandpreschool@gmail.com"
              className="break-all text-blue-600 hover:underline"
            >
              doralandpreschool@gmail.com
            </a>

            <p className="text-sm text-gray-500 mt-3">
              Send us your questions and we'll get back to you.
            </p>
          </div>

          {/* WhatsApp */}
          <div className="bg-white rounded-3xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300">
            <MessageCircle
              className="mx-auto text-green-600 mb-4"
              size={40}
            />

            <h3 className="font-bold text-lg mb-2">WhatsApp</h3>

            <p className="text-sm text-gray-600 mb-4">
              Chat with our team for admission details and support.
            </p>

            <a
              href="https://wa.me/917054511371"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-semibold transition"
            >
              Chat With Us
            </a>
          </div>

          {/* Location */}
          <div className="bg-white rounded-3xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300">
            <MapPin className="mx-auto text-green-500 mb-4" size={40} />

            <h3 className="font-bold text-lg mb-2">Location</h3>

            <p>
              Near M.C. Savena College
              <br />
              Jetha Road, Barawan Kalan
              <br />
              Kakori, Lucknow - 226101
            </p>
          </div>

          {/* Opening Year */}
          <div className="bg-white rounded-3xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300">
            <Clock className="mx-auto text-yellow-500 mb-4" size={40} />

            <h3 className="font-bold text-lg mb-2">Opening Year</h3>

            <p className="font-semibold text-lg">2026</p>

            <p className="text-sm text-gray-500 mt-3">
              A new destination for early childhood education in Lucknow.
            </p>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-pink-50 rounded-3xl p-6 text-center">
            <div className="text-5xl mb-3">📅</div>

            <h3 className="font-bold text-pink-500">
              Opening Year
            </h3>

            <p>2026</p>
          </div>

          <div className="bg-blue-50 rounded-3xl p-6 text-center">
            <div className="text-5xl mb-3">👶</div>

            <h3 className="font-bold text-blue-500">
              Playgroup to UKG
            </h3>

            <p className="text-sm text-gray-500 mt-3">
              Age-appropriate learning programs for every stage.
            </p>
          </div>

          <div className="bg-yellow-50 rounded-3xl p-6 text-center">
            <div className="text-5xl mb-3">💖</div>

            <h3 className="font-bold text-yellow-600">
              Safe & Caring
            </h3>

            <p className="text-sm text-gray-500 mt-3">
              A nurturing environment where every child feels valued.
            </p>
          </div>

          <div className="bg-green-50 rounded-3xl p-6 text-center">
            <div className="text-5xl mb-3">🌟</div>

            <h3 className="font-bold text-green-600">
              Learning Through Play
            </h3>

            <p className="text-sm text-gray-500 mt-3">
              Encouraging creativity, curiosity and confidence every day.
            </p>
          </div>

        </div>
      </section>

      {/* Social Media */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[40px] shadow-xl p-10 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-pink-500 mb-4">
            Connect With Doraland Preschool
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Follow us on social media for school updates, admissions,
            events, activities and exciting learning moments.
          </p>

          <div className="flex flex-wrap justify-center gap-5">

            <a
              href="https://www.facebook.com/profile.php?id=61590267196007"
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              📘 Facebook
            </a>

            <a
              href="https://www.instagram.com/doralandpreschool"
              target="_blank"
              rel="noreferrer"
              className="bg-pink-500 text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              📷 Instagram
            </a>

            <a
              href="https://www.youtube.com/@Doralandpreschool"
              target="_blank"
              rel="noreferrer"
              className="bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              ▶️ YouTube
            </a>

          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white rounded-[40px] p-12 text-center shadow-2xl">

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Where Little Dreams Learn To Fly ✨
          </h2>

          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Join Doraland Preschool and give your child a joyful,
            safe and inspiring start to lifelong learning.
          </p>

          <a
            href="https://wa.me/917054511371"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-pink-600 px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            <MessageCircle size={22} />
            Enquire Now
          </a>

        </div>
      </section>

    </div>
  );
}

