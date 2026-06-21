import React from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.jpeg";
import h1 from "../assets/h1.jpeg";
import h2 from "../assets/h2.jpeg";
import h3 from "../assets/h3.jpeg";


export default function Home() {
  return (
    <div className="bg-pink-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-pink-100 via-blue-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight text-blue-900">
              A Perfect Start
              <br />
              for a{" "}
              <span className="text-pink-600">
                Bright Future
              </span>
            </h2>

            <div className="mt-6 inline-block bg-pink-500 text-white px-6 py-3 rounded-full font-semibold">
              Where Little Dreams Learn to Fly
            </div>

            <p className="mt-6 text-gray-700 text-lg">
              A safe, happy and nurturing environment where
              children learn through play, creativity and
              exploration every day.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact">
                <button className="bg-pink-600 text-white px-8 py-3 rounded-full font-semibold">
                  Enquire Now
                </button>
              </Link>
          

              <Link to="/admissions">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold">
                  Admissions Open
                </button>
              </Link>
            </div>
          </div>

          <div>
            <img
              src={hero}
              alt="Kids Learning"
              className="rounded-3xl shadow-xl w-full"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Learn with Fun",
            "Grow with Care",
            "Explore Curiosity",
            "Dream with Confidence",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow text-center"
            >
              <div className="text-5xl mb-3">⭐</div>
              <h3 className="font-bold">{item}</h3>
            </div>
          ))}
        </div>
      </section>

     
      <section className="max-w-7xl mx-auto px-6 py-6">
        <h2 className="text-center text-4xl font-bold text-pink-600 mb-10">
          Why Parents Trust Doraland
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-bold">Creative Learning</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">🛡️</div>
            <h3 className="font-bold">Safe Environment</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">👩‍🏫</div>
            <h3 className="font-bold">Friendly Teachers</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">🎵</div>
            <h3 className="font-bold">Music & Activities</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="font-bold">Modern Learning</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <div className="text-4xl mb-3">❤️</div>
            <h3 className="font-bold">Child-Centered Care</h3>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE */}
     <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-pink-500 mb-4">
      Why Choose Doraland?
    </h2>

    <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
      We create a safe, happy, and inspiring environment where every
      child can learn, explore, and grow with confidence.
    </p>

    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

      {[
        {
          icon: "🎨",
          title: "Creative Learning",
        },
        {
          icon: "👩‍🏫",
          title: "Friendly Teachers",
        },
        {
          icon: "🛡️",
          title: "Safe Campus",
        },
        {
          icon: "🎵",
          title: "Fun Activities",
        },
        {
          icon: "❤️",
          title: "Child Care",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-gradient-to-b from-pink-50 to-white rounded-3xl p-8 text-center shadow-lg hover:-translate-y-2 transition"
        >
          <div className="text-5xl mb-4">
            {item.icon}
          </div>

          <h3 className="font-bold text-gray-800">
            {item.title}
          </h3>
        </div>
      ))}
    </div>

  </div>
</section>
       {/* Programs */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-pink-600 mb-12">
            Our Programs
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Playgroup", age: "2+ Years" },
              { name: "Nursery", age: "3+ Years" },
              { name: "Junior KG", age: "4+ Years" },
              { name: "Senior KG", age: "5+ Years" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-pink-50 to-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.name}
                </h3>

                <p className="mt-3 text-pink-600 font-semibold">
                  {item.age}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center text-pink-600 mb-12">
          Some Happy Learning Moments
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <img
            src={h1}
            className="rounded-2xl h-72 w-full object-cover"
            alt=""
          />

          <img
            src={h2}
            className="rounded-2xl h-72 w-full object-cover"
            alt=""
          />

          <img
            src={h3}
            className="rounded-2xl h-72 w-full object-cover"
            alt=""
          />
        </div>
      </section>


    </div>
  );
}