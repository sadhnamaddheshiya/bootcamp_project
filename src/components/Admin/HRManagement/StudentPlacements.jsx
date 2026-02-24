import React, { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";
import API from "../../../api";

const StudentPlacements = () => {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    student: "",
    company: "",
    position: "",
    salary: "",
    joiningDate: "",
    type: "Full Time",
    status: "Offer Received",
  });

  
  /* ================= FETCH PLACEMENTS ================= */
 const fetchPlacements = async () => {
  try {
    const res = await API.get("/hr/placements");
    setPlacements(res.data);
  } catch (err) {
    console.error("Failed to fetch placements", err);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchPlacements();
}, []);

  /* ================= FILTER ================= */
  const filteredPlacements = placements.filter(
    (p) =>
      p.student_name.toLowerCase().includes(search.toLowerCase()) ||
      p.company_name.toLowerCase().includes(search.toLowerCase()) ||
      (p.position || "").toLowerCase().includes(search.toLowerCase())
  );

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);
    setFormData({
      student: "",
      company: "",
      position: "",
      salary: "",
      joiningDate: "",
      type: "Full Time",
      status: "Offer Received",
    });
  };

  /* ================= ADD ================= */
 const handleAddPlacement = async () => {
  if (
    !formData.student ||
    !formData.company ||
    !formData.position ||
    !formData.joiningDate ||
    !formData.type ||
    !formData.status
  ) {
    alert("Please fill all required fields!");
    return;
  }

  try {
    const payload = {
      student_name: formData.student,
      company_name: formData.company,
      position: formData.position,
      salary: formData.salary ? Number(formData.salary) : null,
      joining_date: formData.joiningDate,
      placement_type: formData.type,   // ✅ CORRECT
      status: formData.status,
    };

    console.log("ADD PAYLOAD =>", payload);

    await API.post("/hr/placements", payload);

    fetchPlacements();
    resetModal();
  } catch (err) {
    console.error(
      "Failed to add placement",
      err.response?.data || err.message
    );
  }
};

  /* ================= EDIT ================= */
 const handleEdit = (placement) => {
  setIsEdit(true);
  setEditId(placement.id);
  setFormData({
    student: placement.student_name,
    company: placement.company_name,
    position: placement.position || "",
    salary: placement.salary || "",
    joiningDate: placement.joining_date?.slice(0, 10),
    type: placement.placement_type,
    status: placement.status,
  });
  setShowModal(true);
};


  const handleUpdatePlacement = async () => {
  try {
    await API.put(`/hr/placements/${editId}`, {
      student_name: formData.student,
      company_name: formData.company,
      position: formData.position,
      salary:
        formData.salary === "" ? null : Number(formData.salary),
      joining_date: formData.joiningDate,
      placement_type: formData.type,
      status: formData.status,
    });

    fetchPlacements();
    resetModal();
  } catch (err) {
    console.error("Failed to update placement", err);
  }
};


  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/hr/placements/${id}`);
      fetchPlacements();
    } catch (err) {
      console.error("Failed to delete placement", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Placements</h1>
          <p className="text-gray-600">Track successful student placements and offers</p>
        </div>

        <button
          onClick={() => {
            setIsEdit(false);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg shadow cursor-pointer"
        >
          <Plus size={18} /> Add Placement
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-300 mb-8">
        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-3 hover:border-gray-500 hover:border-3">
          <Search className="text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by student name, company, or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full focus:outline-none text-gray-700"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b ">
            <tr>
              <th className="px-6 py-3">Student</th>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Position</th>
              <th className="px-6 py-3">Salary</th>
              <th className="px-6 py-3">Joining Date</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPlacements.map((p) => (
              <tr key={p.id} className="border-b border-gray-300 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{p.student_name}</td>
                <td className="px-6 py-4">{p.company_name}</td>
                <td className="px-6 py-4">{p.position}</td>
                <td className="px-6 py-4 text-green-600 font-semibold">{p.salary}</td>
                <td className="px-6 py-4">{p.joining_date.slice(0, 10)}</td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      p.placement_type === "Internship"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {p.placement_type}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      p.status === "Joined"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>

                <td className="px-6 py-4 flex items-center gap-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-gray-600 cursor-pointer hover:bg-gray-300 p-2 rounded-md"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-500 cursor-pointer hover:bg-gray-300 p-2 rounded-md"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-3 sm:p-4">
    <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg 
                    p-4 sm:p-6 
                    max-h-[95vh] sm:max-h-[90vh] 
                    overflow-y-auto">

      {/* Header */}
      <div className="flex justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b">
        <h2 className="text-lg sm:text-xl font-semibold">
          {isEdit ? "Edit Placement" : "Add New Placement"}
        </h2>
        <button onClick={resetModal} className="shrink-0">
          <X className="text-gray-500 hover:text-gray-700 cursor-pointer w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 gap-4">

        <div>
          <label className="block font-medium mb-1 text-sm sm:text-base">
            Student Name *
          </label>
          <input
            type="text"
            name="student"
            value={formData.student}
            onChange={handleChange}
            className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Company *
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Position *
            </label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Salary
            </label>
            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Joining Date *
            </label>
            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Placement Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            >
              <option>Full Time</option>
              <option>Internship</option>
              <option>Part Time</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm sm:text-base">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border rounded-lg p-2 sm:p-2.5 w-full text-sm sm:text-base"
            >
              <option>Offer Received</option>
              <option>Joined</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
        <button
          onClick={resetModal}
          className="border border-gray-300 px-4 py-2 rounded-lg 
                     hover:bg-gray-100 cursor-pointer w-full sm:w-auto"
        >
          Cancel
        </button>

        {isEdit ? (
          <button
            onClick={handleUpdatePlacement}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg 
                       hover:bg-blue-700 cursor-pointer w-full sm:w-auto"
          >
            Update Placement
          </button>
        ) : (
          <button
            onClick={handleAddPlacement}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg 
                       hover:bg-orange-600 cursor-pointer w-full sm:w-auto"
          >
            Add Placement
          </button>
        )}
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default StudentPlacements;
