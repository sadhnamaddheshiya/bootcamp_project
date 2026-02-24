
import React from "react";
import { Lightbulb, PenTool, MessageSquare, Trophy } from "lucide-react";

const Roadmap = () => {
  const steps = [
    {
      title: "Learn",
      tag: "Live Classes • Self-Paced",
      desc: "Learn directly from industry experts and build strong fundamentals with practical sessions.",
      icon: <Lightbulb className="w-6 h-6 text-[#E5582E]" />,
    },
    {
      title: "Practice",
      tag: "21+ Real Projects",
      desc: "Work on real-world assignments, quizzes, and practical exercises to sharpen your skills.",
      icon: <PenTool className="w-6 h-6 text-[#E5582E]" />,
    },
    {
      title: "Ask",
      tag: "1:1 Mentor Support",
      desc: "Clear doubts instantly with mentor guidance and personal support sessions.",
      icon: <MessageSquare className="w-6 h-6 text-[#E5582E]" />,
    },
    {
      title: "Build",
      tag: "Job-Ready Portfolio",
      desc: "Create a professional portfolio and resume that stands out to top companies.",
      icon: <Trophy className="w-6 h-6 text-[#E5582E]" />,
    },
  ];

  return (
    <section className="w-full bg-white px-6 lg:px-20 py-24">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-[#E5582E] uppercase tracking-wider">
            Success Roadmap
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            How the Program Works
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            A step-by-step journey designed to make you industry-ready.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-gray-200 hidden md:block"></div>

          <div className="space-y-16">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-6 items-start group">

                {/* Icon Circle */}
                <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#E5582E]/10 border border-[#E5582E] shrink-0">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="flex-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 group-hover:shadow-lg transition">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <span className="text-xs px-3 py-1 bg-[#E5582E]/10 text-[#E5582E] rounded-full font-semibold">
                      {step.tag}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <button className="bg-[#E5582E] text-white hover:bg-black transition px-10 py-4 rounded-full font-semibold">
            Apply Now →
          </button>
        </div>

      </div>
    </section>
  );
};

export default Roadmap;
