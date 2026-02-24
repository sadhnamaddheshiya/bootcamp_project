import React, { useState, useEffect } from "react";
// import ProgramTabs from "./ProgramTabs";
// import ProgramContent from "./ProgramContent";
import AOS from "aos";
import "aos/dist/aos.css";
import PriseCard from "../Newpages/PriseCard";

function ProgramPage() {
  const [activeTab, setActiveTab] = useState("offline");

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className="xl:py-4 py-8 bg-gray-50 ">
      {/* Program Content */}
      <div data-aos="fade-up" data-aos-delay="300">
        <PriseCard />
        {/* <ProgramContent activeTab={activeTab} /> */}
      </div>
    </div>
  );
}

export default ProgramPage;
