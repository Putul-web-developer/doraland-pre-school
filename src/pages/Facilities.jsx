import React from "react";
import {
  Monitor,
  Camera,
  Trees,
  ToyBrick,
  Music,
  HeartPulse,
  Users,
  MessageSquare,
  BookOpen,
  Droplets,
} from "lucide-react";

export default function Facilities() {
  const facilities = [
    {
      title: "Smart Learning Classes",
      icon: <Monitor size={40} className="text-blue-500" />,
      bg: "bg-blue-100",
    },
    {
      title: "CCTV Surveillance",
      icon: <Camera size={40} className="text-purple-500" />,
      bg: "bg-purple-100",
    },
    {
      title: "Indoor & Outdoor Play Area",
      icon: <Trees size={40} className="text-green-500" />,
      bg: "bg-green-100",
    },
    {
      title: "Non-Toxic Toys",
      icon: <ToyBrick size={40} className="text-pink-500" />,
      bg: "bg-pink-100",
    },
    {
      title: "Dance & Music Activities",
      icon: <Music size={40} className="text-yellow-500" />,
      bg: "bg-yellow-100",
    },
    {
      title: "First Aid & Child Safety Support",
      icon: <HeartPulse size={40} className="text-red-500" />,
      bg: "bg-red-100",
    },
    {
      title: "Friendly & Caring Teachers",
      icon: <Users size={40} className="text-teal-500" />,
      bg: "bg-teal-100",
    },
    {
      title: "Parent-Teacher Meetings (PTM)",
      icon: <MessageSquare size={40} className="text-indigo-500" />,
      bg: "bg-indigo-100",
    },
    {
      title: "Modern Learning Curriculum",
      icon: <BookOpen size={40} className="text-orange-500" />,
      bg: "bg-orange-100",
    },
    {
      title: "Clean Drinking Water",
      icon: <Droplets size={40} className="text-cyan-500" />,
      bg: "bg-cyan-100",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-pink-50 to-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-pink-500">
            Our Facilities
          </h1>
            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
    We provide a safe, joyful, and stimulating environment where children
    can learn, play, explore, and grow with confidence every day.
  </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-5 text-center hover:-translate-y-2 transition duration-300"
            >
              <div
                className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${facility.bg}`}
              >
                {facility.icon}
              </div>

              <h3 className="mt-4 text-sm md:text-base font-bold text-gray-800">
                {facility.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
      {/* Why Parents Choose Us */}
<div className="mt-16 bg-white rounded-[35px] shadow-xl p-8 md:p-12">
  <div className="text-center mb-10">
    <h2 className="text-3xl font-bold text-blue-600 mb-3">
      A Place Where Little Dreams Learn To Fly ✨
    </h2>

    <p className="text-gray-600 max-w-3xl mx-auto">
      Every facility at Doraland Preschool is thoughtfully designed to
      support children's learning, creativity, safety, and overall
      development in a caring and nurturing environment.
    </p>
  </div>

  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-pink-50 rounded-3xl p-6 text-center">
      <div className="text-5xl mb-4">🌈</div>
      <h3 className="font-bold text-pink-500 text-xl mb-2">
        Safe Environment
      </h3>
      <p className="text-gray-600">
        A secure and child-friendly campus where every child feels protected
        and comfortable.
      </p>
    </div>

    <div className="bg-yellow-50 rounded-3xl p-6 text-center">
      <div className="text-5xl mb-4">🎨</div>
      <h3 className="font-bold text-yellow-600 text-xl mb-2">
        Creative Learning
      </h3>
      <p className="text-gray-600">
        Engaging activities that inspire imagination, curiosity, and a love
        for learning.
      </p>
    </div>

    <div className="bg-blue-50 rounded-3xl p-6 text-center">
      <div className="text-5xl mb-4">💖</div>
      <h3 className="font-bold text-blue-600 text-xl mb-2">
        Caring Support
      </h3>
      <p className="text-gray-600">
        Friendly teachers and staff who nurture every child's growth with
        patience and care.
      </p>
    </div>
  </div>
</div>
    </section>
    
  );
}