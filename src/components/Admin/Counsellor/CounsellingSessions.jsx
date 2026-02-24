import React, { useEffect, useState } from "react";
import { Plus, Clock, Edit2, Trash2, Search } from "lucide-react";
import ScheduleSessionForm from "./ScheduleSessionForm";
import API from "../../../api";
import { toast } from "react-toastify";

const statusName = {
  1: "Scheduled",
  2: "Completed",
  3: "Missed",
  4: "Cancelled",
};

const statusColors = {
  1: "bg-orange-100 text-orange-700",
  2: "bg-green-100 text-green-700",
  3: "bg-red-100 text-red-700",
  4: "bg-gray-100 text-gray-700",
};

const Counselling = () => {
  const [showForm, setShowForm] = useState(false);
  const [sessionsData, setSessionsData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [activeStatus, setActiveStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");


  const fetchSessions = async () => {
    try {
      const res = await API.post("/auth/counselling-list");
      if (res.data.status) {
        setSessionsData(res.data.data || []);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    Promise.all([
    fetchSessions(),
    ]);
  }, []);

  const handleEdit = (data) => {
    setEditData(data);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const res = await API.post("/auth/counselling-delete", { id });
      if (res.data.status) {
        toast.success("Deleted successfully!");
        fetchSessions();
      } else toast.error(res.data.message);
    } catch {
      toast.error("Failed to delete!");
    }
  };

const formatDate = (date) =>
  date ? date.substring(0, 10).split("-").reverse().join("/") : "-";

const formatTime = (time) =>
  time ? time.substring(11, 16) : "-";


  // const filteredData =
  //   activeStatus === "all"
  //     ? sessionsData
  //     : sessionsData.filter(
  //         (s) => s.counselling_status === String(activeStatus)
  //       );

const filteredData = sessionsData.filter((s) => {
  const matchesStatus =
    activeStatus === "all" ||
    s.counselling_status === String(activeStatus);

  const matchesSearch =
    s.student_name?.toLowerCase().includes(searchQuery.toLowerCase());

  return matchesStatus && matchesSearch;
});


  return (
    <div className="min-h-screen">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4 w-full">
        {/* Text Section */}
        <div className="text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-orange-500">Counselling Sessions</h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
                Manage your Counselling Sessions
            </p>
        </div>

        {/* Button Section */}
        {!showForm && (
              <button
                onClick={() => {
                  setEditData(null);
                  setShowForm(true);
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Plus /> Schedule Session
              </button>
            )}
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        />
      </div>



      {/* Form */}
      {showForm && (
        <div className="bg-white p-5 rounded-lg shadow-md mb-6">
          <ScheduleSessionForm
            onClose={() => {
              setShowForm(false);
              setEditData(null);
              fetchSessions();
            }}
            editData={editData}
          />
        </div>
      )}

      {/* Status Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { id: "1", label: "Scheduled", color: "text-orange-600" },
          { id: "2", label: "Completed", color: "text-green-600" },
          { id: "3", label: "Missed", color: "text-red-600" },
          { id: "4", label: "Cancelled", color: "text-gray-700" },
        ].map((st) => (
          <button
            key={st.id}
            onClick={() => setActiveStatus(st.id)}
            className={`p-4 border border-gray-300 rounded-xl font-semibold transition shadow-sm ${
              activeStatus === st.id
                ? "bg-orange-50 border-orange-400"
                : "bg-white"
            }`}
          >
            <p className="text-sm text-gray-500">{st.label}</p>
            <p className={`text-2xl ${st.color}`}>
              {sessionsData.filter(
                (s) => s.counselling_status === String(st.id)
              ).length}
            </p>
          </button>
        ))}
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {filteredData.length === 0 ? (
          <p className="text-gray-500">No sessions found.</p>
        ) : (
          filteredData.map((session) => (
            <div
              key={session.id}
              className="bg-white p-5 rounded-lg shadow-sm border  border-gray-300 flex justify-between items-start"
            >
              {/* Info */}
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold flex justify-center items-center">
                    {session.student_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      Student: {session.student_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Counsellor: {session.counsellor_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 ml-12 text-gray-600 text-sm">
                  <Clock className="w-4 h-4" /> {formatDate(session.date)} {formatTime(session.time)}

                </div>

                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full mt-2 ml-12 ${statusColors[session.counselling_status]}`}
                >
                  {statusName[session.counselling_status]}
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  className="text-blue-600 hover:text-blue-800"
                  onClick={() => handleEdit(session)}
                >
                  <Edit2 />
                </button>
                <button
                  className="text-red-600 hover:text-red-800"
                  onClick={() => handleDelete(session.id)}
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Counselling;
