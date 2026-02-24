// ====================== Dashboard.jsx ======================
import React, { useEffect, useState } from "react";
import { Calendar, ClipboardList, FileText } from "lucide-react";
import API from "../../../api";

// Student Dashboard Component
const Dashboard = () => {
  let sessData;
  if (sessionStorage.length > 0) {
    sessData = JSON.parse(sessionStorage.userData);
  }

const [tasks, setTasks] = useState([]);
const [publicSessions, setPublicSessions] = useState([]);

useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      // 🔹 parallel API calls (FAST)
      const [tasksRes, sessionsRes] = await Promise.all([
        API.post("/project/getTasks", { student_id: sessData.id }),
        API.post("/auth/public-upcoming-sessions")
      ]);

      // 🔹 tasks
      if (tasksRes?.data?.data) {
        setTasks(tasksRes.data.data);
      }

      // 🔹 sessions
      if (sessionsRes?.data?.status) {
        setPublicSessions(sessionsRes.data.data);
      }

    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
    }
  };

  fetchDashboardData();
}, [sessData.id]);
// helper (already bana hua hoga)
  const isWithinNextWeek = (sessionDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 999);

  const sDate = new Date(sessionDate);

  return sDate >= today && sDate <= nextWeek;
};
const upcomingWeekSessions = publicSessions.filter((s) =>
  isWithinNextWeek(s.session_date)
);



  //   useEffect(() => {
  //     async function fetchTasks() {
  //       const tasksData = await API.post("/project/getTasks", {
  //         student_id: sessData.id,
  //       });
  //       setTasks(tasksData.data.data);
  //     }
  //     fetchTasks();
  //   }, []);
      

  //   useEffect(() => {
  //   async function fetchPublicSessions() {
  //     try {
  //       const res = await API.post(
  //         "/auth/public-upcoming-sessions"
  //       );

  //       if (res.data.status) {
  //         setPublicSessions(res.data.data);
  //       }
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   }

  //   fetchPublicSessions();
  // }, []);

  const projectIds = [...new Set(tasks.map((t) => t.project_id))];
  const pending_tasks = tasks.filter((t) => t.stage === "Pending").length;


  function getWeeksBetweenDates(dateA, dateB) {
    const d1 = new Date(dateA);
    const d2 = new Date(dateB);
    const diffInMilliseconds = Math.abs(d2.getTime() - d1.getTime());
    const millisecondsInAWeek = 1000 * 60 * 60 * 24 * 7;
    const numberOfWeeks = diffInMilliseconds / millisecondsInAWeek;
    return numberOfWeeks;
  }

  const total_weeks = getWeeksBetweenDates(sessData.joining_date, new Date());

  return (
    <div className="w-full bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8 animate-fadeIn">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 animate-fadeIn">
        Student Dashboard
      </h1>
      <p className="text-gray-600 mb-6 animate-fadeIn delay-200">
        Here’s your learning progress and upcoming activities
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 mb-6">
        <div
          className="bg-white rounded-xl shadow p-5 flex items-center gap-4 
                        hover:shadow-md cursor-pointer transition-transform duration-200 hover:scale-105 animate-fadeIn"
        >
          <ClipboardList className="text-blue-500 w-10 h-10 animate-pulse" />
          <div>
            <h3 className="text-2xl font-semibold">{projectIds.length}</h3>
            <p className="text-gray-500">Assigned Projects</p>
          </div>
        </div>

        <div
          className="bg-white rounded-xl shadow p-5 flex items-center gap-4 
                        hover:shadow-md cursor-pointer transition-transform duration-200 hover:scale-105 animate-fadeIn delay-200"
        >
          <FileText className="text-purple-500 w-10 h-10 animate-pulse" />
          <div>
            <h3 className="text-2xl font-semibold">{pending_tasks}</h3>
            <p className="text-gray-500">Pending Tasks</p>
          </div>
        </div>
        <div
          className="bg-white rounded-xl shadow p-5 flex items-center gap-4 
                        hover:shadow-md cursor-pointer transition-transform duration-200 hover:scale-105 animate-fadeIn"
        >
          <ClipboardList className="text-blue-500 w-10 h-10 animate-pulse" />
          <div>
            <h3 className="text-2xl font-semibold">{projectIds.length}</h3>
            <p className="text-gray-500">Overall Performance</p>
          </div>
        </div>
        <div
          className="bg-white rounded-xl shadow p-5 flex items-center gap-4 
                        hover:shadow-md cursor-pointer transition-transform duration-200 hover:scale-105 animate-fadeIn"
        >
          <ClipboardList className="text-blue-500 w-10 h-10 animate-pulse" />
          <div>
            <h3 className="text-2xl font-semibold">{projectIds.length}</h3>
            <p className="text-gray-500">Attendance percentage</p>
          </div>
        </div>
      </div>

      {/* Course Progress Section */}
      <div className="bg-white rounded-xl shadow p-6 mb-6 animate-fadeIn delay-300 relative">
        <h2 className="text-lg font-semibold mb-1">
          {sessData.courses && sessData.courses.title}
        </h2>
        
        <div className="text-gray-600 mb-6">
          {sessData.courses && sessData.courses.description && (
                            <ul className=" list-disc list-inside text-base text-gray-700">
                                {sessData.courses && sessData.courses.description
                                .split(/\r?\n|\. /)
                                .map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                            )}
          {/* {sessData.courses && sessData.courses.description} */}
        </div>

        {sessData.courses && sessData.courses.courses_weekly_schedule && (
          <CourseCarousel
            weeks={sessData.courses.courses_weekly_schedule}
            total_weeks={total_weeks}
          />
        )}
      </div>

      {/* Recent Activity + Deadlines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition duration-200 animate-fadeIn">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-600 cursor-pointer transition-colors duration-200">
              <span className="text-orange-500">●</span> New assignment:{" "}
              <span className="font-medium">
                Build a Personal Portfolio Website
              </span>
              <p className="text-gray-500 text-xs">Due: Dec 28, 2024</p>
            </li>
            <li className="hover:text-orange-600 cursor-pointer transition-colors duration-200">
              <span className="text-orange-500">●</span> New assignment:{" "}
              <span className="font-medium">
                React Todo App with State Management
              </span>
              <p className="text-gray-500 text-xs">Due: Dec 30, 2024</p>
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors duration-200">
              <span className="text-orange-500">●</span> Submitted:{" "}
              <span className="font-medium">
                User Research & Persona Development
              </span>
              <p className="text-blue-500 text-xs">Awaiting grade</p>
            </li>
          </ul>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition duration-200 animate-fadeIn delay-200">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-orange-500" /> Upcoming Sessions
          </h2>
          <ul className="space-y-3 text-sm">

            {upcomingWeekSessions.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  No sessions in the next 7 days
                </p>
              ) : (
                upcomingWeekSessions.map((s) => (
                  <li
                    key={s.id}
                    className="flex justify-between items-center bg-orange-50 p-2 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                         Live Session: {s.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(s.session_date).toDateString()} at{" "}
                        {s.session_time?.substring(0, 5)}
                      </p>
                    </div>

                    {s.meeting_link && (
                      <button
                        onClick={() => window.open(s.meeting_link, "_blank")}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-md text-xs"
                      >
                        Join
                      </button>
                    )}
                  </li>
                ))
              )}
          </ul>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// ====================== CourseCarousel (Enhanced Design) ======================
const CourseCarousel = ({ weeks, total_weeks }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Adjust number of visible cards by screen width
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else if (window.innerWidth < 1280) setCardsPerView(3);
      else setCardsPerView(3);
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const visibleCards = weeks.slice(startIndex, startIndex + cardsPerView);

  const handleNext = () => {
    if (startIndex + cardsPerView < weeks.length)
      setStartIndex(startIndex + cardsPerView);
  };

  const handlePrev = () => {
    if (startIndex - cardsPerView >= 0)
      setStartIndex(startIndex - cardsPerView);
  };

  return (
    <div className="relative flex items-center justify-center mt-6 w-full">
      {/* Left Arrow */}
      {/* <button
        onClick={handlePrev}
        disabled={startIndex === 0}
        className={`absolute left-2 sm:left-4 md:left-6 
          p-2 sm:p-3 md:p-4 rounded-full shadow-lg transition-all duration-200 z-10
          ${
            startIndex === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-110"
          }`}
      >
        <span className="text-xl sm:text-2xl font-bold leading-none">‹</span>
      </button> */}

      {/* Cards Wrapper */}
      <div
        className="flex space-x-4 sm:space-x-6 overflow-hidden w-full justify-center 
                   px-6 sm:px-10 md:px-4 lg:px-20 transition-transform duration-500"
      >
        {visibleCards.map((cws) => {
          let status = "";
          let circleStyle = "";
          let textColor = "";

          if (total_weeks >= cws.week) {
            status = "Completed";
            circleStyle = "bg-orange-500 text-white";
            textColor = "text-orange-600";
          } else if (total_weeks + 1 === cws.week) {
            status = "In Progress";
            circleStyle = "border-4 border-orange-400 text-orange-500";
            textColor = "text-orange-500";
          } else {
            status = "Upcoming";
            circleStyle = "border-2 border-gray-300 text-gray-500";
            textColor = "text-gray-500";
          }

          return (
            <div
                    key={cws.id}
                    className="group bg-gradient-to-br from-white to-orange-50 rounded-3xl shadow-sm 
                              p-5 sm:p-6 md:p-5 w-[95%] sm:w-[52%] md:w-[36%] lg:w-[30%]  // <-- width yahan badhao
                              flex flex-col items-center justify-between border border-gray-200
                              hover:shadow-2xl hover:-translate-y-2 hover:border-orange-400 
                              transition-all duration-300 ease-in-out"
                  >
              <div
                className={`relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center 
                            rounded-full font-bold text-lg sm:text-xl ${circleStyle}
                            shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {cws.week}
                <span className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-30 bg-orange-400 transition duration-300"></span>
              </div>

              <p className="text-base sm:text-lg font-semibold mt-4 text-gray-800">
                Week {cws.week}
              </p>

              <p className={`text-xs sm:text-sm font-medium mt-1 ${textColor}`}>
                {status}
              </p>

              <p className="text-gray-600 text-center text-xs sm:text-sm mt-4 leading-relaxed px-1 sm:px-2">
                {cws.description}
              </p>

              <div className="w-full mt-4 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    status === "Completed"
                      ? "bg-orange-400 w-full"
                      : status === "In Progress"
                      ? "bg-orange-400 w-1/2"
                      : "bg-gray-300 w-0"
                  }`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Arrow */}
      {/* <button
        onClick={handleNext}
        disabled={startIndex + cardsPerView >= weeks.length}
        className={`absolute right-2 sm:right-4 md:right-6 
          p-2 sm:p-3 md:p-4 rounded-full shadow-lg transition-all duration-200 z-10
          ${
            startIndex + cardsPerView >= weeks.length
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-110"
          }`}
      >
        <span className="text-xl sm:text-2xl font-bold leading-none">›</span>
      </button> */}
    </div>
  );
};
