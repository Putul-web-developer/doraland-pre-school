
import React from "react";
import {
  CalendarDays,
  MapPin,
  Users,
  Heart,
  BookOpen,
  Star,
} from "lucide-react";

export default function About() {
  return (
    <div className="bg-gradient-to-b from-pink-50 via-white to-blue-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="bg-pink-500 text-white px-6 py-2 rounded-full font-semibold">
            About Doraland Preschool
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-500 mt-6 mb-4">
            Where Little Dreams Learn To Fly ✨
          </h1>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg">
            Doraland Preschool is a joyful learning space where children are
            encouraged to explore, discover, create, and grow through
            meaningful early childhood experiences.
          </p>
        </div>
      </section>

      {/* Information Cards */}
       <section className="pb-16 px-4">
  <div className="max-w-7xl mx-auto">

    {/* Leadership Card */}
    <div className="bg-white rounded-[35px] shadow-xl p-10 mb-8">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users size={50} className="text-blue-500" />
        </div>

        <h2 className="text-3xl font-bold text-blue-600">
          Our Leadership Team
        </h2>

        <p className="text-gray-600 mt-2">
          Dedicated educators and leaders committed to building a nurturing
          learning environment for every child.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-3xl p-6 text-center">
          <h3 className="font-bold text-blue-600 text-xl mb-3">
            Directors
          </h3>

          <p className="text-gray-700">
            Mr. Atul Kumar Singh
          </p>

          <p className="text-gray-700">
            Mr. Shivam Singh Chouhan
          </p>
        </div>

        <div className="bg-pink-50 rounded-3xl p-6 text-center">
          <h3 className="font-bold text-pink-600 text-xl mb-3">
            Principals
          </h3>

          <p className="text-gray-700">
            Mrs. Kalpana Singh
          </p>

          <p className="text-gray-700">
            Mrs. Anjali Singh
          </p>
        </div>

        <div className="bg-yellow-50 rounded-3xl p-6 text-center">
          <h3 className="font-bold text-yellow-600 text-xl mb-3">
            Incharge
          </h3>

          <p className="text-gray-700">
            Miss Pragya Singh
          </p>
        </div>
      </div>
    </div>

    {/* Opening Year + Location */}
    <div className="grid md:grid-cols-2 gap-8">

      <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CalendarDays size={40} className="text-yellow-600" />
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-3">
          School Opening Year
        </h3>

        <p className="text-5xl font-extrabold text-pink-500">
          2026
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <MapPin size={40} className="text-pink-500" />
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-3">
          Our Location
        </h3>

        <p className="text-gray-600 leading-relaxed">
          Near M.C. Saxena College,
          <br />
          Jehta Road, Barawan Kalan,
          <br />
          Kakori, Lucknow,
          <br />
          Uttar Pradesh - 226101
        </p>
      </div>

    </div>

  </div>
</section>

      {/* About Section */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[40px] shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Welcome To Doraland Preschool
          </h2>

          <p className="text-gray-600 text-lg text-center max-w-4xl mx-auto leading-relaxed">
            We believe that every child is unique and deserves a nurturing
            environment where learning feels exciting and enjoyable. Our
            preschool focuses on developing creativity, confidence,
            communication skills, and a lifelong love for learning through
            engaging experiences and caring guidance.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-pink-500 mb-10">
            What Makes Us Special
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-pink-50 rounded-3xl p-8 text-center">
              <Heart size={50} className="mx-auto text-pink-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">
                Caring Environment
              </h3>
              <p className="text-gray-600">
                A warm, safe, and child-friendly atmosphere where every child
                feels valued and supported.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-8 text-center">
              <BookOpen size={50} className="mx-auto text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">
                Quality Learning
              </h3>
              <p className="text-gray-600">
                Age-appropriate activities designed to encourage curiosity,
                creativity, and academic readiness.
              </p>
            </div>

            <div className="bg-yellow-50 rounded-3xl p-8 text-center">
              <Star size={50} className="mx-auto text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">
                Bright Future
              </h3>
              <p className="text-gray-600">
                Building confidence, social skills, and strong foundations for
                future success.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="pb-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-pink-500 to-blue-500 text-white rounded-[40px] p-10 text-center shadow-xl">
          <h2 className="text-4xl font-bold mb-4">
            Every Child Deserves A Great Beginning 🌈
          </h2>

          <p className="text-lg max-w-3xl mx-auto">
            At Doraland Preschool, we inspire young learners to explore,
            imagine, and grow in a joyful environment filled with care,
            creativity, and endless possibilities.
          </p>
        </div>
      </section>

    </div>
  );
}

