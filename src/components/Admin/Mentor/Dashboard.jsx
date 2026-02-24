import React, { useEffect, useState, useContext } from "react";
import {
  Users,
  BookOpen,
  Video,
  ClipboardList,
  CalendarDays,
  FileText,
  Presentation,
  StickyNote,
} from "lucide-react";

import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.getItem("userData"));
  const mentor = user || sessData;

  const mentorId = mentor?.id;
  const mentorName = mentor?.fullname || mentor?.name || "Mentor";

  const [users, setUsers] = useState([]);
  const [materialsCount, setMaterialsCount] = useState(0);
  const [feedback, setfeedback] = useState(0);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [recentMaterials, setRecentMaterials] = useState([]);
  const navigate = useNavigate();
  const materialIcon = (type) => {
    switch (type) {
      case "Video":
        return (
          <div className="bg-red-100 text-red-500 p-2 rounded-lg">
            <Video size={18} />
          </div>
        );
      case "Presentation":
        return (
          <div className="bg-orange-100 text-orange-500 p-2 rounded-lg">
            <Presentation size={18} />
          </div>
        );
      case "Notes":
        return (
          <div className="bg-yellow-100 text-yellow-600 p-2 rounded-lg">
            <StickyNote size={18} />
          </div>
        );
      default:
        return (
          <div className="bg-blue-100 text-blue-500 p-2 rounded-lg">
            <FileText size={18} />
          </div>
        );
    }
  };

  /*  USERS */
  const fetchUsers = async () => {
    try {
      const response = await API.post("/auth/users", {});
      setUsers(response.data.data || []);
    } catch (error) {
      console.error("Users Fetch Error", error);
    }
  };

  const totalStudents = users.filter((u) => u.role_id === 2).length;

  /*  LEARNING MATERIALS  */
  const fetchMaterials = async () => {
    try {
      const res = await API.post("/auth/learning_materials/list", {
        user_id: mentorId,
      });
      setMaterialsCount(res.data.data?.length || 0);

      const latest = (res.data.data || [])
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 4);
      setRecentMaterials(latest);
    } catch (error) {
      console.error("Materials Fetch Error", error);
    }
  };

    /*  LEARNING MATERIALS  */
  const fetchfeedback = async () => {
    try {
          const res = await API.post("/auth/student_evaluation-list");
          if (res.data.status) {
            setfeedback(res.data.data || []);
          }
        } catch (err) {
          console.error(err);
        }
      };

  /* UPCOMING SESSIONS  */
  const fetchSessions = async () => {
    try {
      const res = await API.post("/auth/online_session/list", {
        user_id: mentorId,
      });

      if (res.data.status) {
        const latestFour = res.data.data
          .filter((s) => s.session_status === "Scheduled")
          .sort(
            (a, b) =>
              new Date(a.session_date) - new Date(b.session_date)
          )
          .slice(0, 4);

        setUpcomingSessions(latestFour);
      }
    } catch (error) {
      console.error("Sessions Fetch Error", error);
    }
  };

  // useEffect(() => {
  //   fetchUsers();
  //   fetchMaterials();
  //   fetchSessions();
  //   fetchfeedback();
  // }, );
  useEffect(() => {
  Promise.all([
    fetchUsers(),
    fetchMaterials(),
    fetchSessions(),
    fetchfeedback(),
  ]);
}, []);



  return (
    <div className="min-h-screen bg-[#fffaf5] ">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            Welcome Back, <span className="text-orange-500">{mentorName}</span>
          </h1>
          <p className="text-gray-600 text-sm">
            Here’s what’s happening with your students today
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Active Students</p>
            <h2 className="text-3xl font-bold text-gray-800">{totalStudents}</h2>
          </div>
          <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
            <Users size={28} />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Learning Materials</p>
            <h2 className="text-3xl font-bold text-gray-800">{materialsCount}</h2>
          </div>
          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-xl">
            <BookOpen size={28} />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Upcoming Sessions</p>
            <h2 className="text-3xl font-bold text-gray-800">{upcomingSessions.length}</h2>
          </div>
          <div className="bg-pink-100 text-pink-600 p-3 rounded-xl">
            <Video size={28} />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">All Feedback Reviews</p>
            <h2 className="text-3xl font-bold text-gray-800">{feedback.length}</h2>
          </div>
          <div className="bg-green-100 text-green-600 p-3 rounded-xl">
            <ClipboardList size={28} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Upcoming Sessions */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <CalendarDays className="text-orange-500" /> Upcoming Sessions
            </h2>
            <button
              onClick={() => navigate("/admin/mentor/sessions")}
              className="text-orange-500 text-sm hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {upcomingSessions.length === 0 ? (
              <p className="text-gray-500 text-sm">No upcoming sessions</p>
            ) : (
              upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between bg-orange-50 hover:bg-orange-100 rounded-lg p-2 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-orange-500 text-white p-3 rounded-lg">
                      <Video size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{session.title}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(session.session_date).toLocaleDateString()} at{" "}
                        {session.session_time?.substring(0, 5)}
                      </p>
                    </div>
                  </div>

                  {session.meeting_link && (
                    <button
                      disabled={!session.meeting_link}
                      onClick={() => window.open(session.meeting_link, "_blank")}
                      className={`px-3 py-1.5 rounded-md text-sm transition
                        ${session.meeting_link
                          ? "bg-orange-500 hover:bg-orange-600 text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                    >
                      Join
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Materials */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <BookOpen className="text-orange-500" size={22} />
              Recent Materials
            </h2>
            <button
              onClick={() => navigate("/admin/mentor/materials")}
              className="text-orange-500 text-sm hover:underline"
            >
              View All
            </button>
          </div>

          {recentMaterials.length === 0 ? (
            <p className="text-gray-500 text-sm">No materials yet</p>
          ) : (
            <div className="space-y-4">
              {recentMaterials.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-center gap-3 p-2 rounded-lg transition
                    ${m.material_path ? "cursor-pointer hover:bg-orange-50" : "cursor-not-allowed opacity-60"}
                  `}
                  onClick={() => {
                    if (m.material_path) {
                      window.open(m.material_path, "_blank", "noopener,noreferrer");
                    }
                  }}
                >
                  {materialIcon(m.type)}

                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">
                      {m.title}
                    </p>
                    <p className="text-xs text-gray-500 lowercase">
                      {m.type}
                    </p>
                    {!m.material_path && (
                      <span className="text-[10px] text-red-400">No link</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;
