import React from "react";
import { useNavigate } from "react-router-dom";
import WhoShouldJoin from "./whojoin";
import CourseHighlights from "./coursehighlights";
import Roadmap from "./roadmap";

const HeroSection = () => {
  const navigate = useNavigate();

  const mentors = [
    "https://i.pravatar.cc/150?u=1",
    "https://i.pravatar.cc/150?u=2",
    "https://i.pravatar.cc/150?u=3",
    "https://i.pravatar.cc/150?u=4",
    "https://i.pravatar.cc/150?u=5",
  ];

  return (
    <>
      <section className="w-full bg-white text-black px-6 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto text-center space-y-10">

          <div className="inline-block px-5 py-2 rounded-full bg-gray-100 border border-gray-200 text-sm tracking-wide">
            🚀 Software Company Internship Program
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Become Job-Ready with  
            <span className="text-[#E5582E]"> Real Industry Mentorship</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Work on live projects, build a strong portfolio, and learn directly from industry professionals.
          </p>

          {/* 🔥 BUTTON CONNECTED */}
          <div className="flex justify-center gap-5 flex-wrap">
            <button
              onClick={() => navigate("/internship-register")}
              className="bg-[#E5582E] text-white hover:bg-black transition px-8 py-4 rounded-full font-semibold shadow-md"
            >
              Apply for Internship
            </button>

            <button className="border border-gray-300 hover:bg-black hover:text-white transition px-8 py-4 rounded-full font-semibold">
              View Curriculum
            </button>
          </div>

          <div className="pt-12">
            <p className="text-sm text-gray-500 mb-4">Mentored by professionals from</p>
            <div className="flex justify-center gap-4 flex-wrap">
              {mentors.map((img, i) => (
                <img key={i} src={img} alt="mentor" className="w-14 h-14 rounded-full border border-gray-200 object-cover grayscale hover:grayscale-0 transition" />
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-12 pt-10 text-center flex-wrap">
            <div><p className="text-3xl font-bold">⭐ 4.9</p><span className="text-gray-500 text-sm">Student Rating</span></div>
            <div><p className="text-3xl font-bold">20K+</p><span className="text-gray-500 text-sm">Learners</span></div>
            <div><p className="text-3xl font-bold">50+</p><span className="text-gray-500 text-sm">Projects</span></div>
          </div>

        </div>
      </section>

      <WhoShouldJoin />
      <CourseHighlights />
      <Roadmap />
    </>
  );
};

export default HeroSection;
