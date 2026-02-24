import React, { useState, useEffect, useContext } from "react";
import {
  Video,
  Calendar,
  Clock,
  Edit,
  Trash2,
  PlusCircle,
  ExternalLink,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";
import SessionForm from "./SessionForm";

const Sessions = () => {
  const { user } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.getItem("userData"));
  const mentorId = user?.id || sessData?.id;

  const [sessions, setSessions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentSession, setCurrentSession] = useState(null);


  const statusColorMap = {
    Scheduled: "bg-blue-100 text-blue-600",
    Ongoing: "bg-orange-100 text-orange-600",
    Completed: "bg-green-100 text-green-600",
    Cancelled: "bg-red-100 text-red-600",
  };

  const formatTime = (time) => (time ? time.substring(0, 5) : "");
  const formatDate = (date) => {
    if (!date) return "";
    return date.substring(0, 10);
  };


  const fetchCourses = async () => {
    try {
      const res = await API.post("/content/courses", {});
      if (res?.data?.status) setCourses(res.data.data || []);
    } catch {
      toast.error("Failed to fetch courses");
    }
  };

  const loadSessions = async () => {
    if (!mentorId) return;
    setLoading(true);
    try {
      const res = await API.post("/auth/online_session/list", {
        user_id: mentorId,
      });
      if (res?.data?.status) setSessions(res.data.data || []);
    } catch {
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
    loadSessions();
  }, [mentorId]);


  const openAddModal = () => {
    setCurrentSession(null);
    setShowModal(true);
  };

  const openEditModal = (s) => {
    setCurrentSession({
      ...s,
      session_time: formatTime(s.session_time),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this session?")) return;
    try {
      const res = await API.post("/auth/online_session/delete", { id });
      if (res?.data?.status) {
        toast.success("Session deleted");
        loadSessions();
      }
    } catch {
      toast.error("Delete failed");
    }
  };


  return (
    <div className="  min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Online Sessions</h1>
          <p className="text-gray-600">Schedule and manage live classes</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          <PlusCircle size={18} /> Schedule New Session
        </button>
      </div>

      {/* Sessions Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {loading ? (
          <p>Loading...</p>
        ) : sessions.length === 0 ? (
          <p className="text-gray-500">No sessions found</p>
        ) : (
          sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl p-6 shadow hover:shadow-lg flex flex-col gap-4"
            >
              {/* Top */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <Video className="text-orange-500" />
                  </div>
                    <span
                      className={`text-sm px-4 py-2 rounded-lg font-medium ${
                        statusColorMap[s.session_status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {s.session_status}
                    </span>

                </div>

                <div className="flex gap-3">
                  <Edit
                    size={18}
                    className="cursor-pointer text-gray-500 hover:text-orange-600"
                    onClick={() => openEditModal(s)}
                  />
                  <Trash2
                    size={18}
                    className="cursor-pointer text-gray-500 hover:text-red-500"
                    onClick={() => handleDelete(s.id)}
                  />
                </div>
              </div>

              {/* Content */}
              <h2 className="font-semibold text-lg">{s.title}</h2>
              <p className="text-sm text-gray-600">{s.description}</p>

              <div className="flex gap-6 text-sm text-gray-700">
                <div className="flex items-center gap-1">
                  <Calendar size={14} className="text-orange-500" />
                  {formatDate(s.session_date)}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-orange-500" />
                  {formatTime(s.session_time)}
                </div>
              </div>

              <p className="text-sm">
                <strong>Duration:</strong> {s.duration || 0} mins
              </p>

              <p className="text-sm">
                <strong>Course:</strong>{" "}
                {courses.find((c) => c.id === s.course_id)?.category || "N/A"}
              </p>

                <p className="text-sm flex items-center gap-1">
                  <Users size={20} />
                  {s.attendees || 0}
                    <span>Attendees</span>
                </p>


              {/* Button */}
              {s.meeting_link && (
                <a
                  href={s.meeting_link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex justify-center items-center gap-2 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
                >
                  <ExternalLink size={16} />
                  Join Session
                </a>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <SessionForm
          formData={currentSession}
          closeModal={() => setShowModal(false)}
          refreshSessions={loadSessions}
        />
      )}
    </div>
  );
};

export default Sessions;
