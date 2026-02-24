import React, { useState, useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Verma',
    title: 'Senior Software Engineer, Microsoft',
    mainImage:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=1887&q=80',
    quote:
      'Most freshers struggle not because they lack talent — but because they’ve never worked in a real project environment. BuildUp Bootcamp changes that by giving them hands-on exposure before they even enter the corporate world.',
  },
  {
    id: 2,
    name: 'Sneha Kapoor',
    title: 'HR Business Partner, Infosys',
    mainImage:
      'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=2067&q=80',
    quote:
      'If every fresher went through a program like BuildUp Bootcamp, companies would spend far less time on basic training. This model truly prepares candidates for real challenges from Day One.',
  },
  {
    id: 3,
    name: 'Amit Khanna',
    title: ' CTO, TechEdge Solutions',
    mainImage:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=2080&q=80',
    quote:
      'BuildUp Bootcamp is doing what colleges and companies often miss — building the bridge between academic learning and corporate reality.',
  },
  {
    id: 4,
    name: 'Ritu Sharma',
    title: 'Product Manager, Zensar Technologies',
    mainImage:
      'data:image/jpeg;base64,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',
    quote:
      'The best part about BuildUp Bootcamp is that students don’t just learn — they experience. Real projects, real collaboration, and real feedback make all the difference.',
  },
  {
    id: 5,
    name: 'Abhishek Singh',
    title: 'HR Head, CloudNova Tech',
    mainImage:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1887&q=80',
    quote:
      'When I see BuildUp Bootcamp trainees, I see professionals who understand how teams function, how communication flows, and how deadlines matter. That’s what sets them apart.',
  },
];

const TestimonialCard = ({
  testimonial,
  allTestimonials,
  onThumbnailClick,
  activeIndex,
}) => {
  if (!testimonial) return null;

  return (
    <div
      className="w-full md:p-8 p-8 rounded-3xl shadow-2xl text-white transition-all duration-500"
      style={{ background: 'linear-gradient(105deg, #F26533, #662D91)' }}
      // data-aos="fade-up"
    >
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-[auto_1fr] animate-fade-in">
        {/* Main Image */}
        <div className="flex md:justify-start">
          <img
            src={testimonial.mainImage}
            alt={testimonial.name}
            className="w-38 h-38 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-4 border-white object-cover"
          />
        </div>

        {/* Quote */}
        <div className="md:col-start-2 text-left">
          <p className="mt-2 text-[12px] leading-[15.78px] xl:text-[18px] xl:leading-[24px] text-[#FFFFFF]">
            {testimonial.quote}
          </p>
        </div>

        {/* Thumbnails */}
        <div className="flex -space-x-3 md:col-start-1 mt-2">
          {allTestimonials.map((t, index) => (
            <img
              key={t.id}
              src={t.mainImage}
              alt={`Switch to ${t.name}`}
              onClick={() => onThumbnailClick(index)}
              className={`w-12 h-12 sm:w-12 sm:h-12 rounded-full border-2 object-cover cursor-pointer transition-all duration-300 hover:scale-110 ${
                index === activeIndex
                  ? 'border-white scale-110'
                  : 'border-transparent'
              }`}
              title={`Switch to ${t.name}`}
            />
          ))}
        </div>

        {/* Name & Title */}
        <div className="flex flex-col md:items-start md:col-start-2 mt-3">
          <p className="text-md sm:text-lg md:text-xl font-medium">
            {testimonial.name}
          </p>
          <p className="text-[12px] leading-[15.78px] xl:text-[18px] xl:leading-[24px] opacity-80">
            {testimonial.title}
          </p>
        </div>
      </div>
    </div>
  );
};

const Influencer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      mirror: true,
    });
  }, []);

  const startSlideshow = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    startSlideshow();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    startSlideshow();
  };

  return (
    <section className="w-full bg-white shadow-md px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0.5; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-in-out;
          }
        `}
      </style>

      <div className="flex flex-col md:flex-col lg:flex-row xl:flex-row gap-8 md:gap-4 xl:gap-12 max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-12 xl:py-16">
        {/* Left Section */}
        <div
          className="w-full xl:w-[414px] xl:text-left"
          data-aos="fade-right"
        >
          <h1 className="text-[24px] leading-[30px] md:text-[44px] md:leading-[56px] xl:text-[54px] xl:leading-[65px] font-semibold text-[#222222] xl:mb-6 mb-4">
            Recommended by the Experts
          </h1>
          <p className="xl:w-[430px] text-[#707070] xl:text-[18px] xl:leading-[24px] md:text-[18px] md:leading-[24px] text-[12px] leading-[15.78px] mt-4">
            BuildUp Bootcamp is shaped and recommended by leading industry professionals
            who know exactly what companies look for in fresh  talent.
          </p>
        </div>

        {/* Right Section */}
        <div className="w-full " data-aos="fade-left">
          <TestimonialCard
            key={activeIndex}
            testimonial={testimonials[activeIndex]}
            allTestimonials={testimonials}
            onThumbnailClick={handleThumbnailClick}
            activeIndex={activeIndex}
          />
        </div>
      </div>
    </section>
    
  );
};

export default Influencer;
