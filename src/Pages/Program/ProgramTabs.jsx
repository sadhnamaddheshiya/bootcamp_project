import React, { useEffect } from "react";
import { Monitor, Users, Building2 } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

function ProgramTabs({ activeTab, setActiveTab }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const tabs = [
    { id: "online", label: "Online", icon: <Monitor size={18} /> },
    { id: "hybrid", label: "Hybrid", icon: <Users size={18} /> },
    { id: "offline", label: "Offline", icon: <Building2 size={18} /> },
  ];

  return (
    <div
      className="flex justify-center gap-2 mb-8"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          data-aos="fade-up"
          data-aos-delay={100 + index * 100} // staggered animation
          className={`flex items-center gap-2 px-2 py-2 rounded-md text-sm md:text-base border transition ${
            activeTab === tab.id
              ? "bg-orange-600 text-white border-orange-600"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
          }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default ProgramTabs;
