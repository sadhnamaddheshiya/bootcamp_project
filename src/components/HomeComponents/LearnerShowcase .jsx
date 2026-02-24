import React, { useRef, useState, useEffect } from "react";
import BTech from "../../assets/images/BTech.webp";
import Self from "../../assets/images/Self.webp";
import Nonit from "../../assets/images/Nonit.webp";
import Jobrady from "../../assets/images/Jobready.webp";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    image: BTech,
    title: "B.Tech, BCA, MCA Students",
    desc: "Final-year or recently graduated B.Tech, BCA, or MCA students looking to gain real-world experience.",
  },
  {
    image: Self,
    title: "Self-Taught Developers",
    desc: "Self-taught developers with basic coding knowledge who want structured guidance and hands-on training.",
  },
  {
    image: Nonit,
    title: "Non-IT <br /> Backgrounds",
    desc: "Professionals from non-IT backgrounds who have learned programming and are looking to switch into IT Sector.",
  },
  {
    image: Jobrady,
    title: "Job-Ready Through Real Work",
    desc: "Individuals who want to become job-ready by working on real-world projects — not just following tutorials.",
  },
];

const LearnerShowcase = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const [highlightedIndex, setHighlightedIndex] = useState(1);

  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 800, once: true, mirror: true });
  }, []);

  //  Auto highlight while scrolling
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = 320;
      const baseIndex = Math.round(scrollLeft / cardWidth);
      const index = (baseIndex + 1) % cards.length;
      setHighlightedIndex(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // Manual Scroll Buttons
  const scroll = (direction) => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollAmount = 320;
    scrollContainer.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const loopCards = [...cards, ...cards];

  return (
    <section className="w-full flex justify-center py-10 md:py-14 lg:py-20">
      <div className="w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-[135px] flex flex-col md:flex-row gap-10">
        {/* Left Section */}
        <div
          data-aos="fade-right"
          className="flex flex-col md:items-start md:text-left w-full md:w-[40%]"
        >
          <h2
            className="font-poppins font-semibold text-[#222222]
              text-[22px] leading-[32px]
              sm:text-[30px] sm:leading-[42px]
              md:text-[42px] md:leading-[50px]
              lg:text-[48px] lg:leading-[56px]
              mb-4 sm:mb-5 md:mb-6"
          >
            Is This Program Right for You?
          </h2>

          <p
            className="font-poppins text-[#222222]
              text-[14px] leading-[22px]
              sm:text-[16px] sm:leading-[26px]
              md:text-[18px] md:leading-[28px]
              mb-8 max-w-[500px]"
          >
            If you’re an aspiring software developer who wants to gain real-world
            experience, build confidence, and become corporate-ready before your
            first job — this program is made for you.
          </p>

          <button
            onClick={() => navigate("/registration")}
            className="bg-orange-500 text-white font-semibold rounded-lg px-8 py-3 w-full sm:w-auto hover:bg-orange-700 transition duration-300"
          >
            Apply Now
          </button>
        </div>

        {/* Right Section */}
        <div className="relative w-full md:w-[60%]">
          <div
            ref={scrollRef}
            className="flex gap-5 flex-nowrap overflow-x-auto no-scrollbar px-2 md:px-4 p-2"
          >
            {loopCards.map((card, i) => {
              const isHighlighted = i % cards.length === highlightedIndex;
              return (
                <div
                  key={i}
                  onMouseEnter={() => setHighlightedIndex(i % cards.length)}
                  onMouseLeave={() => setHighlightedIndex(1)}
                  className={`flex-shrink-0 w-[200px] sm:w-[280px] md:w-[300px] h-[380px] md:h-[400px] rounded-2xl shadow-md cursor-pointer transition-all duration-300
                    ${
                      isHighlighted
                        ? "bg-orange-500 text-white scale-100"
                        : "bg-white text-gray-900"
                    } hover:scale-100`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-[150px] sm:h-[160px] md:h-[190px] object-cover rounded-t-xl"
                  />
                  <div className="p-4 sm:p-5">
                    <h3
                      className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 sm:mb-2"
                      dangerouslySetInnerHTML={{ __html: card.title }}
                    />
                    <p className="text-xs sm:text-sm md:text-base leading-tighter">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scroll Buttons */}
          <div className="flex justify-end items-center gap-4 mt-4">
            <button
              onClick={() => scroll("left")}
              className="bg-white border border-gray-300 text-orange-500 rounded-full w-10 h-10 flex items-center justify-center text-xl hover:bg-orange-700 hover:text-white transition"
            >
              &lt;
            </button>
            <button
              onClick={() => scroll("right")}
              className="bg-white border border-gray-300 text-orange-500 rounded-full w-10 h-10 flex items-center justify-center text-xl hover:bg-orange-700 hover:text-white transition"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnerShowcase;
