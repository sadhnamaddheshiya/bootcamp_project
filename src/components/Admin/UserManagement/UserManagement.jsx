import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  UserPlus,
  Users,
  CheckCircle,
  GraduationCap,
} from "lucide-react";
import { IoMdSearch } from "react-icons/io";
import CountUp from "react-countup";
import UserTable from "./UserTable";
import Modal from "./Modal";
import StudentForm from "./StudentForm";
import StaffForm from "./StaffForm";
import API from "../../../api";
import { toast } from "react-toastify";

const FilterIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-1.5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
    />
  </svg>
);

// Filters Component
function Filters({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedStatus,
  setSelectedStatus,
  typeOptions,
  selectedStep,
  setSelectedStep,
  steps,
  statusOptions,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
      {/* Search Box with Icon */}
      <div className="flex-1 relative">
        <input
          type="text"
          placeholder="Search by name, email, or number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-sm lg:text-base"
        />
        {/* Search Icon */}
        <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
      </div>

      {/* Combined Filter Box */}
      <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
        <FilterIcon className="text-orange-600" />

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-2 py-1 border-r focus:outline-none text-sm lg:text-base"
        >
          {typeOptions.map((type) => (
            <option key={type.name} value={type.value}>
              {type.name}
            </option>
          ))}
        </select>

        <select
          value={selectedStep}
          onChange={(e) => setSelectedStep(e.target.value)}
          className="px-2 py-1 border-r focus:outline-none text-sm lg:text-base"
        >
          {steps.map((s) => (
            <option key={s.value} value={s.value}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-2 py-1 focus:outline-none text-sm lg:text-base"
        >
          {statusOptions.map((status) => (
            <option key={status.name} value={status.value}>
              {status.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

const typeOptions = [
  { name: "Role", value: "" },
  { name: "Admin", value: 1 },
  { name: "Student", value: 2 },
  { name: "Mentor", value: 3 },
  { name: "Employer", value: 4 },
  { name: "HR", value: 5 },
  { name: "Counsellor", value: 6 },
  { name: "Coordinator", value: 7 },
  { name: "Project Manager", value: 8 },
  { name: "Seminar User", value: 9 },
  { name: "Internship", value: 10 }
];

const statusOptions = [
  { name: "Status", value: "" },
  { name: "Active", value: 1 },
  { name: "Inactive", value: 0 },
  { name: "Delete", value: 2 },
];

const steps = [
  { name: "Steps Completed", value: "" },
  {name: "Registration", url: "/registration", value: 1}, 
  {name: "Online Test", url: "/Calender", value: 3}, 
  {name: "Interview", url: "/interview", value: 4}, 
  {name: "Payment", url: "/payment", value: 5}, 
  {name: "Offer Letter", url: "/offer_letter", value: 6}
];

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState(typeOptions[0]);
  const [selectedStep, setSelectedStep] = useState(steps[0]);
  const [selectedStatus, setSelectedStatus] = useState(statusOptions[0]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isStudentForm, setIsStudentForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const getInitials = (fullName) => {
    if (!fullName) return "";
    const parts = fullName.trim().split(" ");
    const first = parts[0]?.charAt(0).toUpperCase() || "";
    const last =
      parts.length > 1 ? parts[parts.length - 1].charAt(0).toUpperCase() : "";
    return first + (first !== last ? last : "");
  };
  //console.log('users',users)
  const filteredUsers = users.filter((u) => {
    //console.log('stepname',steps.filter(s => s.value === u.step), 'ustep', u.step);
    u.step_name = (steps.filter(s => s.value === u.step).length > 0) ? steps.filter(s => s.value === u.step)[0].name : '';
    //console.log('urole_id',u.role_id);
    u.role_name = typeOptions.filter(r => r.value === u.role_id)[0].name;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.fullname?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      (u.contact_number || "").toLowerCase().includes(q);
    const matchesType =
      selectedType === "" ||
      selectedType.value === "" ||
      (u.role_id && u.role_id === parseInt(selectedType));
    const matchesStep =
      selectedStep === "" ||
      selectedStep.value === "" ||
      (u.step && u.step === parseInt(selectedStep));
      //console.log(selectedStep, u.step, matchesStep);
    const matchesStatus =
      selectedStatus === "" ||
      selectedStatus.value === "" ||
      u.status === parseInt(selectedStatus);
    return matchesSearch && matchesType  && matchesStep && matchesStatus;
  });
  //console.log('filteredUsers',filteredUsers)

  const openAddStudent = () => {
    setIsStudentForm(true);
    setEditingUser(null);
    setIsFormOpen(true);
  };
  const openAddStaff = () => {
    setIsStudentForm(false);
    setEditingUser(null);
    setIsFormOpen(true);
  };
  const openEdit = (user) => {
    setEditingUser(user);
      setIsStudentForm(user.role_id === 2 || user.role_id === 10);
    setIsFormOpen(true);
  };

  const handleSaveUser = (payload) => {
    if (payload.id) {
      setUsers((prev) =>
        prev.map((u) => (u.id === payload.id ? { ...u, ...payload } : u))
      );
    } else {
      const id = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      setUsers((prev) => [...prev, { ...payload, id }]);
    }
    setIsFormOpen(false);
    setEditingUser(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await API.post("/auth/update-status", { id: id, status: 2 });
      toast.success("User deleted successfully.");
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleView = (user) => {
    alert(
      `Name: ${user.name}\nEmail: ${user.email}\nType: ${user.type}\nStatus: ${
        user.status
      }\nPhone: ${user.number || "N/A"}`
    );
  };

  const statsData = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      bgColor: "bg-purple-500",
    },
    {
      title: "Active Users",
      value: users.filter((u) => u.status === 1).length,
      icon: CheckCircle,
      bgColor: "bg-green-500",
    },
    {
      title: "Students",
      value: users.filter((u) => u.role_id === 2).length,
      icon: GraduationCap,
      bgColor: "bg-blue-500",
    },
    {
      title: "Total Staff",
      value: users.filter((u) => u.role_id !== 2).length,
      icon: UserPlus,
      bgColor: "bg-orange-500",
    },
  ];

  useEffect(() => {
    async function fetchUsers() {
      const studentsData = await API.post("/auth/users", {});
      setUsers(studentsData.data.data);
    }
    fetchUsers();
  }, [selectedStatus, selectedType, selectedStep]);

  return (
    <div className="bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full">
          {/* Left Heading */}
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl lg:text-3xl font-extrabold text-gray-800">
              User Management
            </h1>
            <p className="text-sm text-gray-500">
              Manage students, mentors and staff in one place.
            </p>
          </div>

          {/* Right Buttons */}
          <div className="flex flex-col gap-2 w-full lg:w-auto lg:flex-row lg:gap-2">
            <button
              onClick={openAddStaff}
              className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg shadow transition transform hover:scale-105 w-full lg:w-auto"
            >
              <UserPlus className="w-5 h-5" />
              <span className="whitespace-nowrap text-sm sm:text-base">
                Add Staff
              </span>
            </button>

            <button
              onClick={openAddStudent}
              className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition transform hover:scale-105 w-full lg:w-auto"
            >
              <Plus className="w-5 h-5" />
              <span className="whitespace-nowrap text-sm sm:text-base">
                Add Student
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4 mb-6 overflow-hidden">
  {statsData.map((stat, index) => {
    const Icon = stat.icon;
    return (
      <motion.div
        key={stat.title}
        className="flex items-center gap-4 p-10 bg-white border border-gray-100 rounded-lg shadow cursor-pointer"
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        {/* Icon */}
        <motion.div
          className={`p-3 rounded-full ${stat.bgColor} text-white`}
          whileHover={{ rotate: 15, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Icon className="w-6 h-6" />
        </motion.div>

        {/* Text */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 min-w-[40px]">
            <CountUp end={stat.value} duration={1.5} />
          </h2>
          <p className="text-sm text-gray-500">{stat.title}</p>
        </div>
      </motion.div>
    );
  })}
</section>


      {/* Filters + Table */}
      <main className="bg-white p-4 lg:p-6 rounded-lg shadow overflow-x-auto">
        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          typeOptions={typeOptions}
          selectedStep={selectedStep}
          setSelectedStep={setSelectedStep}
          steps={steps}
          statusOptions={statusOptions}
        />
  
        <div className="mt-4">
          <UserTable
            users={filteredUsers}
            onView={handleView}
            onEdit={openEdit}
            onDelete={handleDelete}
            getInitials={getInitials}
          />
        </div>
      </main>

      {/* Modal */}
      {isFormOpen && (
        <Modal
          onClose={() => {
            setIsFormOpen(false);
            setEditingUser(null);
          }}
        >
          {isStudentForm ? (
            <StudentForm
              initialData={editingUser}
              onCancel={() => setIsFormOpen(false)}
              onSave={handleSaveUser}
            />
          ) : (
            <StaffForm
              initialData={editingUser}
              onCancel={() => setIsFormOpen(false)}
              onSave={handleSaveUser}
            />
          )}
        </Modal>
      )}
    </div>
  );
}

export default UserManagement;
