// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import {Briefcase, Building2, Users, Download, TrendingUp, Target } from "lucide-react";

// const ReportsAnalytics = () => {
//   const departmentData = [{ name: "Unknown", total: 3, placed: 0 }];
//   const interviewData = [
//     { stage: "Scheduled", count: 7 },
//     { stage: "Completed", count: 6 },
//     { stage: "Selected", count: 4 },
//   ];


//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <span className="text-3xl font-semibold text-black">Reports & Analytics</span>
//           <p className="text-gray-500 text-base">
//             Comprehensive placement insights and statistics
//           </p>
//         </div>
//         <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg shadow-md transition">
//           <Download className="w-4 h-4" /> Export Report
//         </button>
//       </div>

//       {/* TOP CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
//         {/* Placement Rate */}
//         <div className="bg-white rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
//           <div>
//             <p className="text-md text-gray-500 font-medium">Placement Rate</p>
//             <h3 className="text-3xl font-bold text-green-600 mt-1">0%</h3>
//           </div>
//           <div className="bg-green-500 p-3 rounded-xl flex items-center justify-center">
//             <TrendingUp className="text-white w-8 h-8" />
//           </div>
//         </div>

//         {/* Avg Package */}
//         <div className="bg-white rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
//           <div>
//             <p className="text-md text-gray-500 font-medium">Avg Package</p>
//             <h3 className="text-3xl font-bold text-orange-600 mt-1">4.5 LPA</h3>
//           </div>
//           <div className="bg-orange-500 p-3 rounded-xl flex items-center justify-center">
//             <Briefcase className="text-white w-8 h-8" />
//           </div>
//         </div>

//         {/* Active Employers */}
//         <div className="bg-white rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
//           <div>
//             <p className="text-md text-gray-500 font-medium">Active Employers</p>
//             <h3 className="text-3xl font-bold text-blue-600 mt-1">2</h3>
//           </div>
//           <div className="bg-blue-500 p-3 rounded-xl flex items-center justify-center">
//             <Building2 className="text-white w-8 h-8" />
//           </div>
//         </div>

//         {/* Total Students */}
//         <div className="bg-white rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
//           <div>
//             <p className="text-md text-gray-500 font-medium">Total Students</p>
//             <h3 className="text-3xl font-bold text-purple-600 mt-1">3</h3>
//           </div>
//           <div className="bg-purple-500 p-3 rounded-xl flex items-center justify-center">
//             <Users className="text-white w-8 h-8" />
//           </div>
//         </div>
//       </div>

//       {/* CHARTS */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white shadow rounded-xl p-4">
//           <h3 className="font-medium text-black mb-3 text-lg">
//             Department-wise Placement Stats
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={departmentData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey="total" fill="#3b82f6" name="Total Students" />
//               <Bar dataKey="placed" fill="#22c55e" name="Placed" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="bg-white shadow rounded-xl p-4">
//           <h3 className="font-medium text-black mb-3 text-lg">Student Status Distribution</h3>
//           <div className="h-[250px] flex items-center justify-center text-gray-400 text-sm">
//             No data available
//           </div>
//         </div>
//       </div>

//       {/* INTERVIEW PIPELINE + DRIVE PERFORMANCE */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white shadow rounded-xl p-4">
//           <h3 className="font-semibold text-black mb-3">Interview Pipeline</h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={interviewData} layout="vertical">
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis type="number" />
//               <YAxis dataKey="stage" type="category" />
//               <Tooltip />
//               <Bar dataKey="count" fill="#fb923c" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="bg-white shadow rounded-xl p-4">
//           <h3 className="font-semibold text-black mb-3">Placement Drive Performance</h3>
//           <div className="space-y-3 text-sm text-gray-700">
//             <div className="flex justify-between  bg-blue-50 rounded-lg p-4">
//               <span className="font-medium">Total Drives</span>
//               <span className="text-blue-600 font-semibold text-2xl">0</span>
//             </div>
//             <div className="flex justify-between bg-green-50 rounded-lg p-4">
//               <span className="font-medium">Completed Drives</span>
//               <span className="text-green-600 font-semibold text-2xl">0</span>
//             </div>
//             <div className="flex justify-between bg-orange-50 rounded-lg p-4">
//               <span className="font-medium">Total Hired</span>
//               <span className="text-orange-600 font-semibold text-2xl">0</span>
//             </div>
//             <div className="flex justify-between bg-purple-50 rounded-lg p-4">
//               <span className="font-medium">Success Rate</span>
//               <span className="text-purple-600 font-semibold text-2xl">0%</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* EMPLOYER ENGAGEMENT */}
//       <div className="bg-white shadow rounded-xl p-4">
//         <h3 className="font-medium text-lg text-black mb-3 flex items-center gap-2"><Target size={24} className="text-orange-500"/>Employer Engagement Rate</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           <div className="bg-orange-100 rounded-xl p-6 text-center">
//             <p className="text-gray-600 text-sm">Active Partnerships</p>
//             <p className="text-3xl font-semibold text-orange-600">2</p>
//           </div>
//           <div className="bg-blue-100  rounded-xl p-6 text-center">
//             <p className="text-gray-600 text-sm">Total Job Openings</p>
//             <p className="text-3xl font-semibold text-blue-600">0</p>
//           </div>
//           <div className="bg-green-100 rounded-xl p-6 text-center">
//             <p className="text-gray-600 text-sm">Students Hired</p>
//             <p className="text-3xl font-semibold text-green-600">0</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReportsAnalytics;



import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Briefcase, Building2, Users, Download, TrendingUp, Target } from "lucide-react";
import API from "../../../api";

