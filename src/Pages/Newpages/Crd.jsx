import React from "react";
import { BookOpen, Users, Wrench, Briefcase } from "lucide-react";

const features = [
  {
    icon: <BookOpen size={36} className="text-white" />,
    title: "Live Client Projects",
    desc: "not dummy assignments; you'll deliver real results.",
  },
  {
    icon: <Users size={36} className="text-white" />,
    title: "Team Collaboration",
    desc: "work in agile teams with project managers, leads, and HR interactions.",
  },
  {
    icon: <Wrench size={36} className="text-white" />,
    title: "Corporate Workflow Training",
    desc: "learn tools like GitHub, Jira, Slack, and Trello used by top IT firms.",
  },
    {
    icon: <BookOpen size={36} className="text-white" />,
    title: "Mentorship from Industry Experts",
    desc: " get guided by professionals who know what companies expect.",
  },
  {
    icon: <Users size={36} className="text-white" />,
    title: "Mock HR & Technical Interviews",
    desc: "experience the real interview process before facing it for your first job.",
  },
  {
    icon: <Wrench size={36} className="text-white" />,
    title: "Portfolio & LinkedIn Building",
    desc: "showcase your work, projects, and contributions professionally.",
  },
    {
    icon: <Wrench size={36} className="text-white" />,
    title: "Job-Readiness Skills",
    desc: " personality development, communication, teamwork, and corporate etiquette.",
  },
];

  // const enrollNow = () => {
  //   window.location = "/registration";
  // };

const Crd = () => {
  return (
        <section className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
        
      <div className="
          grid 
          grid-cols-2
          sm:grid-cols-4
          lg:grid-cols-4
          xl:grid-cols-4
          gap-4 sm:gap-6 lg:gap-4 max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-4 xl:py-0
        "
      >
        {features.map((item, index) => (
          <div
            key={index}
            className="
              flex flex-col items-start 
              p-4 
              rounded-2xl shadow-md bg-white 
              transition-transform transform hover:-translate-y-2 hover:shadow-xl duration-300
            "
          >
            <div className="bg-[#FF5722] p-3 rounded-xl shadow-sm mb-3 sm:mb-4">
              {React.cloneElement(item.icon, {
                size: window.innerWidth < 640 ? 28 : 36,
              })}
            </div>
            <h3 className="text-base md:text-lg lg:text-xl xl:text-[22px] xl:leading-[28px] font-semibold text-gray-900 mb-1 sm:mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm md:text-base lg:text-lg xl:text-[18px] xl:leading-[22px]">
              {item.desc}
            </p>
          </div>
        ))}

        {/* Register Now Card */}
        {/* <div
          className="
            flex flex-col items-center justify-center
            p-4 sm:p-5 lg:p-6 
            rounded-2xl shadow-xl bg-white 
            transition-transform transform hover:-translate-y-2 hover:shadow-xl duration-300
          "
        >
  <button
    onClick={enrollNow}
    className="mt-6 w-full cursor-pointer py-3 bg-orange-600 text-white font-medium rounded-md hover:bg-orange-600 transition duration-200"
  >
    Register Now
  </button>
        </div> */}
      </div>
      </section>
  );
};

export default Crd;
