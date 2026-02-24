import { useState } from "react";
import { motion } from "framer-motion";

const logos = [
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    name: "HTML5",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    name: "CSS3",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    name: "JavaScript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    name: "React",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    name: "Tailwind CSS",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/nodejs.svg",
    name: "Node.js",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    name: "Express",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    name: "MongoDB",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    name: "GitHub",
  },
];

const Techlogos = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="w-full bg-white py-10 md:py-18">
      {/* Container with same spacing rule as header */}
      <div className="w-full mx-auto px-5 md:px-[135px]">
        {/* Heading */}
        <h2
          className="
            font-poppins 
            text-center 
            text-black 
            font-bold 
            text-[24px] leading-[40px]
            md:font-semibold 
            md:text-[54px] md:leading-[130%]
            mb-8 md:mb-12 
            tracking-tight
          "
        >
          Hands-On Training With Production- <br className="hidden md:block" />{" "}
          Ready Technology
        </h2>

        {/* Row 1 */}
        <div className="w-full overflow-hidden flex justify-center">
          <motion.div
            className="flex gap-12 items-center w-max"
            animate={{ x: [0, -500] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              duration: 20,
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-1 lg:gap-2 min-w-max"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-7 md:h-12 object-contain"
                />
                <span className="text-sm sm:text-base md:text-lg font-medium text-gray-700">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="w-full overflow-hidden flex justify-center mt-6 md:mt-10">
          <motion.div
            className="flex gap-12 items-center w-max"
            animate={{ x: [-500, 0] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              duration: 20,
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-1 lg:gap-2 min-w-max"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-7 md:h-12 object-contain"
                />
                <span className="text-sm sm:text-base md:text-lg font-medium text-gray-700">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Techlogos;
