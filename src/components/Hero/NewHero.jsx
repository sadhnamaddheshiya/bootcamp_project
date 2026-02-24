import React, { useEffect } from "react";
import { ChevronDoubleDownIcon } from "@heroicons/react/24/outline";
import AOS from "aos";
import "aos/dist/aos.css";

const NewHero = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <section className="w-full flex justify-center items-center mt-[108px] md:mt-[110px] px-5 sm:px-8 md:px-12 lg:px-[135px]">
      {/* ================= INNER CONTAINER ================= */}
      <div
        className="
          relative w-full 
          h-[320px] sm:h-[400px] md:h-[480px] 
          rounded-[25px] overflow-hidden 
          bg-gradient-to-br from-[#782B8D] via-[#782B8D] to-[#E5582E]
          flex flex-col justify-center
          py-10 sm:py-14 md:py-20 
          px-5 sm:px-8 md:px-10 lg:px-[40px]
          transition-all duration-500
        "
      >

{/* ================= GRID OVERLAY ================= */}
{/* ================= GRID OVERLAY ================= */}
<div className="absolute inset-0 z-10 pointer-events-none">
  {/* Mobile view (small squares) */}
  <div
    className="grid md:hidden w-full h-full"
    style={{
      backgroundSize: "40px 40px", // square size for mobile
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.15) 0.5px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 0.5px, transparent 1px)",
    }}
    />

  {/* Desktop view (larger squares) */}
  <div
    className="hidden md:block w-full h-full"
    style={{
      backgroundSize: "55px 55px", // 👈 increase/decrease for bigger/smaller squares
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.1) 0.5px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 0.5px, transparent 1px)",
    }}
  />
</div>





        {/* ================= CONTENT ================= */}
        <div className="relative z-20 text-white md:px-6 md:text-left space-y-1 sm:space-y-6 md:space-y-6">
          {/* Heading */}
          <h1
            data-aos="fade-up"
            className="
              font-poppins font-bold
              text-[25px] leading-[34px]
              sm:text-[40px] sm:leading-[48px]
              md:text-[60px] md:leading-[65px]
              text-white
              tracking-normal
            "
          >
            <span className="text-orange-500 font-bold">India’s 1st</span>{" "}
            <span className="text-white">
              
           <br className="block md:hidden" />
            Pre-Employment &nbsp;
            <br className="block md:block" />
            Corporate Training
              <br className="hidden md:block" /> Program
            </span>
          </h1>

          {/* Paragraph */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="
              font-poppins font-normal
              text-[11px] leading-[17px]
              sm:text-[14px] sm:leading-[21px]
              md:text-[18px] md:leading-[27px]
              text-gray-200 
              max-w-[700px]
              mx-auto md:mx-0
            "
            >
            <span className="font-semibold">
              Be Corporate-Ready Before Day One —
            </span>{" "}
            bridging the gap between classroom learning and real corporate
            expectations.
          </p>

          {/* Button */}
          <div data-aos="fade-up" data-aos-delay="400">
            <button
              onClick={() => {
                const section = document.getElementById("learnershowcase");
                if (section) {
                  const yOffset = -80;
                  const y =
                    section.getBoundingClientRect().top +
                    window.pageYOffset +
                    yOffset;
                  window.scrollTo({ top: y, behavior: "smooth" });
                }
              }}
              className="
                mt-4 md:mt-8 
                bg-orange-500 hover:bg-orange-700 
                px-4 sm:px-8 md:px-10 
                py-3 md:py-4 
                rounded-md 
                transition 
                text-sm sm:text-base md:text-lg 
                font-semibold 
                text-white 
                flex gap-2
                md:mx-0
              "
            >
              Explore More{" "}
              <ChevronDoubleDownIcon className="h-5 w-5 inline" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
