import React, { useEffect } from "react";
import C1 from "../../assets/images/C1.jpg";
import C2 from "../../assets/images/C2.jpg";
import C3 from "../../assets/images/C3.jpg";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const CareerOutcomesSection = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
      easing: "ease-out-cubic",
    });
  }, []);

  const outcomes = [
    {
      title: "Gain The Most In-Demand Skills",
      description:
        "Master industry-relevant technical tools and soft skills that top companies look for in fresh hires.",
      image: C1,
    },
    {
      title: "Showcase Real-World Projects",
      description:
        "Build a strong portfolio with projects that demonstrate your ability to solve practical, corporate-level challenges.",
      image: C2,
    },
    {
      title: "Accelerate Your Career Growth",
      description:
        "Enter the job market ahead of your peers with the right skills, mindset, and hands-on experience.",
      image: C3,
    },
  ];

  return (
   <section className="w-full flex flex-col justify-center bg-gradient-to-br from-orange-500 to-[#6E2F9D] py-10 overflow-y-hidden">
  <div className="w-full px-5 sm:px-6 md:px-8 lg:px-[135px] text-white">
    {/* Heading */}
    <div className="text-center mb-10" data-aos="fade-up">
      <h2 className="font-poppins text-white text-center font-bold text-[24px] leading-[40px] md:font-semibold md:text-[54px] md:leading-[130%]">
        Career Outcomes
      </h2>
      <p className="font-poppins font-normal text-[16px] leading-[22px] md:text-[28px] md:leading-[34.23px] text-white mb-8 md:mb-12">
        By completing <span className="font-semibold">BuildUp Bootcamp</span>, you will:
      </p>
    </div>

    {/* Outcomes Grid */}
    <div className="grid w-full grid-cols-1 md:grid-cols-3 md:gap-5 place-items-center">
      {outcomes.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col items-center w-full max-w-full md:max-w-[400px] ${
            index === 1 ? "md:flex-col-reverse" : ""
          }`}
          data-aos={
            index === 0
              ? "fade-up-right"
              : index === 1
              ? "fade-up"
              : "fade-up-left"
          }
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-auto sm:h-64 md:h-72 mt-4 object-cover rounded-2xl shadow-lg"
          />

          {/* Text Card */}
          <div className="bg-white text-black rounded-2xl shadow-lg p-5 sm:p-6 text-center mt-4 relative z-10 w-full">
            <h3 className="text-lg md:text-xl font-semibold mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm md:text-base text-gray-700">{item.description}</p>
          </div>
        </div>
      ))}
    </div>

    {/* CTA Button */}
    <div className="text-center mt-8 pb-4" data-aos="fade-up">
      <button
        onClick={() => navigate("/career-details")}
        className="bg-orange-500 hover:bg-orange-700 cursor-pointer text-white text-base md:text-lg px-8 py-3 rounded-md transition duration-300"
      >
        Know More
      </button>
    </div>
  </div>
</section>


  );
};

export default CareerOutcomesSection;
