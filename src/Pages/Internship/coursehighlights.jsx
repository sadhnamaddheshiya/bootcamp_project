
import React, { useState, useEffect, useRef } from "react";
import { Rocket, Zap, Users, GraduationCap, CheckCircle2 } from "lucide-react";

const CourseHighlights = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const highlights = [
    {
      title: "Cohort-Based Learning",
      icon: <Users size={20} />,
      desc: "Collaborate with your cohort on real-world projects and grow together.",
      points: ["Live peer collaboration", "Group accountability", "Project-based learning"],
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Micro Learning Capsules",
      icon: <Zap size={20} />,
      desc: "Learn through short, focused lessons designed for busy learners.",
      points: ["Bite-sized videos", "Practical examples", "Quick revisions"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Peer-to-Peer Growth",
      icon: <GraduationCap size={20} />,
      desc: "Exchange ideas, solve problems, and build confidence together.",
      points: ["Weekly discussions", "Collaborative reviews", "Feedback sessions"],
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Career Launch Prep",
      icon: <Rocket size={20} />,
      desc: "Get ready for jobs with portfolio polishing and mock interviews.",
      points: ["Portfolio review", "Mock interviews", "Resume optimization"],
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    },
  ];

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(() => {
        setActiveTab((p) => (p === highlights.length - 1 ? 0 : p + 1));
      }, 5000);
    }
    return () => clearInterval(timerRef.current);
  }, [highlights.length, paused]);

  return (
    <section className="w-full bg-white px-6 lg:px-20 py-24 text-black">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold">
            Course <span className="text-[#E5582E]">Highlights</span>
          </h2>
          <p className="text-gray-500 mt-4">
            Explore how our internship program helps you grow step-by-step.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-12 gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {/* Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {highlights.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-5 rounded-xl border transition ${
                  activeTab === idx
                    ? "bg-[#E5582E]/10 border-[#E5582E]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-[#E5582E]">{item.icon}</div>
                  <span className="font-semibold">{item.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:col-span-8">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 transition">

              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-bold">{highlights[activeTab].title}</h3>
                <p className="text-gray-600">{highlights[activeTab].desc}</p>

                <ul className="space-y-2">
                  {highlights[activeTab].points.map((pt, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle2 size={18} className="text-[#E5582E]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex-1">
                <img
                  src={highlights[activeTab].image}
                  alt={highlights[activeTab].title}
                  className="rounded-xl w-full h-64 md:h-full object-cover"
                />
              </div>

            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="bg-[#E5582E] text-white hover:bg-black transition px-10 py-4 rounded-full font-semibold">
            Apply Now →
          </button>
        </div>
      </div>
    </section>
  );
};

export default CourseHighlights;
