import React, { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Career = () => {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: "start" });

  const cards = [
    {
      tag: "ACCESS 3000+ COMPANIES",
      title: "Get Referrals",
      desc: "Have real project on your resume.",
      img: "https://www.nichemarket.co.za/wp-content/uploads/2017/08/google-amp-fast-speed-travel-ss-1920.jpg",
      color: "bg-amber-100 text-amber-700",
    },
    {
      tag: "TAILORED INTERVIEW PREP",
      title: "Company-Specific Prep",
      desc: "Stand out in interviews with proven work experience.",
      img: "https://static.vecteezy.com/system/resources/previews/021/514/825/original/microsoft-software-brand-logo-symbol-with-name-design-illustration-with-black-background-free-vector.jpg",
      color: "bg-blue-100 text-blue-700",
    },
    {
      tag: "REAL PROJECTS",
      title: "Work on Live Projects",
      desc: "Receive referral letters & career guidance.",
      img: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Licensing-Guide-CSP?resMode=sharp2&op_usm=1.5,0.65,15,0&wid=2034&hei=1364&qlt=100&fmt=png-alpha&fit=constrain",
      color: "bg-green-100 text-green-700",
    },
    {
      tag: "CAREER SUPPORT",
      title: "1:1 Mentorship",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      img: "https://d.newsweek.com/en/full/2170182/brainstorming-ideas.jpg",
      color: "bg-purple-100 text-purple-700",
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const animations = [
    "fade-up",
    "fade-down",
    "zoom-in",
    "flip-left",
    "slide-up",
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      {/* Heading */}
      <div className="text-center mb-14" data-aos="fade-down">
        <p className="text-sm uppercase text-gray-500 tracking-wide">
          Welcome to the bootcamp
        </p>
        <h2
          className="text-4xl md:text-5xl font-extrabold mt-2"
          data-aos="zoom-in"
        >
          Success Path After Bootcamp
        </h2>
      </div>

      {/* Mobile: Carousel (only visible on < lg) */}
      <div className="lg:hidden overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {cards.map((card, idx) => (
            <div
              key={idx}
              data-aos={animations[idx % animations.length]}
              data-aos-delay={idx * 200}
              className="min-w-[85%] sm:min-w-[70%] mr-6 flex flex-col md:flex-row items-center border rounded-2xl shadow-md overflow-hidden transition"
            >
              <div className="p-6 flex-1">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4 ${card.color}`}
                >
                  {card.tag}
                </span>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-gray-600">{card.desc}</p>
              </div>
              <div className="flex-1 w-full h-full overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Laptop/Desktop: Grid (hidden on mobile/tablet) */}
      <div
        className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6"
      >
        {cards.map((card, idx) => (
          <div
            key={idx}
            data-aos={animations[idx % animations.length]}
            data-aos-delay={idx * 200}
            className="flex flex-col md:flex-row items-center border rounded-2xl shadow-sm overflow-hidden transition"
          >
            <div className="p-6 flex-1">
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4 ${card.color}`}
              >
                {card.tag}
              </span>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-gray-600">{card.desc}</p>
            </div>
            <div className="flex-1 w-full h-full overflow-hidden">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Career;
