import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import API from "../../../api";


const PlacementDrives = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    employer_id: "",
    drive_name: "",
    location: "",
    job_type: "Full Time",
    salary: "",
    drive_date: "",
    deadline: "",
    job_status: "Open",
    description: "",
    created_by: 1,
    status: 1,
  };

  const [formData, setFormData] = useState(emptyForm);
  const [drives, setDrives] = useState([]);
  const [employers, setEmployers] = useState([]); // Dynamic list state

  // -------------------------
  // FETCH EMPLOYERS (From Recruitment API)
  // -------------------------
  const fetchEmployers = async () => {
    try {
      const res = await API.get("/hr/employer");
      if (res.data?.success || res.data?.data) {
        setEmployers(res.data.data);
      }
    } catch (err) {
      console.error("FETCH EMPLOYERS ERROR:", err);
    }
  };

  // -------------------------
  // FETCH DRIVES
  // -------------------------
  const fetchDrives = async () => {
    try {
      const res = await API.get("/hr/get-placement-drives");
      if (res.data?.success) {
        const mapped = res.data.data.map((d) => ({
          ...d,
          drive_date: d.drive_date ? d.drive_date.split("T")[0] : "",
          deadline: d.deadline ? d.deadline.split("T")[0] : "",
        }));
        setDrives(mapped);
      }
    } catch (err) {
      console.error("GET ERROR:", err);
      alert("Failed to fetch drives.");
    }
  };

  useEffect(() => {
    fetchDrives();
    fetchEmployers();
  }, []);

  // Helper function to get Company Name
  const getCompanyName = (id) => {
    const emp = employers.find((e) => Number(e.id) === Number(id));
    return emp ? emp.companyName : "N/A";
  };

  // -------------------------
  // SEARCH
  // -------------------------
  const filteredDrives = drives.filter((d) => {
    const q = searchTerm.trim().toLowerCase();
    const companyName = getCompanyName(d.employer_id).toLowerCase();
    if (!q) return true;
    return (
      (d.drive_name || "").toLowerCase().includes(q) ||
      (d.location || "").toLowerCase().includes(q) ||
      companyName.includes(q)
    );
  });

  // -------------------------
  // HANDLERS
  // -------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

 const validateRequired = () => {
  if (!formData.drive_name || !formData.job_type || !formData.drive_date || !formData.employer_id || formData.status === "") {
    alert("Please fill all required fields: Company, Drive Name, Job Type, Date and Status");
    return false;
  }
  return true;
};

