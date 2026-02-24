import React from "react";

import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";

const WhyUs = () => {
  const navigate = useNavigate();

  // Dusre page ke liye navigate
  const handleNavigate = () => {
    navigate("/registration"); // registration page ka route
  };

  const points = [
    {
      id: 1,
      title: "Expert Mentorship",
      desc: "Learn directly from industry professionals with years of experience.",
      extra: "One-on-one guidance to solve your doubts.",
      icon: "🎓",
    },
    {
      id: 2,
      title: "Hands-on Projects",
      desc: "Get practical exposure by working on real-world projects.",
      extra: "Build a strong portfolio with industry-level tasks.",
      icon: "💻",
    },
    {
      id: 3,
      title: "Flexible Learning",
      desc: "Access courses anytime on any device with a seamless experience.",
      extra: "Learn at your own pace without deadlines.",
      icon: "📱",
    },
    {
      id: 4,
      title: "Career Support",
      desc: "Dedicated placement support for your career journey.",
      extra: "Mock interviews & resume building included.",
      icon: "🚀",
    },
  ];

  return (
    <section className="relative w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            Why Choose <span className="text-orange-500">Us</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            We are committed to providing you with the best learning experience,
            combining quality mentorship, real-world exposure, and career
            guidance — all in one place.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((item, index) => (
            <div
              key={item.id}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-2xl transform hover:scale-105 transition duration-300 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="text-5xl sm:text-6xl mb-4">{item.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base mb-2">
                {item.desc}
              </p>
              <p className="text-gray-600 text-xs sm:text-sm italic">
                {item.extra}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section with CountUp */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 text-center">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              <CountUp start={0} end={1000} duration={3} />+
            </h3>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Students Trained
            </p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              <CountUp start={0} end={50} duration={3} />+
            </h3>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Industry Experts
            </p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              <CountUp start={0} end={100} duration={3} />%
            </h3>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Placement Success
            </p>
          </div>
        </div>

        {/* Trusted Companies */}
        <div className="mt-20">
          <h3 className="text-center text-xl sm:text-2xl font-bold text-gray-800 mb-10">
            Trusted by Leading Companies
          </h3>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            <img
              src="https://dummyimage.com/120x40/ddd/000&text=Google"
              alt="Google"
              className="h-8 sm:h-10"
            />
            <img
              src="https://dummyimage.com/120x40/ddd/000&text=Microsoft"
              alt="Microsoft"
              className="h-8 sm:h-10"
            />
            <img
              src="https://dummyimage.com/120x40/ddd/000&text=Amazon"
              alt="Amazon"
              className="h-8 sm:h-10"
            />
            <img
              src="https://dummyimage.com/120x40/ddd/000&text=Infosys"
              alt="Infosys"
              className="h-8 sm:h-10"
            />
          </div>
        </div>

        {/* CTA Banner */}
        <div className="h-72 mt-10 bg-orange-100 text-black rounded-2xl p-6 sm:p-14 text-center shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="mb-6 text-base sm:text-lg">
            Join thousands of learners who have already transformed their
            careers with us.
          </p>

          {/* Enroll Now Button */}
          <button
            type="button"
            className="px-6 sm:px-10 py-3 sm:py-4 bg-orange-500 text-black font-semibold text-base sm:text-lg rounded-full hover:bg-orange-700 transition"
            onClick={handleNavigate}
          >
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