const ReportsAnalytics = () => {
  const [students, setStudents] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [drives, setDrives] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const s = await API.post("/auth/users");
    const p = await API.get("/hr/placements");
    const d = await API.get("/hr/get-placement-drives");

    setStudents(s.data.data.filter(u => u.role_id === 2));
    setPlacements(p.data);
    setDrives(d.data.data || []);
  };

  /* ====== CALCULATIONS ====== */
  const placedStudents = placements.filter(p => p.status === "Joined").length;
  const placementRate = students.length
    ? Math.round((placedStudents / students.length) * 100)
    : 0;

  const avgPackage =
    placements.length
      ? Math.round(
          placements.reduce((s, p) => s + (p.salary || 0), 0) / placements.length
        )
      : 0;

  const departmentData = [
    {
      name: "Web Development",
      total: students.length,
      placed: placedStudents,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-semibold">Reports & Analytics</h2>
          <p className="text-gray-500">Comprehensive placement insights</p>
        </div>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-lg flex gap-2">
          <Download size={16} /> Export Report
        </button>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <Stat title="Placement Rate" value={`${placementRate}%`} icon={<TrendingUp />} />
        <Stat title="Avg Package" value={`${avgPackage} LPA`} icon={<Briefcase />} />
        <Stat title="Active Employers" value={new Set(placements.map(p => p.company_name)).size} icon={<Building2 />} />
        <Stat title="Total Students" value={students.length} icon={<Users />} />
      </div>

      {/* CHART */}
      <div className="bg-white rounded-xl p-4 shadow">
        <h3 className="font-medium mb-3">Department-wise Placement</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="total" fill="#3b82f6" />
            <Bar dataKey="placed" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* DRIVE PERFORMANCE */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <Info label="Total Drives" value={drives.length} />
        <Info label="Total Hired" value={placedStudents} />
        <Info label="Success Rate" value={`${placementRate}%`} />
        <Info label="Job Openings" value={drives.length * 5} />
      </div>
    </div>
  );
};

const Stat = ({ title, value, icon }) => (
  <div className="bg-white p-5 rounded-xl flex justify-between shadow">
    <div>
      <p className="text-gray-500">{title}</p>
      <h3 className="text-3xl font-bold">{value}</h3>
    </div>
    <div className="text-orange-500">{icon}</div>
  </div>
);

const Info = ({ label, value }) => (
  <div className="bg-white p-4 rounded-xl shadow flex justify-between">
    <span>{label}</span>
    <span className="font-semibold">{value}</span>
  </div>
);

export default ReportsAnalytics;