// handleCreateDrive mein ye console zaroori hai error dekhne ke liye
const handleCreateDrive = async () => {
  console.log("SUBMITTING PAYLOAD:", formData); // Isse check karein drive_name empty toh nahi?

  if (!formData.drive_name || formData.drive_name.trim() === "") {
    alert("Drive Name is required!");
    return;
  }

  const payload = {
    employer_id: Number(formData.employer_id),
    drive_name: formData.drive_name.trim(),
    location: formData.location || "",
    job_type: formData.job_type || "Full Time",
    salary: formData.salary ? Number(formData.salary) : 0,
    drive_date: formData.drive_date,
    deadline: formData.deadline || null,
    job_status: formData.job_status || "Open",
    description: formData.description || "",
    created_by: 1,
    status: formData.status === "" ? 1 : Number(formData.status)
  };

  try {
    const { data } = await API.post("/hr/add-placement-drive", payload);
    if (data.success) {
      alert("Drive Created Successfully!");
      setShowModal(false);
      setFormData(emptyForm);
      fetchDrives();
    }
  } catch (err) {
    console.error("BACKEND ERROR:", err.response?.data);
    alert(err.response?.data?.message || "Something went wrong");
  }
};

  const openEdit = (id) => {
    const d = drives.find((x) => x.id === id);
    if (!d) return;
    setEditId(id);
    setFormData(d);
    setShowEditModal(true);
  };

 const handleSaveEdit = async () => {
  // Check karein kya saari fields bhari hain
  if (!formData.drive_name || !formData.employer_id) {
    alert("Company and Drive Name are required!");
    return;
  }

  // Frontend se saaf-saaf data bhejein
  const payload = {
    employer_id: Number(formData.employer_id),
    drive_name: formData.drive_name,
    location: formData.location,
    job_type: formData.job_type,
    salary: Number(formData.salary) || 0,
    drive_date: formData.drive_date,
    deadline: formData.deadline,
    job_status: formData.job_status,
    description: formData.description,
    status: Number(formData.status),
  };

  try {
    const { data } = await API.put(`/hr/update-placement-drive/${editId}`, payload);
    if (data.success) {
      alert("Updated Successfully");
      setShowEditModal(false);
      fetchDrives();
    }
  } catch (err) {
    console.error("Frontend Update Error:", err.response?.data);
    alert("Update failed: " + (err.response?.data?.message || "Check console"));
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this drive?")) return;
    try {
      const { data } = await API.delete(`/hr/delete-placement-drive/${id}`);
      if (data?.success) {
        alert("Deleted");
        fetchDrives();
      }
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Placement Drives</h1>
          <p className="text-gray-600 mt-1">Manage campus recruitment drives</p>
        </div>
        <button
          onClick={() => { setFormData(emptyForm); setShowModal(true); }}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold flex items-center gap-2 px-5 py-2.5 rounded-lg shadow"
        >
          <Plus size={18} /> Create Drive
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-5 rounded-lg shadow-sm mb-8">
        <div className="flex items-center border rounded-lg px-4 py-3">
          <Search className="text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search drives or companies..."
            className="w-full outline-none ml-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">Company Name</th>
              <th className="px-6 py-3 text-left">Drive Name</th>
              <th className="px-6 py-3 text-left">Location</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Job Status</th>
              <th className="px-6 py-3 text-left">Salary</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {filteredDrives.length > 0 ? (
              filteredDrives.map((drive) => (
                <tr key={drive.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-orange-600">{getCompanyName(drive.employer_id)}</td>
                  <td className="px-6 py-4">{drive.drive_name}</td>
                  <td className="px-6 py-4">{drive.location}</td>
                  <td className="px-6 py-4">{drive.job_type}</td>
                  <td className="px-6 py-4">{drive.drive_date}</td>
                  <td className="px-6 py-4">{drive.job_status}</td>
                  <td className="px-6 py-4">{drive.salary}</td>
                  <td className="px-6 py-4 flex items-center gap-3 justify-center">
                    <Pencil className="w-5 h-5 text-blue-600 cursor-pointer" onClick={() => openEdit(drive.id)} />
                    <Trash2 className="w-5 h-5 text-red-600 cursor-pointer" onClick={() => handleDelete(drive.id)} />
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" className="text-center text-gray-400 py-8">No placement drives found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODALS */}
      {showModal && (
        <DriveModal
          title="Create New Placement Drive"
          buttonLabel="Create Drive"
          formData={formData}
          handleChange={handleChange}
          onSubmit={handleCreateDrive}
          onClose={() => setShowModal(false)}
          employers={employers}
        />
      )}

      {showEditModal && (
        <DriveModal
          title="Edit Placement Drive"
          buttonLabel="Save Changes"
          formData={formData}
          handleChange={handleChange}
          onSubmit={handleSaveEdit}
          onClose={() => setShowEditModal(false)}
          employers={employers}
        />
      )}
    </div>
  );
};

// ---------------------------------------------------
// MODAL COMPONENT (SABHI FIELDS KE SAATH)
// ---------------------------------------------------
const DriveModal = ({ title, buttonLabel, formData, handleChange, onSubmit, onClose, employers }) => (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
    <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4 pb-3 border-b">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <X onClick={onClose} className="text-gray-500 cursor-pointer hover:text-gray-700" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* DYNAMIC EMPLOYER DROPDOWN */}
        <div>
      <label className="block text-sm font-bold mb-1">Company Name*</label>
      <select 
        name="employer_id" 
        // Isse ensure hoga ki dropdown hamesha state se sync rahe
        value={formData.employer_id || ""} 
        onChange={handleChange} 
        className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-orange-500 outline-none"
      >
        <option value="">-- Select Company --</option>
        {employers.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.companyName} {/* Display name, but value is ID */}
          </option>
        ))}
      </select>
    </div>

        {/* DRIVE NAME - Fix: Added Label and Container */}
        <div>
          <label className="block text-sm font-medium text-black mb-1">Drive Name*</label>
          <input 
            type="text" 
            name="drive_name" 
            value={formData.drive_name || ""} 
            onChange={handleChange} 
            className="border w-full p-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" 
            placeholder="Enter Drive Name"
          />
        </div>

        {/* LOCATION */}
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} className="border w-full p-2 rounded-lg" />
        </div>

        {/* JOB TYPE */}
        <div>
          <label className="block text-sm font-medium mb-1">Job Type*</label>
          <select name="job_type" value={formData.job_type} onChange={handleChange} className="border w-full p-2 rounded-lg">
            <option value="Full Time">Full Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
            <option value="Part Time">Part Time</option>
          </select>
        </div>

        {/* SALARY */}
        <div>
          <label className="block text-sm font-medium mb-1">Salary Package</label>
          <input type="number" name="salary" value={formData.salary} onChange={handleChange} className="border w-full p-2 rounded-lg" />
        </div>

        {/* DRIVE DATE */}
        <div>
          <label className="block text-sm font-medium mb-1">Drive Date*</label>
          <input type="date" name="drive_date" value={formData.drive_date} onChange={handleChange} className="border w-full p-2 rounded-lg" />
        </div>

        {/* DEADLINE */}
        <div>
          <label className="block text-sm font-medium mb-1">Deadline</label>
          <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="border w-full p-2 rounded-lg" />
        </div>

        {/* JOB STATUS (Open/Closed) */}
        <div>
          <label className="block text-sm font-medium mb-1">Job Status</label>
          <select name="job_status" value={formData.job_status} onChange={handleChange} className="border w-full p-2 rounded-lg">
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        {/* ACTIVE STATUS (0/1) */}
        <div>
          <label className="block text-sm font-medium mb-1">Status (Active/Inactive)*</label>
          <select 
            name="status" 
            value={String(formData.status)} 
            onChange={handleChange} 
            className="border w-full p-2 rounded-lg bg-white"
          >
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="mt-4">
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border w-full p-2 rounded-lg"
          rows="3"
        ></textarea>
      </div>

      <div className="flex justify-end mt-6 gap-3">
        <button onClick={onClose} className="border px-4 py-2 rounded-lg hover:bg-gray-100">Cancel</button>
        <button onClick={onSubmit} className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 font-bold">
          {buttonLabel}
        </button>
      </div>
    </div>
  </div>
);

export default PlacementDrives;