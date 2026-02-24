// MissionVisionCard.jsx
import React from "react";
import { TbTargetArrow } from "react-icons/tb";
import { IoBulbOutline } from "react-icons/io5";

const MissionVisionCard = () => {
        return (
                // Section padding ko standard style se update kiya gaya hai
                <section className="w-full z-50 bg-white px-2 md:px-2 lg:px-4 xl:px-[135px]">
                        <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto pt-20 py-8 xl:py-16 xl:flex-row lg:flex-row items-center justify-center lg:gap-0 md:gap-0 gap-8 flex flex-col md:flex-row space-y-16 md:space-y-0 md:space-x-4">

                                {/* ---------- OUR MISSION CARD ---------- */}
                                <div className="relative xl:h-[330px] md:h-[355px] h-[242px] md:w-[370.91px] lg:w-[563px] border-[2.5px] border-dashed border-orange-500 rounded-3xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-[1.02]">

                                        {/* Orange Side Bars (Layout same rakha gaya hai) */}
                                        <div className="absolute left-0 top-[22%] bottom-[22%] w-[6px] bg-orange-500 rounded-full translate-x-[-50%]"></div>
                                        <div className="absolute right-0 top-[22%] bottom-[22%] w-[6px] bg-orange-500 rounded-full translate-x-[50%]"></div>

                                        {/* Outer dashed ring + Inner solid circle (Layout same rakha gaya hai) */}
                                        <div className="absolute -top-14 left-1/2 -translate-x-1/2">
                                                <div className="relative w-28 h-28 flex items-center justify-center">
                                                        {/* Dashed Ring */}
                                                        <div className="absolute inset-0 border-[3px] border-dashed border-orange-500 rounded-full animate-spin-slow"></div>
                                                        {/* White middle background */}
                                                        <div className="absolute inset-[2px] bg-white rounded-full"></div>
                                                        {/* Solid Orange Circle */}
                                                        <div className="relative w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl shadow-orange-100">
                                                                <TbTargetArrow className="w-12 h-12 md:w-14 md:h-14 lg:w-14 lg:h-14 text-white" />
                                                        </div>
                                                </div>
                                        </div>

                                        {/* Text Content */}
                                        {/* Heading (h2) style ko update kiya gaya hai */}
                                        <h2 className="lg:text-[44px] lg:leading-[65px] text-[28.93px] leading-[42.74px] font-medium mt-10 mb-2 text-[#222222]">Our Mission</h2>
                                        {/* Paragraph (p) style ko update kiya gaya hai */}
                                        <p className="text-[#707070] text-[12px] leading-[15.78px] md:text-[16px] md:leading-[22px] lg:text-[18px] lg:leading-[24px]">
                                                To transform students and aspiring developers into skilled professionals
                                                who are not only strong in coding but also in soft skills, teamwork, and
                                                problem-solving. We aim to build a new generation of software developers
                                                who can thrive in the corporate world.
                                        </p>
                                </div>

                                {/* ---------- OUR VISION CARD ---------- */}
                                <div className="relative xl:h-[330px] md:h-[355px] h-[242px] md:w-[370.23px] lg:w-[551px] border-[2.5px] border-dashed border-orange-500 rounded-3xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-500 hover:scale-[1.02]">

                                        {/* Orange Side Bars */}
                                        <div className="absolute left-0 top-[22%] bottom-[22%] w-[6px] bg-orange-500 rounded-full translate-x-[-50%]"></div>
                                        <div className="absolute right-0 top-[22%] bottom-[22%] w-[6px] bg-orange-500 rounded-full translate-x-[50%]"></div>

                                        {/* Outer dashed ring + Inner solid circle */}
                                        <div className="absolute -top-14 left-1/2 -translate-x-1/2">
                                                <div className="relative w-28 h-28 flex items-center justify-center">
                                                        {/* Dashed Ring */}
                                                        <div className="absolute inset-0 border-[3px] border-dashed border-orange-500 rounded-full animate-spin-slow"></div>
                                                        {/* White middle background */}
                                                        <div className="absolute inset-[2px] bg-white rounded-full"></div>
                                                        {/* Solid Orange Circle */}
                                                        <div className="relative w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl shadow-orange-100">
                                                                <IoBulbOutline className="w-12 h-12 md:w-14 md:h-14 lg:w-14 lg:h-14 text-white" />
                                                        </div>
                                                </div>
                                        </div>

                                        {/* Text Content */}
                                        {/* Heading (h2) style ko update kiya gaya hai */}
                                        <h2 className="lg:text-[44px] lg:leading-[65px] text-[28.93px] leading-[42.74px] font-medium mt-10 mb-2 text-[#222222]">Our Vision</h2>
                                        {/* Paragraph (p) style ko update kiya gaya hai */}
                                        <p className="text-[#707070] text-[12px] leading-[15.78px] md:text-[16px] md:leading-[22px] lg:text-[18px] lg:leading-[24px] px-4">
                                                To become India’s most trusted career-readiness platform, ensuring that
                                                every aspiring developer can bridge the gap between education and
                                                employment — and succeed in their very first job.
                                        </p>
                                </div>
                        </div>
                </section>
        );
};

export default MissionVisionCard;
