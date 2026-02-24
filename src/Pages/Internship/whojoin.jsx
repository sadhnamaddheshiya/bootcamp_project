import React from "react";
import { User, Briefcase, GraduationCap, Laptop, Rocket } from "lucide-react";

const WhoShouldJoin = () => {
  const categories = [
    { title: "Freshers", desc: "Start your career from scratch with high-paying skills.", icon: <User size={26} /> },
    { title: "Working Professionals", desc: "Upskill to switch your career or get a salary hike.", icon: <Briefcase size={26} /> },
    { title: "Undergrads", desc: "Build a strong foundation while still in college.", icon: <GraduationCap size={26} /> },
    { title: "Career Transitioners", desc: "Switch from non-tech to a rewarding tech career.", icon: <Rocket size={26} /> },
    { title: "Entrepreneurs", desc: "Learn to grow your brand and lead digitally.", icon: <Laptop size={26} /> },
  ];

  return (
    <section className="w-full bg-white px-6 lg:px-20 py-24">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold">
            Who Should Join Our <span className="text-[#E5582E]">Internship?</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            This program is designed for learners at different stages of their career journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#E5582E]/10 text-[#E5582E] mb-4 group-hover:scale-110 transition">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-20 bg-gray-50 border border-gray-100 rounded-3xl p-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                The world is going digital, and there’s massive demand for professionals skilled in SEO, social media, and performance marketing.
              </p>
              <p>
                This internship gives you the freedom to <span className="text-[#E5582E] font-semibold">work remotely</span>, explore freelance opportunities, and build a strong career.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <button className="bg-[#E5582E] text-white px-10 py-4 rounded-full font-semibold hover:bg-black transition">
                Apply Now →
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhoShouldJoin;
