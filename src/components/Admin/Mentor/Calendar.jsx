import React, { useEffect, useState, useContext } from "react";
import dayjs from "dayjs";
import { CalendarDays, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"; // Added Chevron icons for better UX
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";

const Calendar = () => {
  const { user } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.getItem("userData"));
  const mentor = user || sessData;
  const mentorId = mentor?.id;

  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [sessions, setSessions] = useState([]);

  const today = dayjs();

  /* Fetch sessions from backend */
  const fetchSessions = async () => {
    if (!mentorId) return;
    try {
      const res = await API.post("/auth/online_session/list", { user_id: mentorId });
      if (res.data.status) {
        setSessions(res.data.data || []);
      }
    } catch (error) {
      console.error("Sessions Fetch Error:", error);
    }
  };

  // useEffect(() => {
  //   fetchSessions();
  // }, [mentorId]);

    useEffect(() => {
      Promise.all([
        fetchSessions(),
      ]);
    }, [mentorId]);


  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");

  const startDayIndex = startOfMonth.day(); 
  const totalDays = endOfMonth.date();

  const daysArray = [];
  for (let i = 0; i < startDayIndex; i++) daysArray.push(null);
  for (let i = 1; i <= totalDays; i++) daysArray.push(i);

  const handlePrevMonth = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const handleNextMonth = () => setCurrentMonth(currentMonth.add(1, "month"));

  const formattedSelectedDate = selectedDate.format("YYYY-MM-DD");
  const todaySessions = sessions.filter(s =>
    dayjs(s.session_date).isSame(selectedDate, "day")
  );

  const totalSessions = sessions.length;
  const thisMonthSessions = sessions.filter(s => dayjs(s.session_date).isSame(currentMonth, "month")).length;
  const upcomingSessions = sessions.filter(s => dayjs(s.session_date).isAfter(today)).length;

  /* Open meeting link */
  const openLink = (link) => {
    if (!link) return;
    const finalLink = link.startsWith("http://") || link.startsWith("https://") ? link : `https://${link}`;
    window.open(finalLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#fff9f4] flex flex-col md:flex-row gap-4"> 

      <div className="flex-1 bg-white">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Session Calendar</h1>
        <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">View and manage your scheduled sessions</p>


        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg md:text-xl font-semibold">{currentMonth.format("MMMM YYYY")}</h2>
          <div className="flex gap-2">
            <button 
                onClick={handlePrevMonth} 
                className="p-2 rounded-full border hover:bg-gray-100 transition-colors"
                aria-label="Previous Month"
            >
                <ChevronLeft size={18} />
            </button>
            <button 
                onClick={handleNextMonth} 
                className="p-2 rounded-full border hover:bg-gray-100 transition-colors"
                aria-label="Next Month"
            >
                <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Calendar Grid - Day Names */}
        <div className="grid grid-cols-7 text-center font-medium text-gray-600 mb-1 text-xs md:text-sm">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        {/* Calendar Grid - Dates */}
        <div className="grid grid-cols-7 border-t border-l">
          {daysArray.map((day, index) => {
            const currentDate = day ? currentMonth.date(day).format("YYYY-MM-DD") : null;
            const isToday = currentDate === today.format("YYYY-MM-DD");
            const isSelected = currentDate === formattedSelectedDate;
            const hasSession = sessions.some(s =>
              dayjs(s.session_date).isSame(currentDate, "day")
            );
            return (
              <div
                key={index}
                className={`h-12 md:h-20 border-r border-b flex flex-col justify-center items-center cursor-pointer transition-all
                  ${day ? "bg-white" : "bg-gray-100"}
                  ${isToday ? "border-2 border-orange-500" : ""}
                  ${isSelected ? "bg-orange-100 border-orange-300" : ""}
                  ${hasSession ? "text-orange-600 font-bold" : "text-gray-700"}
                  hover:bg-gray-50
                `}
                onClick={() => day && setSelectedDate(currentMonth.date(day))}
              >
                {day && (
                    <>
                        <span className="text-sm font-semibold">{day}</span>
                        <div className={`mt-0.5 w-1.5 h-1.5 rounded-full ${hasSession ? 'bg-orange-600' : ''}`}></div>
                    </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full md:w-[300px] flex flex-col gap-4 flex-shrink-0">
        
        {/* Selected Day/Session List */}
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-semibold text-gray-800 flex items-center gap-1">
              <CalendarDays size={16} className="text-orange-500" />
              {selectedDate.format("MMMM D, YYYY")}
            </p>
            <button 
                onClick={() => setSelectedDate(today)} 
                className="bg-orange-600 text-white text-xs px-3 py-1 rounded-md hover:bg-orange-700 transition-colors"
            >
              Today
            </button>
          </div>

          {todaySessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 md:py-10 text-gray-400">
              <CalendarIcon size={32} />
              <p className="mt-2 text-sm">No sessions scheduled</p>
            </div>
          ) : (
            <ul className="space-y-2 max-h-48 md:max-h-96 overflow-y-auto">
              {todaySessions.map((s, i) => (
                <li
                  key={i}
                  onClick={() => openLink(s.meeting_link)}
                  className="p-3 bg-orange-50 border border-orange-200 rounded-lg text-sm text-gray-800 cursor-pointer hover:bg-orange-100 transition-shadow duration-150 shadow-sm hover:shadow-md"
                >
                  <p className="font-medium truncate">{s.title}</p>
                  <p className="text-xs text-gray-500 mt-1">
                     {dayjs(s.session_date).format("h:mm A")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick Stats */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold text-gray-900 mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Total Sessions</span>
              <span className="font-semibold">{totalSessions}</span>
            </p>
            <p className="flex justify-between">
              <span>This Month</span>
              <span className="font-semibold text-orange-600">{thisMonthSessions}</span>
            </p>
            <p className="flex justify-between">
              <span>Upcoming</span>
              <span className="font-semibold text-green-600">{upcomingSessions}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;