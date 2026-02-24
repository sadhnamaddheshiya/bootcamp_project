import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sadhna2 from "../../assets/images/Sadhna2.jpg";
import Nazz2 from "../../assets/images/Nazz2.jpeg";
import Ganesh2 from "../../assets/images/Ganesh2.png";
import Rohit1 from "../../assets/images/Rohit1.jpeg";
import Dev from "../../assets/images/Dev.jpeg";
import Deepika2 from "../../assets/images/Deepika2.jpeg";

const testimonials = [
  {
    image: Ganesh2,
    name: "Ganesh Kumar",
    role: "B.Tech, Dr. M.C. Saxena College of Engineering & Technology",
    message: "Mentorship That Guides You",
    desc: "Hey, I’m Ganesh. The mentors at BuildUp Bootcamp were amazing! They didn’t just teach—they guided me personally, helped me fix my mistakes, and pushed me to improve every day. I feel supported and motivated throughout the bootcamp.",
  },
  {
    image: Sadhna2,
    name: "Sadhna",
    role: "B.Tech, Bansal Institute Of Engineering and Technology",
    message: "From Campus to Corporate Confidence",
    desc: "Hi, I’m Sadhna, a CS student. BuildUp Bootcamp transformed the way I approach coding challenges. The real-world projects and mentorship helped me feel ready for my first corporate internship. I now feel confident walking into interviews and coding tests!",
  },
  {
    image: Nazz2,
    name: "Naaz",
    role: "MCA, Feroze Gandhi College",
    message: "Hands-On Learning That Works",
    desc: "Hello, I’m Naaz. I’ve always struggled with theoretical coding. BuildUp Bootcamp gave me hands-on projects that made concepts clear and practical. I can now build real applications and showcase them to recruiters. It’s learning by doing!",
  },
  {
    image: Rohit1,
    name: "Rohit Kumar",
    role: "B.Tech, Dr. M.C. Saxena College of Engineering & Technology",
    message: "Coding Made Fun & Engaging",
    desc: "Hi, I’m Rohit. Coding used to feel overwhelming, but BuildUp Bootcamp made it fun. The challenges and interactive sessions kept me engaged, and I actually looked forward to learning every day. I’ve never enjoyed coding this much!",
  },
  {
    image: Dev,
    name: "Devendra Pratap Singh",
    role: "B.Tech, Dr. M.C. Saxena College of Engineering & Technology",
    message: "Building a Portfolio I’m Proud Of",
    desc: "Hello, I’m Devendra. Before BuildUp Bootcamp, I didn’t have much to show in my portfolio. Now I have multiple projects, including web apps and mini products, which I can confidently show to potential employers. This bootcamp truly adds value to your resume!",
  },
  {
    image: Deepika2,
    name: "Deepika",
    role: "Self Taught Developer",
    message: "Bridging the Gap Between College & Career",
    desc: "Hey, I’m Deepika. BuildUp Bootcamp helped me bridge the gap between what I learned in college and what companies actually expect. The coding challenges, soft skills sessions, and mock interviews made me ready for my first job. It’s the perfect stepping stone!",
  },
];

const ReviewShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(interval);
  }, [total]);

  const getVisibleIndexes = () => {
    const prev = (currentIndex - 1 + total) % total;
    const next = (currentIndex + 1) % total;
    return [prev, currentIndex, next];
  };

  return (
    <section className="w-full flex justify-center bg-gray-50 py-10 md:py-14 lg:py-20">
      <div className="w-full mx-auto px-5 sm:px-6 md:px-8 lg:px-12 xl:px-[135px] flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center mb-8 sm:mb-10">
          <span className="block">What People Say</span>
          <span className="block text-black">About BuildUp Bootcamp</span>
        </h1>

        {/* Carousel Container */}
        <div className="bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-5 sm:gap-8 w-full p-6 sm:p-8 md:p-18 overflow-hidden transition-all duration-500">
          
          {/* Left side — rotating image previews */}
          <div className="flex flex-row md:flex-col items-center justify-center gap-3 md:gap-5">
            {getVisibleIndexes().map((index) => (
              <motion.div
                key={index}
                animate={{
                  scale: index === currentIndex ? 1.08 : 0.9,
                  opacity: index === currentIndex ? 1 : 0.6,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="overflow-hidden rounded-xl shadow-md border border-gray-100"
              >
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  className={`object-cover ${
                    index === currentIndex
                      ? "w-24 h-30 sm:w-28 sm:h-28 md:w-44 md:h-50"
                      : "w-16 h-20 sm:w-20 sm:h-20 md:w-28 md:h-28"
                  }`}
                />
              </motion.div>
            ))}
          </div>

          {/* Right side — Text content */}
          <div className="flex-1 flex flex-col justify-center w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex flex-col justify-center text-center md:text-left w-full px-2 sm:px-4"
              >
                <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 leading-snug">
                  {testimonials[currentIndex].message}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-5 ">
                  {testimonials[currentIndex].desc}
                </p>
                <div>
                  <p className="font-semibold text-sm sm:text-lg md:text-xl text-gray-800">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm md:text-base">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewShowcase;
