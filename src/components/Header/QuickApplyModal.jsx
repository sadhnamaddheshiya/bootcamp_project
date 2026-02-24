import React from "react";
import { HiMiniPhone } from "react-icons/hi2";
import { IoMailSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";

/** ---------- Program Card Component ---------- **/
const ProgramCard = ({ title, desc1, desc2, imgSrc }) => (
  <div className="flex items-center gap-4 sm:gap-6 w-full">
    <img
      src={imgSrc}
      alt={title}
      className="xl:w-40 xl:h-36 h-26 w-26 object-cover rounded-lg flex-shrink-0"
      onError={(e) => {
        e.target.src =
          "https://placehold.co/144x144/e2e8f0/94a3b8?text=Image";
      }}
    />
    <div className="flex flex-col text-left">
      <h3 className="text-base md:text-lg lg:text-xl xl:text-[24px] xl:leading-[32px] font-medium text-gray-800">{title}</h3>
      <p className="text-sm md:text-sm lg:text-base xl:text-[18px] xl:leading-[26px] font-medium text-gray-600">{desc1}</p>
      <p className="text-xs md:text-sm lg:text-base xl:text-[16px] xl:leading-[26px] text-gray-600">{desc2}</p>
    </div>
  </div>
);

/** ---------- Contact Item Component ---------- **/
const ContactItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    {/* <div className="">{icon}</div> */}
    <div><div className="flex items-center gap-2">
  {icon}
  <p className="text-sm md:text-base lg:text-base xl:text-[16px] xl:leading-[26px] font-medium text-gray-800">
    {label}
  </p>
</div>

      <p className="text-sm md:text-base lg:text-base xl:text-[16px] xl:leading-[26px] text-gray-700">{value}</p></div><div>
    </div>
  </div>
);


/** ---------- Main Component ---------- **/
const QuickApplyModal = ({ onClose }) => {
    const navigate = useNavigate();
  // const [isModalOpen, setIsModalOpen] = useState(true);

  const cardData = [
    {
      title: "Online",
      desc1: "Pre-Employment Corporate Training Program",
      desc2: "Work like a remote developer in a real corporate setup",
      imgSrc: "/src/assets/images/Online.png",
    },
    {
      title: "Offline",
      desc1: "Pre-Employment Corporate Training Program",
      desc2: "Full corporate immersion – experience the office culture.",
      imgSrc: "/src/assets/images/Offline.png",
    },
    {
      title: "Hybrid",
      desc1: "Pre-Employment Corporate Training Program",
      desc2: "Best of both worlds – flexibility of online + exposure of offline.",
      imgSrc: "/src/assets/images/Hybrid.png",
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-900 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 "
        >
          <div
            className="relative bg-white rounded-2xl shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 lg:p-10">
             {/* close button */}
                    <div
                      onClick={onClose}
                      className="absolute top-3 right-3 md:top-6 md:right-6 cursor-pointer z-10"
                    >
                      <IoMdClose className="text-orange-600 block md:hidden h-7 w-7 border rounded active:bg-orange-500 active:text-white" />
                      <button className="hidden md:flex items-center gap-1 px-3 py-1 text-orange-600 bg-white rounded transition">
                        <IoMdClose className="h-8 w-8" />
                      </button>
                    </div>
            {/* <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-gray-400 hover:text-gray-700 w-8 h-8 flex items-center justify-center rounded-full transition-colors z-10"
              aria-label="Close modal"
            >
              <IoMdClose />
            </button> */}

            {/* Header */}
            <div className="mb-4 xl:mb-12">
              <h1 className="text-2xl md:text-4xl lg:text-4xl xl:text-[44px] xl:leading-[32px] font-medium text-gray-900">
                What’s Inside the Program
              </h1>
              <p className="text-sm md:text-base lg:text-base xl:text-[18px] xl:leading-[26px] text-gray-600 mt-3">
                Choose how you want to experience the corporate journey
              </p>
            </div>

            {/* Layout (Responsive) */}
            <div className="flex flex-col gap-4 xl:gap-8 lg:grid lg:grid-cols-2 lg:gap-x-2 lg:gap-y-12">
              {/* Left Column */}
              <div className="flex flex-col gap-4 xl:gap-8">
                <ProgramCard {...cardData[0]} />
                <ProgramCard {...cardData[1]} />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-4 xl:gap-8">
                <ProgramCard {...cardData[2]} />

                {/* Contact Info */}
                <div className="flex flex-col gap-4 xl:gap-8">
                  <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row gap-4">
                    <ContactItem
                      icon={
                        <HiMiniPhone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      }
                      label="Phone Number"
                      value="+91 8810767726"
                    />
                    <ContactItem
                      icon={
                        <IoMailSharp className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      }
                      label="Email ID"
                      value="admin@buildupbootcamp.com"
                    />
                  </div>
            <button
              onClick={() => {
                navigate("/registration");
                onClose();
              }}
              className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-700 transition w-full text-sm sm:text-base md:text-lg font-medium"
            >
              Register Now
            </button>
                  {/* <button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold py-4 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2">
                    Contact Us
                  </button> */}
                </div>
              </div>
            </div>
          </div>
          </div>
          </div>
      );
    };

export default QuickApplyModal;