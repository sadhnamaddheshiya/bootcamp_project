import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlay } from "react-icons/fa";

const BootcampSpotlight = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <section className="bg-gradient-to-br from-orange-600 to-[#ae5cc5] py-10 overflow-hidden">
      <div className="w-full px-5 sm:px-6 md:px-8 lg:px-[135px] flex flex-col items-center text-white">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2
            className="text-2xl sm:text-3xl md:text-[44px] font-semibold leading-snug mb-3"
            data-aos="fade-up"
          >
            Buildup Bootcamp In <br className="block md:hidden" /> Spotlight
          </h2>
          <p
            className="text-sm sm:text-base md:text-lg leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            We’ve built a transparent, structured process so you’ll{" "}
            <br className="hidden md:block" />
            grow job-ready developer.
          </p>
        </div>

        {/* Main Layout */}
        <div className="w-full flex flex-col md:grid md:grid-cols-3 gap-5 place-items-center">
          {/* ===== Desktop Left Column ===== */}
          <div className="hidden md:flex flex-col gap-5 w-full items-end">
            <Card
              heading="Khalsa Express"
              desc="Highlighting BuildUp Bootcamp as India’s 1st Pre-Employment Corporate Training Program"
            />
            <Card
              heading="Startup Pulse"
              desc="Recognized BuildUp Bootcamp as a revolutionary step in career readiness training."
            />
          </div>

          {/* ===== MOBILE VIEW: Top 2 Cards ===== */}
          <div className="grid grid-cols-2 gap-5 w-full md:hidden order-1">
            <Card
              heading="Khalsa Express"
              desc="Highlighting BuildUp Bootcamp as India’s 1st Pre-Employment Corporate Training Program"
            />
            <Card
              heading="Startup Pulse"
              desc="Recognized BuildUp Bootcamp as a revolutionary step in career readiness training."
            />
          </div>
          {/* ==== 🎥 Desktop Video (visible only on md and above) ==== */}
          <div
            className="hidden md:block relative w-full md:w-[100%] rounded-2xl overflow-hidden shadow-xl"
            data-aos="zoom-in"
          >
            <img
              src="https://images.pexels.com/photos/3184326/pexels-photo-3184326.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600"
              alt="Bootcamp Spotlight"
              className="w-full h-[450px] lg:h-[500px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="bg-orange-500 rounded-full p-4 md:p-6 shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <FaPlay className="text-white text-3xl" />
              </div>
            </div>
          </div>

          {/* ====  Mobile Video (visible only below md) ==== */}
          <div
            className="block md:hidden relative w-full rounded-2xl overflow-hidden shadow-xl order-2"
            data-aos="zoom-in"
          >
            <img
              src="https://images.pexels.com/photos/3184326/pexels-photo-3184326.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600"
              alt="Bootcamp Spotlight"
              className="w-full h-[220px] sm:h-[280px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="bg-orange-500 rounded-full p-4 shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <FaPlay className="text-white text-xl" />
              </div>
            </div>
          </div>

          {/* ===== Desktop Right Column ===== */}
          <div className="hidden md:flex flex-col gap-5 w-full items-start">
            <Card
              heading="Tech Education Times"
              desc="Cover story on how real-world projects prepare students for the IT industry."
            />
            <Card
              heading="Digital Learning India"
              desc="Featured article on transforming software graduates into corporate-ready professionals."
            />
          </div>

          {/* ===== MOBILE VIEW: Bottom 2 Cards ===== */}
          <div className="grid grid-cols-2 gap-5 w-full md:hidden order-3">
            <Card
              heading="Tech Education Times"
              desc="Cover story on how real-world projects prepare students for the IT industry."
            />
            <Card
              heading="Digital Learning India"
              desc="Featured article on transforming software graduates into corporate-ready professionals."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

//  Card Component
const Card = ({ heading, desc }) => (
  <div
    className="bg-white text-gray-900 rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 w-full text-center
               min-h-[150px] sm:min-h-[180px] md:min-h-[220px] lg:min-h-[240px]"
    data-aos="fade-up"
  >
    <h3 className="bg-orange-500 text-white text-[12px] sm:text-sm md:text-base lg:text-lg font-bold px-3 sm:px-4 md:px-5 py-2 rounded inline-block mb-3">
      {heading}
    </h3>
    <p className="text-[10px] sm:text-xs md:text-sm lg:text-base leading-relaxed text-gray-700">
      {desc}
    </p>
  </div>
);

export default BootcampSpotlight;
