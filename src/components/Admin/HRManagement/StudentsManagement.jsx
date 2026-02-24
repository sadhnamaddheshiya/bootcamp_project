import React, { useState, useMemo, useEffect } from "react";
import { Search, Eye, Pencil, Target, Users, Award } from "lucide-react";
import API from "../../../api";

export default function StudentProgress() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [openStatus, setOpenStatus] = useState(false);
  const [openDept, setOpenDept] = useState(false);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  /* ================= FETCH STUDENTS ================= */
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.post("/auth/users", {});
        const users = res.data?.data || [];

        
        const mappedStudents = users
          .filter((u) => u.role_id === 2)
          .map((u) => ({
            id: u.id,
            name: u.fullname || "-",
            batch: "-",
            dept: "Web Development",
            score: Math.min(100, (u.step || 0) * 10),
            performance: Math.min(5, u.step || 0),
            projects: u.step || 0,
            status: u.status || "under training",
          }));

        setStudents(mappedStudents);
      } catch (err) {
        console.error("Error fetching students", err);
      }
    };

    fetchStudents();
  }, []);

  const statusOptions = [
    "All Status",
    "ready",
    "under training",
    "hired",
    "interviewing",
    "placed",
  ];

  const deptOptions = [
    "All Departments",
    "Web Development",
    "Data Science",
    "Mobile Development",
    "UI/UX Design",
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "hired":
        return "bg-purple-100 text-purple-600";
      case "ready":
        return "bg-green-100 text-green-600";
      case "under training":
        return "bg-blue-100 text-blue-600";
      case "interviewing":
      case "placed":
        return "bg-black text-white";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  /* ================= FILTER ================= */
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.dept.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All Status" || s.status === statusFilter;

      const matchesDept =
        deptFilter === "All Departments" || s.dept === deptFilter;

      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [search, statusFilter, deptFilter, students]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TITLE */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Student Progress & Readiness
          </h1>
          <p className="text-gray-600 mt-1">
            Track student skills, performance, and placement readiness
          </p>
        </div>
      </div>

      {/* FILTER */}
      <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-300
                      flex flex-col md:flex-row gap-4 md:gap-6 mb-8">

        {/* Search */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-3 w-full md:w-1/3">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full focus:outline-none text-gray-700"
          />
        </div>

        {/* Status */}
        <div className="relative w-full md:w-1/3">
          <div
            onClick={() => setOpenStatus(!openStatus)}
            className="flex items-center border border-gray-300 rounded-md px-4 py-3 justify-between cursor-pointer"
          >
            <span>{statusFilter}</span>
            <span>⌄</span>
          </div>

          {openStatus && (
            <div className="absolute left-0 right-0 mt-1 bg-white border rounded-md shadow-lg z-50">
              {statusOptions.map((item) => (
                <div
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setStatusFilter(item);
                    setOpenStatus(false);
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Department */}
        <div className="relative w-full md:w-1/3">
          <div
            onClick={() => setOpenDept(!openDept)}
            className="flex items-center border border-gray-300 rounded-md px-4 py-3 justify-between cursor-pointer"
          >
            <span>{deptFilter}</span>
            <span>⌄</span>
          </div>

          {openDept && (
            <div className="absolute left-0 right-0 mt-1 bg-white border rounded-md shadow-lg z-50">
              {deptOptions.map((item) => (
                <div
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setDeptFilter(item);
                    setOpenDept(false);
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <StatCard
          icon={<Target size={32} />}
          title="Ready for Placement"
          value={students.filter((s) => s.status === "ready").length}
        />
        <StatCard
          icon={<Users size={32} />}
          title="Under Training"
          value={students.filter((s) => s.status === "under training").length}
        />
        <StatCard
          icon={<Award size={32} />}
          title="Hired"
          value={students.filter((s) => s.status === "hired").length}
        />
        <StatCard
          icon={<Target size={32} />}
          title="Avg Readiness"
          value={
            students.length
              ? Math.round(
                  students.reduce((s, a) => s + a.score, 0) / students.length
                ) + "%"
              : "0%"
          }
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
            <tr className="text-left">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3 text-center">Projects</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((s) => (
              <tr
                key={s.id}
                className="border-b border-gray-300 hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-semibold">{s.name}</td>
                <td className="px-4 py-3">{s.dept}</td>
                <td className="px-4 py-3 text-center font-semibold">
                  {s.projects}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs sm:text-sm ${getStatusStyle(
                      s.status
                    )}`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setSelectedStudent(s)}
                      className="text-gray-600 cursor-pointer hover:bg-gray-300 p-2 rounded-md"
                    >
                      <Eye size={16} />
                    </button>
                    <Pencil size={16} className="opacity-30 cursor-not-allowed" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6
                          max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">Student Details</h2>
              <button onClick={() => setSelectedStudent(null)}>✕</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <Detail label="Name" value={selectedStudent.name} />
              <Detail label="Department" value={selectedStudent.dept} />
              <Detail label="Batch" value={selectedStudent.batch} />
              <Detail label="Status" value={selectedStudent.status} />
              <Detail label="Projects" value={selectedStudent.projects} />
              <Detail label="Performance" value={selectedStudent.performance} />
              <Detail label="Readiness" value={`${selectedStudent.score}%`} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* STAT CARD – BORDER REMOVED */
const StatCard = ({ icon, title, value }) => (
  <div className="bg-white rounded-xl p-5 relative shadow-sm">
    <div className="absolute top-5 right-5 text-gray-600">{icon}</div>
    <p className="text-gray-500">{title}</p>
    <h2 className="text-3xl font-semibold mt-2">{value}</h2>
  </div>
);

/* DETAIL */
const Detail = ({ label, value }) => (
  <div>
    <p className="text-gray-400">{label}</p>
    <p className="font-semibold">{value || "-"}</p>
  </div>
);
