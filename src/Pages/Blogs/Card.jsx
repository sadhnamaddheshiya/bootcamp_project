import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    title: "Top 5 Data Science Roles in India",
    desc: "August 25, 2025 • 5 min read",
    img: "https://miro.medium.com/v2/resize:fit:1004/1*ox84reaMWBSpswKOdYlDeA.png",
  },
  {
    title: "Data Science Course Eligibility ",
    desc: "August 25, 2025 • 5 min read",
    img: "https://www.naukri.com/campus/career-guidance/wp-content/uploads/2023/11/what-is-data-science.jpg",
  },
  {
    title: "Data Mining Vs Data Science ",
    desc: "August 25, 2025 • 5 min read",
    img: "https://www.naukri.com/campus/career-guidance/wp-content/uploads/2023/11/what-is-data-science.jpg",
  },
];

function Card() {
  return (
    <section className="py-16 md:px-0 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Mobile / Tablet Swiper */}
      <div className="block lg:hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={16}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 16 }, // Mobile
            768: { slidesPerView: 2, spaceBetween: 20 }, // Tablet
          }}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index} className="h-auto flex">
              <div
                className="group relative bg-gray-50 p-6 rounded-2xl shadow-md text-left 
                              border border-gray-100 hover:border-white transition 
                              flex flex-col justify-between h-full w-full"
              >
                {/* Image */}
                <img
                  src={t.img}
                  alt={t.title}
                  className="w-full h-48 object-cover rounded-2xl mb-4"
                />

                {/* Link */}
                <a
                  href="/"
                  className="mb-4 px-4 border border-white text-lg font-medium 
                            bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 
                            text-white rounded-lg"
                >
                  Data Science
                </a>

                {/* Title */}
                <h3 className="mt-2 text-lg font-semibold mb-2 group-hover:text-orange-600 transition">
                  {t.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 flex-grow">{t.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Desktop Grid */}
      <div
        className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 
                        max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="group relative bg-white p-6 rounded-2xl shadow-md text-left border border-gray-100 hover:border-white transition"
          >
            {/* Image */}
            <img src={t.img} alt={t.title} className="object-cover mb-4 rounded-2xl" />

            {/* Link */}
            <a
              href="/"
              className="mb-4 px-4 py-2 border border-white text-lg font-medium bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white rounded-lg"
            >
              Data Science
            </a>

            {/* Title */}
            <h3 className="mt-6 text-lg font-semibold mb-2 group-hover:text-slate-800 transition">
              {t.title}
            </h3>

            {/* Description */}
            <p className="text-gray-700">{t.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Card;
