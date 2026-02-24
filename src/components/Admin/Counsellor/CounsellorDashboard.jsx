import React, { useState, useEffect } from "react";
import {
  Users,
  GraduationCap,
  Calendar,
  ClipboardCheck,
  CalendarDays,
  FileWarning,
} from "lucide-react";
import API from "../../../api";

const CounsellorDashboard = () => {
  const [users, setUsers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [pendingLeaves, setPendingLeaves] = useState([]);

const formatDate = (date) =>
  date ? date.substring(0, 10).split("-").reverse().join("/") : "-";

const formatTime = (time) =>
  time ? time.substring(11, 16) : "-";

  // Fetch All Users
  const fetchUsers = async () => {
    try {
      const response = await API.post("/auth/users", {});
      setUsers(response.data.data || []);
    } catch (error) {
      console.error("Users Fetch Error", error);
    }
  };

  // Fetch Upcoming Counselling Sessions
  const fetchSessions = async () => {
    try {
      const response = await API.post("/auth/counselling-list", {});
      setSessions(response.data.data || []);
    } catch (error) {
      console.error("Sessions Fetch Error", error);
    }
  };

  const fetchPendingLeaves = async () => {
    try {
      const res = await API.post("/hr/leave-dashboard");
      setPendingLeaves(res.data?.data?.pending || []);
    } catch (error) {
      console.error("Pending Leave Fetch Error", error);
    }
  };

  useEffect(() => {
    Promise.all([
      fetchUsers(),
      fetchSessions(),
      fetchPendingLeaves(),
    ]);
  }, []);

  // Dynamic Counts
  const totalStudents = users.filter((u) => u.role_id === 2).length;
  const totalEmployees = users.filter((u) => u.role_id !== 2).length;
  const totalPendingLeaves = pendingLeaves.length;
  const totalUpcomingSessions = sessions.length;

  // Show only latest 2 upcoming for UI
  const latestSessions = sessions.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <h1 className="text-3xl font-bold text-orange-600 mb-1">
        HR & Counsellor Dashboard
      </h1>
      <p className="text-gray-600 mb-8">
        Manage employees, students, and track performance all in one place
      </p>

      {/* Top Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Total Employees */}
        <div className="bg-white shadow-sm p-5 rounded-xl border border-orange-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Employees</p>
              <h2 className="text-3xl font-semibold text-gray-800 mt-1">
                {totalEmployees}
              </h2>
              <p className="text-green-600 text-sm mt-1">
                {totalEmployees} Active Employees
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Users className="text-orange-500 w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Total Students */}
        <div className="bg-white shadow-sm p-5 rounded-xl border border-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Students</p>
              <h2 className="text-3xl font-semibold text-gray-800 mt-1">
                {totalStudents}
              </h2>
              <p className="text-blue-600 text-sm mt-1">
                {totalStudents} Active Student
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <GraduationCap className="text-blue-500 w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white shadow-sm p-5 rounded-xl border border-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Sessions</p>
              <h2 className="text-3xl font-semibold text-gray-800 mt-1">
                {totalUpcomingSessions}
              </h2>
              <p className="text-purple-600 text-sm mt-1">{totalUpcomingSessions} Active Sessions</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Calendar className="text-purple-500 w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Pending Leaves */}
        <div className="bg-white shadow-sm p-5 rounded-xl border border-red-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Pending Leaves</p>
              <h2 className="text-3xl font-semibold text-gray-800 mt-1">
                {totalPendingLeaves}
              </h2>
              <p className="text-red-600 text-sm mt-1">
                {totalPendingLeaves} Needs approval
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <ClipboardCheck className="text-red-500 w-6 h-6" />
            </div>
          </div>
        </div>

      </div>

      {/* Middle Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Upcoming Counselling Sessions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
          <h2 className="text-lg font-semibold flex items-center text-gray-800 mb-4">
            <CalendarDays className="text-orange-500 w-5 h-5 mr-2" />
            Upcoming Counselling Sessions
          </h2>

          {latestSessions.length === 0 ? (
            <div className="text-center text-gray-400 py-16 border-t">
              No upcoming sessions
            </div>
          ) : (
            <ul className="space-y-4">
              {latestSessions.map((s) => (
                <li
                  key={s.id}
                  className="p-4 border border-orange-300 rounded-lg bg-orange-50 shadow-sm"
                >
                  <p className="font-semibold">
                    Student: <span className="text-orange-600">{s.student_name}</span>
                  </p>
                  <p className="text-sm text-gray-800">
                    Counsellor: <span className="text-orange-600">{s.counsellor_name}</span>
                  </p>
                  <p className="text-sm text-gray-800">
                   Date: <span className="text-orange-600">{formatDate(s.date)}</span>
                  </p>
                  <p className="text-sm text-gray-800">
                    Time: <span className="text-orange-600">{formatTime(s.time)}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pending Leave Requests */}

          <div className="bg-white p-6 rounded-xl shadow-sm border border-red-50">
            <h2 className="text-lg font-semibold flex items-center text-gray-800 mb-4">
              <FileWarning className="text-red-500 w-5 h-5 mr-2" />
              Pending Leave Requests
            </h2>

            {pendingLeaves.length === 0 ? (
              <div className="text-center text-gray-400 py-16 border-t">
                No pending leave requests
              </div>
            ) : (
              <ul className="space-y-3">
                {pendingLeaves.slice(0, 3).map((l) => (
                  <li
                    key={l.id}
                    className="p-3 rounded-lg border border-red-300 bg-red-50"
                  >
                    <p className="font-semibold text-sm text-gray-800">
                      {l.users?.fullname}
                    </p>
                    <p className="text-xs text-gray-600">
                      {l.leave_type} |{" "}
                      {new Date(l.from_date).toLocaleDateString("en-GB")} –{" "}
                      {new Date(l.to_date).toLocaleDateString("en-GB")}
                    </p>
                    <p className="text-xs text-red-600">Pending</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
  );
};

export default CounsellorDashboard;
