import React, { useEffect, useMemo, useState } from "react";
import { CalendarDays } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";

/* ===================== STAT CARD ===================== */
const StatCard = ({ title, count, color }) => (
  <div className="bg-white p-6 rounded-lg shadow  text-center">
    <p className="text-sm text-gray-500">{title}</p>
    <p className={`text-4xl font-bold ${color}`}>{count}</p>
  </div>
);

/* ===================== OVERVIEW CARD ===================== */
const OverviewCard = ({ title, count, subtext, bgColor }) => (
  <div className={`${bgColor} p-6 rounded-lg shadow-sm`}>
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-3xl font-bold text-gray-900">{count}</p>
    <p className="text-sm text-gray-500">{subtext}</p>
  </div>
);

/* ===================== MAIN ===================== */
const Reports = () => {
  const [activeTab, setActiveTab] = useState("Monthly");

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ===================== FETCH USERS ===================== */
  const fetchUsers = async () => {
    try {
      const res = await API.post("/auth/users", {});
      setUsers(res.data?.data || []);
    } catch {
      toast.error("Failed to load users");
    }
  };

  /* ===================== FETCH SESSIONS ===================== */
  const fetchSessions = async () => {
    try {
      const res = await API.post("/auth/counselling-list", {});
      setSessions(res.data?.data || []);
    } catch {
      toast.error("Failed to load sessions");
    }
  };

  /* ===================== MONTHLY ATTENDANCE ===================== */
  const fetchMonthlyAttendance = async () => {
    try {
      setLoading(true);
      const [year, month] = selectedMonth.split("-");
      const daysInMonth = new Date(year, month, 0).getDate();

      let allData = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const date = `${year}-${month}-${String(day).padStart(2, "0")}`;

        const res = await API.post("/hr/getAttendance", {
          attendance_date: date,
        });

        if (res.data?.data?.length) {
          allData.push(...res.data.data);
        }
      }

      setAttendance(allData);
    } catch {
      toast.error("Failed to load monthly attendance");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== DAILY ATTENDANCE ===================== */
  const fetchDailyAttendance = async () => {
    try {
      setLoading(true);
      const res = await API.post("/hr/getAttendance", {
        attendance_date: selectedDate,
      });
      setAttendance(res.data?.data || []);
    } catch {
      toast.error("Failed to load daily attendance");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== EFFECT ===================== */
  useEffect(() => {
    fetchUsers();
    fetchSessions();

    if (activeTab === "Monthly") fetchMonthlyAttendance();
    if (activeTab === "Daily") fetchDailyAttendance();
  }, [activeTab, selectedMonth, selectedDate]);

  /* ===================== USER MAP ===================== */
  const userMap = useMemo(() => {
    const map = {};
    users.forEach((u) => {
      map[u.id] = u;
    });
    return map;
  }, [users]);

  /* ===================== ROLE SPLIT ===================== */
  const employeeAttendance = attendance.filter((a) => {
    const user = userMap[a.user_id];
    return user && user.role_id >= 3 && user.role_id <= 8;
  });

  const studentAttendance = attendance.filter((a) => {
    const user = userMap[a.user_id];
    return user && user.role_id === 2;
  });

  /* ===================== STATUS COUNTS ===================== */
  const empPresent = employeeAttendance.filter(a => a.status === "P").length;
  const empLeave   = employeeAttendance.filter(a => a.status === "L").length;

  const studentPresent = studentAttendance.filter(a => a.status === "P").length;
  const studentLeave   = studentAttendance.filter(a => a.status === "L").length;

  /* ===================== SYSTEM OVERVIEW ===================== */
  const totalEmployees = users.filter(
    (u) => u.role_id >= 3 && u.role_id <= 8
  ).length;

  const totalStudents = users.filter(
    (u) => u.role_id === 2
  ).length;

  const totalSessions = sessions.length;

  /* ===================== STATS VIEW ===================== */
  const StatsView = () => (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-base">
        <StatCard title="Employee Present" count={empPresent} color="text-green-600" />
        <StatCard title="Employee Leave" count={empLeave} color="text-orange-600" />
        <StatCard title="Student Present" count={studentPresent} color="text-green-600" />
        <StatCard title="Student Leave" count={studentLeave} color="text-orange-600" />
        <StatCard
          title="Total Attendance Entries"
          count={attendance.length}
          color="text-gray-900"
        />
      </div>

      {/* SYSTEM OVERVIEW */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <OverviewCard
            title="Total Employees"
            count={totalEmployees}
            subtext="Active employees"
            bgColor="bg-yellow-50"
          />
          <OverviewCard
            title="Total Students"
            count={totalStudents}
            subtext="Enrolled students"
            bgColor="bg-blue-50"
          />
          <OverviewCard
            title="Total Sessions"
            count={totalSessions}
            subtext="Counselling sessions"
            bgColor="bg-purple-100"
          />
        </div>
      </div>
    </>
  );

  /* ===================== MONTHLY VIEW ===================== */
  const MonthlyView = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label className="font-semibold">Select Month:</label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className=" rounded p-2"
        />
        {loading && <span className="text-orange-500 text-sm">Loading…</span>}
      </div>
      <StatsView />
    </div>
  );

  /* ===================== DAILY VIEW ===================== */
  const DailyView = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label className="font-semibold">Select Date:</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className=" rounded p-2"
        />
        {loading && <span className="text-orange-500 text-sm">Loading…</span>}
      </div>
      <StatsView />
    </div>
  );

  /* ===================== UI ===================== */
  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-orange-600">
          Reports & Analytics
        </h1>
        <p className="text-gray-600 text-sm">
          Attendance Report (Present & Leave only)
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-4 mb-6">
        {["Monthly", "Daily"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded shadow flex items-center gap-2 ${
              activeTab === tab
                ? "bg-orange-500 text-white"
                : "bg-white "
            }`}
          >
            <CalendarDays size={16} />
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Monthly" && <MonthlyView />}
      {activeTab === "Daily" && <DailyView />}
    </div>
  );
};

export default Reports;
