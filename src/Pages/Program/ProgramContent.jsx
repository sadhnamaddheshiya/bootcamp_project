import React, { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const data = {
  online: {
    title: "Pre-Employment Corporate Training Program (Online)",
    description: "Work like a remote developer in a real corporate setup.",
    points: [
      "Real client projects executed remotely in teams",
      "Daily standups & reporting through Slack, Jira, GitHub",
      "Team collaboration on live projects (pair programming, code reviews)",
      "Scheduled mentor sessions at project milestones",
      "Mock HR & Technical interviews (online simulation)",
      "Resume, LinkedIn & GitHub polishing",
      "Digital portfolio showcasing completed projects",
    ],
    fee: "₹ 39,999 + GST",
  },

  hybrid: {
    title: "Pre-Employment Corporate Training Program (Hybrid)",
    description:
      "Best of both worlds – flexibility of online + exposure of offline corporate setup.",
    points: [
      "Real client projects delivered in mixed mode (remote + in-office sprints)",
      "Online standups & offline teamwork with project managers & team leads",
      "Mentor sessions both online & in-person",
      "HR workshops, group discussions & presentation practice offline",
      "Mock HR + Technical interviews in hybrid format",
      "Networking with industry professionals in offline sessions",
    ],
    fee: "₹ 49,999 + GST",
  },
  offline: {
    title: "Pre-Employment Corporate Training Program (Offline)",
    description:
      "Full corporate immersion – experience the office culture before Day One.",
    points: [
      "Real client projects executed entirely onsite",
      "Work in a corporate-style office hierarchy (PM, TL, HR)",
      "Daily reporting, Agile meetings & client-style presentations",
      "In-person mentor reviews & feedback sessions",
      "Corporate HR workshops, debates & stress interviews",
      "Weekly coding contests in office setup",
      "Final project showcase in boardroom setup before industry experts",
    ],
    fee: "₹ 79,999 + GST",
  },
};

const enrollNow = () => {
  window.location = "/registration";
};

function ProgramContent({ activeTab }) {
  const { title, points, fee, description, discount } = data[activeTab];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1000"
      className="max-w-3xl mx-auto bg-white shadow-sm rounded-2xl p-6 md:p-10"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-900 mb-4 text-lg">{description}</p>

      <ul className="space-y-2 mb-6">
        {points.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-gray-700">
            <CheckCircle2 size={18} className="text-green-700 mt-1" />
            {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5">
        <div>
          <p className="text-orange-800 font-semibold text-lg">Program Fee: {fee}</p>
          <p className="font-semibold text-lg">
            <span className="">{discount}</span>
          </p>
        </div>
        <button
          onClick={enrollNow}
          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md font-medium w-full sm:w-auto"
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
}

export default ProgramContent;
