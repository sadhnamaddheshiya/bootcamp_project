import React, { useEffect, useState } from "react";
import { RiComputerLine } from "react-icons/ri";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { toast } from "react-toastify";
import API from "../../api";

const OnlineProgramCard = () => {
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOnlineCourse = async () => {
    try {
      const res = await API.post("/content/courses");

      if (res.data.status) {
        const onlineCourse = res.data.data.find(
          (course) =>
            course.course_status === "Internship" &&
            course.mode === "Online"
        );

        if (!onlineCourse) {
          toast.error("Online course not found");
          return;
        }

        setProgram({
          id: onlineCourse.id,
          mode: onlineCourse.mode,
          heading: onlineCourse.heading,
          title: onlineCourse.title,
          features: onlineCourse.description
            ? onlineCourse.description
                .split(/\r?\n|\. /)
                .map((line) => line.trim())
                .filter((line) => line.length > 0)
            : [],
          price: onlineCourse.fee,
        });
      }
    } catch (error) {
      toast.error("Failed to load course");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOnlineCourse();
  }, []);

  const enrollNow = () => {
    localStorage.setItem("selectedMode", program.mode);
    localStorage.setItem("selectedCourseId", program.id);
    window.location = "/internship-register";
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!program) return null;

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-xl mx-auto">
        <div className="relative flex flex-col p-6 border border-gray-200 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all">

          {/* Popular Tag */}
          <span className="absolute top-4 right-4 text-orange-500 bg-orange-50 text-sm font-medium py-1 px-3 rounded-full">
            Popular
          </span>

          {/* Icon + Mode */}
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-100 rounded-lg text-orange-500">
              <RiComputerLine className="h-6 w-6" />
            </div>
            <h3 className="p-1 bg-orange-100 rounded-lg text-orange-500 text-sm font-semibold ">
              Online 1-Month Program
            </h3>
          </div>

          {/* Heading */}
          <p className="font-bold text-gray-800 mb-4 text-2xl">{program.heading}</p>

          {/* Title */}
          <p className="font-medium text-gray-600 mb-4 text-lg">
            {program.title}
          </p>

          {/* Features */}
          <ul className="space-y-3 mb-6">
            {program.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-gray-600"
              >
                <IoMdCheckmarkCircleOutline
                  className="text-green-600 h-6 w-6 min-w-[24px] flex-shrink-0 mt-1"
                />

                <span className="flex-1 leading-relaxed break-words">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* Price */}
          <div className="border-t border-gray-200 pt-4 mt-auto">
            <p className="text-gray-600">Program Fee</p>
            <p className="text-xl font-semibold text-gray-800 mb-4">
              ₹{program.price}/- <span className="text-sm">+ GST</span>
            </p>
            <button
              onClick={enrollNow}
              className="w-full py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition"
            >
              Internship Register
            </button>
            <p className="mt-2 text-gray-600 text-sm ">One Time Payment. No hidden fees</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineProgramCard;
