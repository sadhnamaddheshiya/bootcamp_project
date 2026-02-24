import React, { useState, useEffect } from "react";
import { RiComputerLine } from "react-icons/ri";
import { LuBuilding, LuCircleCheckBig } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { FaCheck } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { toast } from "react-toastify";
import API from "../../api";
import "swiper/css";

// --- WHO CAN JOIN CARDS ---
const cards = [
  "Students from CS, IT, MCA, BCA, B.Tech and related fields",
  "Final-year or recently graduated students",
  "Aspiring Frontend, Backend, Full Stack, or App Developers",
  "Self-taught coders wanting hands-on corporate experience",
];

// --- ICON MAP ---
const IconMap = {
  Online: <RiComputerLine className="h-6 w-6" />,
  Hybrid: <FiUsers className="h-6 w-6" />,
  Offline: <LuBuilding className="h-6 w-6" />,
};


// --- CARD COMPONENT ---
const ProgramCard = ({ data, isSelected, onClick }) => {
  const { type, heading, isPopular, title, features, Price } = data;
  const Icon = IconMap[type];

//   const enrollNow = (e) => {
//     e.stopPropagation();
//     window.location = "/registration";
//   };

const enrollNow = (e) => {
  e.stopPropagation();

  // Save selected Mode & Course ID
  localStorage.setItem("selectedMode", data.mode);  // Online / Offline / Hybrid
  localStorage.setItem("selectedCourseId", data.id);

  window.location = "/registration";
};



  return (
    <div
      onClick={onClick}
      className={`relative flex flex-col justify-between items-start
        p-4 sm:p-5 md:p-6
        border rounded-2xl w-full
        transition-all duration-300 cursor-pointer
        ${
          isSelected
            ? "border-orange-200 shadow-[0_120px_160px_-30px_rgba(254,215,170,1)]"
            : "bg-white border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-xl hover:bg-orange-50"
        }
        ${type === "Hybrid" ? " -mt-8 lg:-mt-8 md:-mt-10 xl:-mt-8 border-orange-500 min-h-[738px]" : "mt-0"}
        min-h-[700px] sm:min-h-[720px] md:min-h-[740px]
      `}
    >
      {/* Popular Tag */}
      {isPopular && (
        <span className="absolute md:top-1 md:right-1 lg:top-4 lg:right-4 xl:top-4 xl:right-4 right-2 top-5 text-orange-500 bg-orange-50 text-sm md:text-xs lg:text-sm xl:text-sm font-medium md:py-1 py-1 px-3 rounded-full uppercase tracking-wide">
          Popular
        </span>
      )}

      {/* Icon + Type */}
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-orange-100 rounded-lg text-orange-500">{Icon}</div>
        <h3 className="leading-[22px] text-2xl md:text-2xl lg:text-2xl xl:text-[26px] xl:leading-[28px] font-semibold text-gray-800">{type}</h3>
      </div>

       {/* Heading */}
      <p className="leading-[24px] text-sm md:text-base lg:text-lg xl:text-[18px] xl:leading-[22px] text-gray-600 mb-5">{heading}</p>

      {/* title */}
      <p className="leading-[24px] text-base md:text-base lg:text-lg xl:text-[18.9px] xl:leading-[22px] font-medium text-gray-800 mb-3">{title}</p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li
      key={index}
      className="flex items-start gap-2 leading-relaxed text-gray-700"
    >
      <span className="mt-[6px] flex-shrink-0 text-green-600">
        <FaCheck size={16} />
      </span>
            <span className="flex-1 leading-[22px] text-sm md:text-base lg:text-base xl:text-[16px] xl:leading-[29px] text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Price + Button (always bottom aligned) */}
      <div className="w-full mt-auto pt-6 border-t border-gray-100">
        <p className=" text-gray-600 leading-[22px] text-base md:text-base lg:text-base xl:text-[18px] xl:leading-[29px] mb-1">Program Fee:</p>
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-xl font-semibold text-gray-800">{Price}/-</span>
          <span className="text-gray-700 text-base font-semibold">+ GST</span>
        </div>

        <button
          onClick={enrollNow}
          className="w-full py-3 bg-orange-500 text-white font-medium rounded-md hover:bg-orange-600 transition duration-200"
        >
          Register Now
        </button>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const PriseCard = () => {
  const [selectedCard, setSelectedCard] = useState(1);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Keep the same function name
  const programData = async () => {
    try {
      const res = await API.post("/content/courses");
      if (res.data.status) {
      const formatted = res.data.data
        .filter((course) => course.course_status === "Published") // ✅ Only published courses
        .map((course) => ({
          id: course.id,
          mode: course.mode, 
          type: course.mode,
          heading: course.heading,
          title: course.title,
          features: course.description
          ? course.description
              .split(/\r?\n|\. /) // split by newline OR ". "
              .map((line) => line.trim())
              .filter((line) => line.length > 0)
          : [],
          Price: course.fee,
          isPopular: course.mode === "Hybrid",
        }));
        setPrograms(formatted);
      } else {
        toast.error(res.data.message || "Failed to fetch courses");
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
      toast.error("Error fetching courses data");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Call it inside useEffect
  useEffect(() => {
    programData();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading programs...</p>;
  }

  return (
    <section className="bg-gray-50 px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-6 xl:py-16">
      <div className=" text-center mb-10">
        {/* Heading */}
        <h2 className=" text-center text-3xl lg:text-5xl md:text-5xl xl:text[54px] xl:leading-[65px] font-medium text-gray-900 mb-4">
          Choose How You Want To Experience The Journey
        </h2>

        {/* Orange pill for Online / Hybrid / Offline */}
        <div className="inline-block bg-orange-100 text-orange-600 font-semibold text-sm sm:text-base px-5 py-1.5 rounded-full mb-4">
          Online / Hybrid / Offline
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm md:text-base lg:text-lg xl:text-[18px] xl:leading-[22px] text-center justify-center items-center">
          Whether you want to learn remotely, balance both worlds, or experience 
          a real corporate office setup <br /> —  <span className="font-medium text-gray-700">BuildUp Bootcamp</span> gives you
          flexible options to fit your goals.
        </p>
      </div>
      <br />
        {/* Desktop & Tablet View */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 justify-items-center ">
          {programs.map((program, index) => (
            <ProgramCard
              key={index}
              data={program}
              isSelected={selectedCard === index}
              onClick={() => setSelectedCard(index)}
            />
          ))}
        </div>
        

        {/* Mobile View (Swiper) */}
<div className="block md:hidden">
  <Swiper
    spaceBetween={15}
    autoplay={{ delay: 3500, disableOnInteraction: false }}
    modules={[Autoplay]}
    style={{
      overflow: "visible", // 👈 allow card shadows to show
      paddingBottom: "20px", // 👈 spacing below last card
    }}
    breakpoints={{
      0: { slidesPerView: 1, spaceBetween: 16 },
      480: { slidesPerView: 1.1, spaceBetween: 20 },
      640: { slidesPerView: 1.2, spaceBetween: 25 },
    }}
  >
    {programs.map((program, index) => (
      <SwiperSlide
        key={index}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "stretch", // 👈 makes all slides stretch to equal height
          overflow: "visible",
        }}
      >
        <div className="flex items-stretch h-full w-full">
          <ProgramCard
            data={program}
            isSelected={selectedCard === index}
            onClick={() => setSelectedCard(index)}
          />
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>



        {/* WHO CAN JOIN SECTION */}
        <div className="mt-18 xl:mt-26">
          <h2 className="text-center text-3xl sm:text-3xl md:text-5xl xl:text-[54px] xl:leading-[65px] font-medium text-gray-900 mb-10">
            Who Can Join
          </h2>

          <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {cards.map((text, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 
                           hover:-translate-y-2 hover:shadow-xl hover:bg-orange-50 
                           transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="mb-4 bg-orange-100 p-3 rounded-full">
                  <LuCircleCheckBig size={36} className="text-orange-500" />
                </div>
                <p className="text-gray-700 text-sm sm:text-base">{text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PriseCard;