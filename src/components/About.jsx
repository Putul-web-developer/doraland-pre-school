import React from "react";

export default function About() {
  return (
    <section className="bg-gradient-to-b from-pink-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-pink-500">
            About Doraland Pre-School
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            A safe, happy and nurturing environment where children learn
            through play, creativity and exploration every day.
          </p>
        </div>

        {/* About School */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-10">
          <h3 className="text-3xl font-bold text-blue-600 mb-4">
            Our Journey
          </h3>

          <p className="text-gray-700 leading-8">
            Doraland Pre-School is dedicated to creating a joyful and
            inspiring learning experience for young children. We focus on
            play-based learning, creativity, confidence building and early
            childhood development that prepares children for a bright future.
          </p>
        </div>

        {/* Opening Year + Address */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-pink-500 mb-4">
              Opening Year
            </h3>

            <p className="text-5xl font-bold text-blue-600">
              2026
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-pink-500 mb-4">
              Our Location
            </h3>

            <p className="text-gray-700 leading-7">
              Near M.C. Saxena College,
              <br />
              Jehta Road,
              Barawan Kalan,
              <br />
              Kakori,
              Lucknow,
              Uttar Pradesh - 226101
            </p>
          </div>

        </div>

        {/* Leadership */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-10">
          <h3 className="text-3xl font-bold text-blue-600 mb-6">
            Our Leadership
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <p className="font-semibold">
                Directors
              </p>

              <ul className="mt-2 text-gray-700 space-y-2">
                <li>Mr. Atul Kumar Singh</li>
                <li>Mr. Shivam Singh Chauhan</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold">
                School Management
              </p>

              <ul className="mt-2 text-gray-700 space-y-2">
                <li>Principal: Mrs. Kalpana Singh</li>
                <li>Mrs. Anjali Singh</li>
                <li>Incharge: Miss Pragya Singh</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-10">
          <h3 className="text-3xl font-bold text-pink-500 mb-6">
            Why Choose Doraland?
          </h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="bg-pink-50 rounded-xl p-4">
              Play-Based Learning
            </div>

            <div className="bg-pink-50 rounded-xl p-4">
              Child-Centred Approach
            </div>

            <div className="bg-pink-50 rounded-xl p-4">
              Safe & Caring Environment
            </div>

            <div className="bg-pink-50 rounded-xl p-4">
              Experienced & Friendly Teachers
            </div>

            <div className="bg-pink-50 rounded-xl p-4 md:col-span-2">
              Strong Foundation For A Bright Future
            </div>

          </div>
        </div>

        {/* Classes */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-3xl font-bold text-blue-600 mb-8 text-center">
            Classes We Offer
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <div className="bg-yellow-100 rounded-2xl p-6 text-center">
              <h4 className="font-bold text-lg">
                Playgroup
              </h4>
              <p className="text-sm mt-2">
                2+ Years
              </p>
            </div>

            <div className="bg-pink-100 rounded-2xl p-6 text-center">
              <h4 className="font-bold text-lg">
                Nursery
              </h4>
            </div>

            <div className="bg-blue-100 rounded-2xl p-6 text-center">
              <h4 className="font-bold text-lg">
                LKG
              </h4>
            </div>

            <div className="bg-yellow-100 rounded-2xl p-6 text-center">
              <h4 className="font-bold text-lg">
                UKG
              </h4>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}