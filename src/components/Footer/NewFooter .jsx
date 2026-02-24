import React from "react";
import { Link } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { BiSolidPhoneCall } from "react-icons/bi";
import { MdArrowForwardIos } from "react-icons/md";

const NewFooter = () => {
  const socialIcons = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/buildupbootcamp", // Your Facebook Link
      path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
      viewBox: "0 0 24 24",
    },
    {
      name: "X",
      url: "https://twitter.com/buildupbootcamp", // Your X (Twitter) Link
      path: "M17.44 3H21l-7.56 8.67L22 21h-7.04l-4.6-5.53L5.3 21H2l8.1-9.3L2 3h7.04l4.16 5.03L17.44 3z",
      viewBox: "0 0 24 24",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/buildupbootcamp?igsh=MW01NGllcnVjbmh1Yg==",
      path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.148 3.227-1.669 4.771-4.919 4.919-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85C2.28 3.854 3.801 2.31 7.051 2.163c1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.948c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.667-.014 4.948-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948s-.014-3.667-.072-4.948C21.728 2.69 19.308.272 14.948.072 13.667.014 13.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z",
      viewBox: "0 0 24 24",
    },
    {
      name: "Youtube",
      url: "https://www.youtube.com/@buildupbootcamp", // Your YouTube Link
      path: "M21.58 7.19c-.23-.86-.9-1.52-1.76-1.76C18.25 5 12 5 12 5s-6.25 0-7.82.43c-.86.24-1.52.9-1.76 1.76C2 8.75 2 12 2 12s0 3.25.42 4.81c.24.86.9 1.52 1.76 1.76C5.75 19 12 19 12 19s6.25 0 7.82-.43c.86-.24 1.52-.9 1.76-1.76C22 15.25 22 12 22 12s0-3.25-.42-4.81zM9.5 14.5V9.5l4.5 2.5-4.5 2.5z",
      viewBox: "0 0 24 24",
    },
  ];

  return (
    <>
      <div className="bg-white">
        <footer className="text-[#707070] w-full z-50 bg-white px-5 md:px-12 lg:px-12 xl:px-[135px] border-t-2 border-gray-100">
          <div className="w-full mx-auto py-8 lg:py-12">
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-10 md:gap-6">

              {/* Logo Section */}
              <div className="text-left flex flex-col items-start">
                <img
                  src="/images/mainlogo.png"
                  alt="BuildUp Bootcamp Logo"
                  className="h-12 md:h-12 lg:h-14 object-contain mb-4"
                />
                <p className="text-[12px] md:text-[14px] lg:text-[14px] leading-[15px] lg:leading-[24px] mb-5">
                  India’s 1st Pre-Employment Corporate Training Program
                </p>

                {/* Social Icons */}
                <div className="flex space-x-3">
                  {socialIcons.map((icon, i) => (
                    <a
                      key={i}
                      href={icon.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox={icon.viewBox}
                      >
                        <path d={icon.path}></path>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links + Company */}
              <div className="grid grid-cols-2 gap-6 sm:gap-10 md:col-span-2">
                {/* Quick Links */}
                <div>
                  <h3 className="text-[#222222] text-[15px] font-medium mb-2">Quick Links</h3>
                  <ul className="space-y-2 text-[12px] md:text-[14px] lg:text-[14px]">
                    {[
                      { name: "Home", path: "" },
                      { name: "About Us", path: "/about-us" },
                      { name: "Our Program", path: "/our-program" },
                      { name: "Career", path: "/career" },
                      { name: "Contact Us", path: "/contact" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 hover:text-orange-500 transition">
                        <MdArrowForwardIos className="h-4 w-4 text-orange-500" />
                        <Link to={item.path}>{item.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h3 className="text-[#222222] text-[15px] font-medium mb-2">Company</h3>
                  <ul className="space-y-2 text-[12px] md:text-[14px] lg:text-[14px]">
                    {[
                      { name: "Privacy Policy", path: "/privacy" },
                      { name: "Terms & Conditions", path: "/terms" },
                      { name: "Return Policy", path: "/return" },
                      { name: "Payment Policy", path: "/paymentt" },
                      { name: "FAQ", path: "/faq" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 hover:text-orange-500 transition">
                        <MdArrowForwardIos className="h-4 w-4 text-orange-500" />
                        <Link to={item.path}>{item.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-[#222222] text-[15px] font-medium mb-2">Contact</h3>
                <ul className="space-y-1 text-[12px] md:text-[14px] lg:text-[14px]">

                  {/* Phone */}
                  <li>
                    <a
                      href="tel:+918810767726"
                      className="flex items-center gap-2 hover:text-orange-600 transition"
                    >
                      <BiSolidPhoneCall className="h-5 w-5 text-orange-500" />
                      <span>+91 8810767726</span>
                    </a>
                  </li>

                  {/* Email */}
                  <li>
                    <a
                      href="mailto:admin@buildupbootcamp.com"
                      className="flex items-center gap-2 hover:text-orange-600 transition"
                    >
                      <IoIosMail className="h-5 w-5 text-orange-500" />
                      <span>admin@buildupbootcamp.com</span>
                    </a>
                  </li>

                  {/* Location */}
                  <li>
                    <a
                      href="https://www.google.com/maps?q=Cyber+Heights,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 hover:text-orange-600 transition"
                    >
                      <FaLocationDot className="h-5 w-5 text-orange-500 mt-[2px]" />
                      <span>
                        Levana Cyber Heights, Vibhuti Khand, Gomti Nagar – Lucknow
                      </span>
                    </a>
                  </li>

                </ul>
              </div>
            </div>
          </div>
        </footer>

        {/* Copyright */}
        <div className="bg-orange-500 text-white text-center py-3">
          <p className="text-[12px] md:text-[12px] lg:text-[12px]">
            @ buildupbootcamp 2025 All Rights Reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default NewFooter;
