
import React from "react";
import { useNavigate } from "react-router-dom";
import Hp from "./Hp";
import Crd from "./Crd";
import PriseCard from "./PriseCard";
import Achieve from "./Achieve";
import Ftr from "./Ftr";

const Tp = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/registration");
  };

  return (
    <>
      {/* === Hero / Intro Section === */}
      <section className="bg-gray-50 px-4 md:px-6 lg:px-8 xl:px-[135px]">
        <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-10 xl:py-16 text-center flex flex-col items-center justify-center">
          <h1
            className=" text-gray-900 font-medium text-3xl md:text-5xl md:leading-[65px] lg:leading-[65px] lg:text-[54px] xl:text-[54px] xl:leading-[65px] mb-4 xl:mb-6"
          >
            Pre-Employment Corporate Training For Aspiring Software Developers

          </h1>

          <p className=" text-base sm:text-base :text-lg xl:text-2xl font-medium text-gray-800 max-w-3xl mx-auto">
            Work Like A Developer, Not A Student.
          </p>

          <div className="mt-4 xl:mt-6 xl:w-[930px] text-gray-600 mx-auto space-y-3  text-sm xl:text-[18px] xl:leading-[22px] text-center">
            <p>
              Are you ready to bridge the gap between classroom learning and corporate reality?
              At BuildUp Bootcamp, we don’t teach through lectures — we prepare you to work like
              a real software developer from Day One.
            </p>
            <p>
              This is India’s 1st Pre-Employment Corporate Training Program designed exclusively
              for aspiring developers who want to gain real-world experience, build confidence,
              and become corporate-ready before their first job.
            </p>
          </div>

          <button
            onClick={handleRegister}
            className="mt-10 bg-orange-600 hover:bg-orange-600 cursor-pointer text-white font-medium py-3 px-6 rounded-md shadow-lg transition duration-300 ease-in-out text-base xl:text-[16.79px] xl:leading-[28.2px]"
          >
            Register Now
          </button>
        </div>
      </section>

      {/* === Other Sections (All Centered) === */}
      <div>
        <Hp />
        <Crd />
        <PriseCard />
        <Achieve />
        <Ftr />
      </div>
    </>
  );
};

export default Tp;
