import React, { useEffect } from "react";
import img1 from '../../assets/images/career1.jpg';
import img2 from '../../assets/images/career2.jpg';
import img3 from '../../assets/images/career3.jpg';

const careerData = [
  {
    heading: "Showcase Real-World Projects",
    description:
      "Build a strong portfolio with projects that demonstrate your ability to solve real-world, corporate-level challenges. A solid portfolio with impactful web projects shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. A solid portfolio with impactful web projects shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers.shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers.",
    image: img1,
  },
  {
    heading: "Accelerate Your Career Growth",
    description:
      "Solid a strong portfolio with impactful web projects that demonstrate your ability to solve real-world corporate-level challenges. Having a portfolio that showcases real deliverables is a huge asset when communicating your technical proficiency to hiring teams.A solid portfolio with impactful web projects shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers.",
   image: img2,
  },
  {
    heading: "Showcase Real-World Projects",
    description:
      "Build a strong portfolio with projects that demonstrate your ability to solve real-world, corporate-level challenges. It’s an excellent way to stand out and highlight your capability to work on technical deliverables. A solid portfolio with impactful web projects shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. the-job problems and helps you stand out to hiring managers and",
    image: img3,
  },
  {
    heading: "Showcase Real-World Projects",
    description:
      "Build a strong portfolio with projects that demonstrate your ability to solve real-world, corporate-level challenges. It’s an excellent way to stand out and highlight your capability to work on technical deliverables. A solid portfolio with impactful web projects shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. shows your ability to tackle practical, on-the-job problems and helps you stand out to hiring managers and employers. the-job problems and helps you stand out to hiring managers and",
    image: img1,
  },
];

const CareerDetails = () => {

  return (
    <section className="px-[4vw] md:px-[5vw] lg:px-[9vw] py-12 space-y-16">
      {careerData.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col lg:flex-row items-center gap-4 md:gap-5 lg:gap-6 w-full ${
            index % 2 !== 0 ? "lg:flex-row-reverse" : ""
          }`}
        >
          <img
            src={item.image}
            alt={item.heading}
            className="h-66 md:h-80 lg:h-90 w-full md:w-[35%] object-cover rounded-3xl"
          />
          <div className={`w-full md:w-[65%] ${index % 2 == 0 ? 'md:pl-10 lg:pl-15': ''}`}>
            <h2 className="text-3xl md:text-5xl font-semibold mb-4 max-w-xl">{item.heading}</h2>
            <p className="text-base text-gray-700 max-w-xl text-justify leading-snug lg:leading-normal">{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CareerDetails;
