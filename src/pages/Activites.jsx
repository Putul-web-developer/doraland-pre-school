
import React from "react";

export default function Activities() {
  const activities = [
    {
      title: "Dance Activities",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/013/799/129/small/kids-dancing-of-hip-hop-and-a-boy-holds-a-vintage-tape-recorder-vector.jpg",
      description:
        "Fun dance sessions help children build confidence, coordination, balance, and self-expression while enjoying movement and music.",
    },
    {
      title: "Mother's Day Celebration",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/038/055/707/small/happy-mother-day-illustration-of-affection-for-baby-and-kids-from-mothers-with-flower-and-gift-concept-in-flat-cartoon-background-design-vector.jpg",
      description:
        "A heartwarming celebration where children create handmade surprises and express their love and appreciation for their mothers.",
    },
    {
      title: "Earth Day Celebration",
      image:
        "https://www.shutterstock.com/image-vector/two-children-work-together-plant-260nw-2733260653.jpg",
      description:
        "Children learn about nature, environmental care, and simple eco-friendly habits through engaging activities and discussions.",
    },
    {
      title: "Art & Craft",
      image:
        "https://img.freepik.com/premium-vector/vector-illustration-happy-kids-drawing-with-crayonshappy-little-kids-drawing-painting-together-l_723224-4315.jpg",
      description:
        "Creative art and craft activities encourage imagination, improve fine motor skills, and allow children to express themselves freely.",
    },
    {
      title: "Music & Rhymes",
      image:
        "https://www.shutterstock.com/image-vector/kid-band-on-stage-talented-260nw-2450266757.jpg",
      description:
        "Music and rhymes make learning enjoyable while improving listening skills, memory, language development, and rhythm.",
    },
    {
      title: "Festival Celebrations",
      image:
        "https://hindiwishes.com/wp-content/uploads/2024/10/IMG_20241007_131251-1024x1024.jpg",
      description:
        "Festivals bring joy and cultural awareness as children participate in themed activities, performances, and celebrations.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-pink-50 via-white to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block bg-pink-100 text-pink-600 px-5 py-2 rounded-full font-semibold mb-4">
            Learning Through Fun
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-pink-500 mb-4">
            Fun Activities
          </h1>

          <div className="w-32 h-1 bg-yellow-400 mx-auto rounded-full mb-6"></div>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
            At Doraland Preschool, every day is filled with creativity,
            excitement, and joyful learning experiences. Our carefully planned
            activities help children develop confidence, imagination, social
            skills, and a lifelong love for learning.
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-pink-500 text-center mb-3">
                    {activity.title}
                  </h3>

                  <p className="text-gray-600 text-center leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[40px] shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">
            Why Our Activities Matter
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-pink-50 p-6 rounded-3xl">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-pink-500 mb-3">
                Creative Learning
              </h3>
              <p className="text-gray-600">
                Encouraging imagination and creative thinking through art,
                music, storytelling, and hands-on experiences.
              </p>
            </div>

            <div className="text-center bg-yellow-50 p-6 rounded-3xl">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-xl font-bold text-yellow-600 mb-3">
                Confidence Building
              </h3>
              <p className="text-gray-600">
                Helping children develop self-confidence, communication skills,
                teamwork, and positive social interactions.
              </p>
            </div>

            <div className="text-center bg-blue-50 p-6 rounded-3xl">
              <div className="text-5xl mb-4">😊</div>
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                Happy Memories
              </h3>
              <p className="text-gray-600">
                Creating joyful experiences that make learning exciting and
                leave children with wonderful preschool memories.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

