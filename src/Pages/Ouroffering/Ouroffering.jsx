import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Ouroffering() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const navigate = useNavigate();
  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  // Cards data (to reuse)
  const courses = [
    {
      title: "Pre -Employment Corporate Training Program - Frontend/Backend/Full Stack Developer",
      titleColor: "text-black",
      tags: [
        { label: "Offline", bg: "bg-orange-200 text-orange-700" },
        { label: "3 Months", bg: "bg-orange-100 text-gray-700" },
      ],
      batch: "15 Oct 25",
      fee: <span class="line-through text-black">₹49,999 /</span>,
      enrolled: "🔥 Only a few seats available",
    },
    {
      title: "Pre -Employment Corporate Training Program - App Developer (Android/iOS)",
      titleColor: "text-black",
      tags: [
        { label: "Offline", bg: "bg-orange-200 text-orange-700" },
        { label: "3 Months", bg: "bg-orange-100 text-gray-700" },
      ],
      batch: "15 Oct 25",
      fee: <span class="line-through text-black">₹49,999 / </span>,
      enrolled: "🔥 Only a few seats available",
    },
  ];

  const renderCard = (course, index) => {
    const [mainTitle, subTitle] = course.title.split(" - ");
    return(
    <div
      key={index}
      className="bg-white rounded-xl shadow-lg p-8 flex flex-col w-full max-w-[600px] mx-auto"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <h4 className={`text-xl md:text-3xl font-bold ${course.titleColor}`}>
          {mainTitle}
        </h4>

        {subTitle && (
          <p className="text-black text-xl  mt-1">- {subTitle}</p>
        )}
      <div className="flex gap-3 mt-3">
        {course.tags.map((tag, i) => (
          <span
            key={i}
            className={`text-sm md:text-base font-semibold px-3 py-1 rounded ${tag.bg}`}
          >
            {tag.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5 text-sm md:text-base">
          <div>
            <p className="font-semibold text-gray-600">New Batch Start</p>
            <p className="text-black font-bold">{course.batch}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-600">
              Program Fee : {course.fee}
            </p>
            <p className="text- font-bold">Discounted Fee : <span className="text-orange-600">₹24,999/-</span></p>
          </div>
        </div>

      <ul className="mt-5 space-y-2 text-gray-700 text-sm md:text-base">
        <li>✔ Access to real projects & live environments</li>
        <li>✔ Mentorship from experienced developers</li>
        <li>✔ Exposure to professional tools & workflows</li>
        <li>✔ Client-style deadlines & delivery pressure</li>
        <li>✔ Team collaboration in a corporate dev environment</li>
        <li>✔ Code reviews & professional feedback</li>
        <li>✔ Agile methodology in action</li>
        <li>✔ Certificate + reference letter + career support</li>
      </ul>

      <div className="flex gap-4 mt-6">
        <button  onClick={() => navigate("/registrationForm")}
          className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white px-5 py-2 rounded-lg text-sm md:text-base font-semibold"
        >
          Register Now
        </button>
        <Link
          to="#"
          className="border border-gray-300 bg-white px-5 py-2 rounded-lg text-sm md:text-base font-semibold opacity-90 hover:opacity-50 transition"
        >
          Download Brochure
        </Link>
      </div>

      <p className="mt-4 text-sm md:text-base text-orange-600 font-medium">
        {course.enrolled}
      </p>
    </div>
  );
}

  return (
    <section className="bg-gray-50 py-16 font-poppins px-4 md:px-0">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-center text-base md:text-lg font-semibold text-gray-700 uppercase"
          data-aos="fade-up"
        >
          Our Offerings
        </h2>
        <h3
          className="text-center text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Skills that get you Hired.
        </h3>

        {/* Mobile Slider */}
        <div className="block md:hidden">
          <Slider {...settings}>{courses.map(renderCard)}</Slider>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 gap-0 justify-items-center">
          {courses.map(renderCard)}
        </div>

        {/* 3rd Card */}
        {/* <div
          className="bg-white rounded-xl shadow-lg p-8 mt-14 flex flex-col md:flex-row items-center gap-6 w-full max-w-[1215px] mx-auto"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="flex-2">
            <h4 className="font-bold text-xl md:text-2xl text-gray-900">
              Success Path After Bootcamp
            </h4>
            <p>● After completing BuildUp Bootcamp, you’ll:</p>
            <p>● Have real projects on your resume</p>
            <p>● Stand out in interviews with proven work experience</p>
            <p>● Receive referral letters & career guidance</p>
            <div className="flex gap-3 mt-3 flex-wrap">
              <span className="text-sm md:text-base bg-orange-100 text-orange-600 font-semibold px-3 py-1 rounded">
                On Campus
              </span>
              <span className="text-sm md:text-base bg-orange-100 text-orange-600 font-semibold px-3 py-1 rounded">
                4 Years
              </span>
              <span className="text-sm md:text-base bg-orange-100 text-orange-600 font-semibold px-3 py-1 rounded">
                Next Batch Starts in August 2025
              </span>
            </div>
            <a
              href="#"
              className="mt-5 inline-block bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white px-5 py-2 rounded-lg text-sm md:text-base font-semibold"
            >
              Explore Course
            </a>
          </div>
          <div className="flex-2">
            <img
              src="https://img.freepik.com/premium-photo/business-hands-joined-together-teamwork-banner-website-banners_599862-2267.jpg"
              alt="Students"
              className="rounded-lg w-full h-60 object-cover"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default Ouroffering;

