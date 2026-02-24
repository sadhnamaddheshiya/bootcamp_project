

import React from "react";

const Hp = () => {
  return (
    <section className="bg-gray-50 px-4 md:px-6 lg:px-8 xl:px-[135px]">
        <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-2 xl:py-12 text-center flex flex-col items-center justify-center">
          {/* Heading */}
        <h2 className="text-center  text-3xl sm:text-3xl md:text-5xl  xl:text-[54px] xl:leading-[65px] font-medium text-gray-900 mb-4">
          What Makes BuildUp Bootcamp Different?
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 text-sm md:text-base xl:text-[18px] xl:leading-[22px] xl:w-[884px]">
          Unlike traditional institutes or online courses, BuildUp Bootcamp is a corporate simulation
          program — you’ll work on live client projects, report to team leads and project managers, and go through real
          interview evaluations — all within a 12-week experience designed to mirror life inside a tech company.
        </p>
      </div>
    </section>
  );
};

export default Hp;
