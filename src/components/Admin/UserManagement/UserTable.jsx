import React, { useState,useEffect } from "react";
import StatusBadge from "./StatusBadge";
import { Eye, Pencil, Trash2, X, Calendar } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";

const Example = () => {
  return (
    <div className="flex gap-3 items-center text-gray-700">
      <Eye size={20} />
      <Pencil size={20} />
      <Trash2 size={20} />
      <X size={20} />
      <Calendar size={20} />
    </div>
  );
};

function UserTable({ users = [], onEdit, onDelete, getInitials }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [courses, setCourses] = useState([]);

 const [formData, setFormData] = useState({id: '', joining_date: '', course_id: ''});

  // Added for Joining Page
  const [joiningUser, setJoiningUser] = useState(null);
  const handleOpenJoiningPage = (user) => {
    //console.log('joining user',user)
    setJoiningUser(user);

    if (user.joining_date) { 
      const date = new Date(user.joining_date);
      const day = String(date.getUTCDate()).padStart(2, '0');
      const month = String(date.getUTCMonth() + 1).padStart(2, '0');
      const year = date.getUTCFullYear();
      user.joining_date = `${year}-${month}-${day}`;
    }
    setFormData({id: user.id, joining_date: user.joining_date, course_id: user.course_id}); 
  };

  const handleBackToList = () => {
    setJoiningUser(null);
  };

  //console.log('joiningUser',joiningUser)
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      formData.joining_date = new Date(formData.joining_date).toISOString();
      formData.course_id = parseInt(formData.course_id);
      const res = await API.post("/auth/update-user", formData);
      toast.success("Joining Date & Course updated successfully.");
      if(res.data.status) {
        setTimeout(() => {
          window.location = "/admin/users";
        }, 2000);
      }
      
    } catch (err) {

      console.log('err',err);

    }
  };

  // Details Row UI
  const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-2">
      <span className="text-lg">{icon}</span>
      <p className="text-sm text-gray-700">
        <span className="font-semibold">{label}: </span>
        {value || "N/A"}
      </p>
    </div>
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Pagination Logic
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentUsers = users.slice(indexOfFirst, indexOfLast);

  //console.log('currentUsers',currentUsers)


  useEffect(() => {
      async function fetchCourses() {
          const coursesData = await API.post("/content/courses", {});
          //console.log("coursesData", coursesData.data);
          setCourses(coursesData.data.data);
      }
      fetchCourses();
  }, []);

  // 🔥 Original table (untouched)
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              User Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Role
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Step Completed
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Added Date
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">
          {users.length ? (
            currentUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    {getInitials(user.fullname)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      {user.fullname}
                    </div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">
                  {user.role_name}
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">
                  {user.step_name || "N/A"}
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">
                  {new Date(user.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  }) || "N/A"}
                </td>
                <td className="px-4 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="text-green-600 hover:text-green-800 p-2 rounded" title="View"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => onEdit(user)}
                      className="text-blue-600 hover:text-blue-800 p-2 rounded" title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(user.id)}
                      className="text-red-600 hover:text-red-800 p-2 rounded" title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                    {/* Added Joining Page Button */}
                    <button
                      onClick={() => handleOpenJoiningPage(user)}
                      className="text-green-600 hover:text-green-800 p-2 rounded" title="Fill Joining & Course"
                    >
                      <Calendar size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} className="space-y-10">
      {/* 🔥 Joining Page Modal (Updated with only 2 fields) */}
      {joiningUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md md:max-w-lg rounded-xl shadow-lg p-6 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Fill Joining & Course for {joiningUser.email}
              </h2>
              <button
                onClick={handleBackToList}
                className="text-red-600 hover:text-red-800 p-1 rounded"
              >
                <X size={20} />
              </button>
            </div>

            {/* Joining Date */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Joining Date
              </label>
              <input
                type="date"
                name="joining_date"
                value={(formData.joining_date !== null) ? formData.joining_date : ""}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                onChange={(e) => setFormData({ ...formData, joining_date: e.target.value })}
              />
            </div>

            {/* Dropdown - Course */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Course</label>
              <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" name="course_id" value={(formData.course_id !== null) ? formData.course_id : ""} onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}>
                <option value="">Select Course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg w-full">
              Save
            </button>
          </div>
        </div>
      )}
      </form>

      {/* 🔥 Existing Modal — untouched */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg md:max-w-2xl rounded-xl shadow-lg p-6 md:p-8 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                <span className="text-purple-600">👤</span> User Details
              </h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-3 text-gray-700">
              <InfoRow icon="🆔" label="ID" value={selectedUser.id} />
              <InfoRow icon="👤" label="Name" value={selectedUser.fullname} />
              <InfoRow icon="📧" label="Email" value={selectedUser.email} />
              <InfoRow icon="📌" label="Step" value={selectedUser.step} />
              <InfoRow
                icon="📞"
                label="Contact"
                value={selectedUser.contact_number}
              />
              <InfoRow icon="🚹" label="Gender" value={selectedUser.gender} />
              <InfoRow icon="🏠" label="Address" value={selectedUser.address} />
              <InfoRow
                icon="🎓"
                label="Qualification"
                value={selectedUser.qualification}
              />
              <InfoRow
                icon="🏫"
                label="University"
                value={selectedUser.university}
              />
              <InfoRow
                icon="📅"
                label="Graduation Year"
                value={selectedUser.graduation_year}
              />
              <InfoRow
                icon="📘"
                label="Specialization"
                value={selectedUser.specialization}
              />
              <InfoRow
                icon="💻"
                label="Programming Languages"
                value={selectedUser.program_lang}
              />
              <InfoRow
                icon="📂"
                label="Prior Project/Intern"
                value={selectedUser.prior_project_intern}
              />
              <InfoRow
                icon="📝"
                label="Project Brief"
                value={selectedUser.project_brief}
              />
              <InfoRow
                icon="⭐"
                label="Interests"
                value={
                  selectedUser.interest_in?.length
                    ? selectedUser.interest_in
                    : "N/A"
                }
              />
              <InfoRow
                icon="🤔"
                label="Why Join"
                value={selectedUser.why_join}
              />
              <InfoRow
                icon="✅"
                label="Declaration"
                value={selectedUser.declaration ? "Yes" : "No"}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pagination — untouched */}
      <div className="flex justify-center items-center gap-2 mt-4 mb-4 flex-wrap">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 sm:px-4 sm:py-2 border rounded hover:bg-blue-700"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 sm:px-4 sm:py-2 border rounded text-sm sm:text-base ${
              currentPage === i + 1 ? "bg-blue-600 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 sm:px-4 sm:py-2 border rounded hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default UserTable;
