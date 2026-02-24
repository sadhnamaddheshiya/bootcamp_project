import React, { useEffect } from "react";
import Slider from "react-slick";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// ===== CAROUSEL DATA =====
const programData = [
  {
    id: 1,
    title:
      "Pre-Employment Corporate Training Program for Aspiring Software Developers",
    mode: "Online / Hybrid / Offline",
    points: [
      "No lectures. No theory.",
      "Just real corporate experience.",
      "Before your first job!",
      "Real client projects executed.",
      "Mentor sessions both online.",
    ],
    img: "images/program_image.png",
  },
];

const ProgramDetails = () => {
  const navigate = useNavigate();

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  const handleClick = () => {
    navigate("/tp");
  };
  const Click = () => {
    navigate("/internship_program");
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-orange-500 opacity-50 slick-dot-custom" />
    ),
    appendDots: (dots) => (
      <div className="mt-6 flex justify-center items-center">
        <ul className="flex space-x-3 m-0 p-0">{dots}</ul>
      </div>
    ),
  };

  return (
   <section className="w-full flex justify-center bg-white py-10 md:py-14 lg:py-10">
  {/* Full width container with responsive padding */}
  <div className="w-full px-5 sm:px-6 md:px-8 lg:px-[135px]"> 
    {/* Remove max-w-[1440px] and use px-0 for desktop */}
    
    {/* Header */}
    <h2
      data-aos="fade-up"
      className="
        font-poppins 
        text-center 
        text-black 
        font-bold 
        text-[24px] leading-[40px]       /* mobile */
        md:font-semibold 
        md:text-[54px] md:leading-[130%] /* desktop */
        mb-10 md:mb-10 lg:mb-10
      "
    >
      What’s Inside The Program
    </h2>

    {/* React Slick Carousel */}
    <Slider {...settings} className="overflow-hidden">
      {programData.map((program) => (
        <div key={program.id}>
          <div
            className="flex flex-col lg:flex-row border border-gray-200 items-center justify-between bg-[#FFF8F4] px-2 sm:px-4 md:px-6 lg:px-10 xl:px-12 py-6 rounded-2xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* Left content */}
            <div
              className="lg:w-1/2 space-y-5 lg:space-y-6 order-2 lg:order-1"
              data-aos="fade-right"
            >
              <h3 className="text-2xl md:text-3xl font-semibold lg:leading-normal">
                {program.title}
              </h3>

              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-[#FFDEC9] text-orange-500 px-4 py-1 md:py-2 rounded-full text-lg">
                  {program.mode}
                </span>
              </div>

              <ul className="space-y-1 md:space-y-2 text-lg">
                {program.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-center text-sm md:text-base"
                    data-aos="fade-left"
                    data-aos-delay={i * 100}
                  >
                    <CheckCircleIcon className="h-6 md:h-8 mr-3 text-orange-500" />
                    {point}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleClick}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg text-base hover:bg-orange-700 cursor-pointer transition"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                Know More
              </button>
              <button
                onClick={Click}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg text-base hover:bg-orange-700 cursor-pointer transition"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                Internship
              </button>
            </div>

            {/* Right image */}
            <div
              className="lg:w-1/2 lg:mt-0 flex justify-center items-center order-1 lg:order-2"
              data-aos="fade-left"
            >
              <img
                src={program.img}
                alt={program.title}
                className="h-60 md:h-80 lg:h-[28rem] xl:h-[32rem] object-contain"
              />
            </div>
          </div>
        </div>
      ))}
    </Slider>
  </div>
</section>


  );
};

export default ProgramDetails;
