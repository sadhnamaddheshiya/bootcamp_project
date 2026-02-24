import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DropdownCard from "./Dropdown";
import { FaRegCircleUser } from "react-icons/fa6";
import { Bars3BottomRightIcon } from "@heroicons/react/24/outline";
import QuickApplyModal from "./QuickApplyModal";
import { X } from "lucide-react";

const NewHeader = ({ onSignupClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [quickDropdownOpen, setQuickDropdownOpen] = useState(false);
  const [isDDOpen, setIsDDOpen] = useState(false);
  const location = useLocation();

  let sessUser = {};
  if (sessionStorage.length > 0) {
    sessUser = JSON.parse(sessionStorage.userData);
  }

  const handleSignupClick = () => onSignupClick?.();

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="fixed top-0 left-0 w-full z-[100] bg-white border-b border-gray-200 shadow-sm">
        <div
          className="w-full mx-auto h-[90px] flex items-center justify-between 
                     px-5 sm:px-8 md:px-12 lg:px-[135px] py-[25px] 
                     transition-all duration-300"
        >
          {/* ---------- LEFT SECTION ---------- */}
          <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
            <Link to="/" className="flex-shrink-0">
              <img
                  src="/images/mainlogo.png"
                  alt="Logo"
                  className="h-10 sm:h-12 md:h-14 lg:h-[60px] object-contain"
                />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-gray-800">
              <div className="relative">
                <button
                  onClick={() => setQuickModalOpen(!quickModalOpen)}
                  className="flex items-center cursor-pointer text-gray-800 gap-1 
                             border border-gray-400 rounded px-3 py-2 
                             hover:bg-gray-100 transition text-sm md:text-base"
                >
                  Quick Apply
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      quickModalOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {quickModalOpen && (
                  <QuickApplyModal onClose={() => setQuickModalOpen(false)} />
                )}
              </div>

              {["Our Program", "About Us"].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase().replace(/\s/g, "-")}`}
                  className="relative text-gray-800 hover:text-orange-500 
                             after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                             after:bg-orange-500 after:transition-all hover:after:w-full 
                             text-sm md:text-base lg:text-lg"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* ---------- RIGHT SECTION ---------- */}
          {!sessUser.application_number ? (
            <div className="hidden md:flex items-center gap-4 font-medium">
              {/* Login Button */}
              <button
                onClick={handleSignupClick}
                className="relative h-10 md:h-11 w-[100px] md:w-[120px] rounded-lg group [perspective:1000px]"
              >
                {/* FRONT FACE */}
                <span
                  className="absolute inset-0 flex items-center justify-center text-gray-800 border border-gray-400 rounded-lg bg-white text-sm md:text-base 
      transition-transform duration-500 [transform-style:preserve-3d] [backface-visibility:hidden] 
      group-hover:[transform:rotateY(180deg)]"
                >
                  Login
                </span>

                {/* BACK FACE */}
                <span
                  className="absolute inset-0 flex items-center justify-center border border-gray-400 rounded-lg bg-orange-500 text-white text-sm md:text-base shadow-md 
      transition-transform duration-500 [transform:rotateY(180deg)] [transform-style:preserve-3d] [backface-visibility:hidden] 
      group-hover:[transform:rotateY(0deg)]"
                >
                  🚀 Go
                </span>
              </button>

              {/* Mentor Button */}
            <Link
              to="/career"
              onClick={() => setIsOpen(false)}
                className="border text-gray-800 border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-100 transition text-sm md:text-base">
                  Apply as Mentor
              </Link>
            </div>
          ) : (
            <div className="relative text-black text-xl md:text-2xl">
              <FaRegCircleUser
                onClick={() => setIsDDOpen((prev) => !prev)}
                className="cursor-pointer"
              />
              {isDDOpen && <DropdownCard setIsDDOpen={setIsDDOpen} />}
            </div>
          )}

          {/* ---------- MOBILE MENU ICONS ---------- */}
          <div className="flex md:hidden items-center gap-2">
            {!sessUser.application_number && (
              <button
                onClick={() => setQuickDropdownOpen(!quickDropdownOpen)}
                className="flex items-center text-gray-800 gap-1 border border-gray-400 rounded-md px-2 py-2 hover:bg-gray-100 text-sm transition"
              >
                Quick Apply
                <svg
                  className={`w-4 h-4 transition-transform ${
                    quickDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            )}
            <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
              {!isOpen ? (
                <Bars3BottomRightIcon className="h-7 w-7" />
              ) : (
                <X className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed top-[90px] right-0 w-full bg-white z-[99] transition-transform duration-300 transform md:hidden shadow-md ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex flex-col gap-5 px-5 sm:px-8 pt-6 pb-6">
          <Link
            to="/our-program"
            onClick={() => setIsOpen(false)}
            className="text-base sm:text-lg font-medium text-gray-800 hover:text-orange-500 transition"
          >
            Our Program
          </Link>
          <Link
            to="/about-us"
            onClick={() => setIsOpen(false)}
            className="text-base sm:text-lg font-medium text-gray-800 hover:text-orange-500 transition"
          >
            About Us
          </Link>
        </nav>
        <div className="mt-2 px-5 flex flex-col gap-4 pb-4">
          <button
            onClick={() => {
              handleSignupClick();
              setIsOpen(false);
            }}
            className="w-full border border-gray-400 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-base sm:text-lg"
          >
            Login
          </button>
            <Link
              to="/career"
              onClick={() => setIsOpen(false)}
           className="w-full border border-gray-400 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-base sm:text-lg text-center">
            Apply as Mentor
          </Link>
        </div>
      </div>

      {/* ================= MOBILE QUICK APPLY MODAL ================= */}
      {quickDropdownOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black bg-opacity-40 p-4 sm:p-6 md:p-8">
          <QuickApplyModal
            onClose={() => setQuickDropdownOpen(false)}
            className="w-full max-w-[1170px] bg-white rounded-xl shadow-lg p-6 sm:p-8 md:p-10"
          />
        </div>
      )}
    </>
  );
};

export default NewHeader;
