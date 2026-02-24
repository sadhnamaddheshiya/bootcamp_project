import React, { useEffect, useState } from "react";
import {
  Calendar,
  Users,
  Briefcase,
  Clock,
  TrendingUp,
  CheckCircle2,
  FileText,
  Target,
  Building,
} from "lucide-react";
import { FaUser } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import API from "../../../api"; // adjust path if needed


const HRDashboard = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [drives, setDrives] = useState([]);
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const studentRes = await API.post("/auth/users");
      const placementRes = await API.get("/hr/placements");
      const driveRes = await API.get("/hr/get-placement-drives");

      const studentList = studentRes.data.data.filter(u => u.role_id === 2);

      setStudents(studentList);
      setPlacements(placementRes.data || []);
      setDrives(driveRes.data.data || []);
      setInterviews([]); // future interview module
    } catch (err) {
      console.error("Dashboard data error", err);
    }
  };

  /* ================= CALCULATIONS ================= */

  const readyStudents = students.filter(s => s.status === "ready").length;
  const underTraining = students.length - readyStudents;

  const hiredStudents = placements.filter(p => p.status === "Joined").length;

  const placementRate =
    students.length > 0
      ? Math.round((hiredStudents / students.length) * 100)
      : 0;

  const partnerCompanies = new Set(
    placements.map(p => p.company_name)
  ).size;

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header>
        <h1 className="text-4xl font-semibold flex items-center gap-2">
          HR & Placement Panel <span className="text-4xl"> </span>
        </h1>
        <p className="text-gray-600 mt-1 text-sm">
          BuildUp Bootcamp - Connecting Students with Career Opportunities
        </p>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
        {[
          {
            title: "Partner Companies",
            count: partnerCompanies,
            change: "Active partnerships",
            icon: <Users className="text-white" />,
            color: "bg-orange-300",
          },
          {
            title: "Ready for Placement",
            count: readyStudents,
            change: "Students prepared",
            icon: <Briefcase className="text-white" />,
            color: "bg-green-300",
          },
          {
            title: "Ongoing Drives",
            count: drives.length,
            change: "Active now",
            icon: <Calendar className="text-white" />,
            color: "bg-blue-300",
          },
          {
            title: "Upcoming Interviews",
            count: interviews.length,
            change: "This week",
            icon: <FileText className="text-white" />,
            color: "bg-purple-300",
          },
          {
            title: "Hired Students",
            count: hiredStudents,
            change: "Success stories",
            icon: <Users className="text-white" />,
            color: "bg-orange-300",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg p-5 flex items-center justify-between hover:shadow-md"
          >
            <div>
              <p className="text-gray-500 text-sm">{card.title}</p>
              <h2 className="text-3xl font-semibold mt-1">{card.count}</h2>
              <p className="text-gray-700 text-sm mt-1 flex items-center gap-1">
                <TrendingUp size={18} className="text-green-500" />
                {card.change}
              </p>
            </div>
            <div className={`${card.color} p-3 rounded-xl`}>
              {card.icon}
            </div>
          </div>
        ))}
      </section>

      {/* Upcoming Interviews + Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        {/* Upcoming Interviews */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-5 border-b pb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="text-orange-500" size={20} />
              Upcoming Interviews
            </h2>
          </div>

          {interviews.length === 0 && (
            <p className="text-gray-500 text-sm">No interviews scheduled</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-5 border-b pb-4">
            Quick Actions
          </h2>

          <div className="space-y-3">
            <button
              className="w-full bg-orange-500 flex items-center gap-4 text-white py-4 px-4 rounded-md"
              onClick={() => navigate("/hr/recruitment")}
            >
              <Building size={20} /> Add Employer
            </button>

            <button
              className="w-full bg-purple-500 flex items-center gap-4 text-white py-4 px-4 rounded-md"
              onClick={() => navigate("/hr/drive")}
            >
              <Target size={20} /> Create Placement Drives
            </button>

            <button
              className="w-full bg-blue-500 flex items-center gap-4 text-white py-4 px-4 rounded-md"
              onClick={() => navigate("/hr/interview")}
            >
              <Calendar size={20} /> Schedule Interview
            </button>
          </div>
        </div>
      </section>

      {/* Recent Placements + Stats */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        {/* Recent Placements */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-5 border-b pb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Briefcase className="text-orange-500" /> Recent Placements
            </h2>
            <button
              className="text-orange-500 flex items-center gap-1"
              onClick={() => navigate("/hr/placement")}
            >
              View All <IoIosArrowRoundForward size={28} />
            </button>
          </div>

          {placements.slice(0, 5).map((p) => (
            <div key={p.id} className="pb-4 border-b">
              <h3 className="font-semibold flex items-center gap-1">
                <FaUser /> {p.student_name}
              </h3>
              <p className="text-sm text-gray-600">
                {p.company_name} — {p.position}
              </p>
              <p className="text-sm text-green-600">
                ₹{p.salary} LPA
              </p>
            </div>
          ))}
        </div>

        {/* Placement Stats */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-5 border-b pb-4">
            Placement Stats
          </h2>

          <div className="space-y-4">
            <Stat
              label="Under Training"
              value={underTraining}
              icon={<Users />}
              color="orange"
            />
            <Stat
              label="Total Placements"
              value={placements.length}
              icon={<CheckCircle2 />}
              color="green"
            />
            <Stat
              label="Placement Rate"
              value={`${placementRate}%`}
              icon={<TrendingUp />}
              color="blue"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const Stat = ({ label, value, icon, color }) => (
  <div className={`flex justify-between items-center bg-${color}-50 p-3 rounded-xl`}>
    <p className="flex items-center gap-2 font-medium">
      {icon} {label}
    </p>
    <span className={`font-bold text-${color}-600 text-xl`}>
      {value}
    </span>
  </div>
);

export default HRDashboard;
