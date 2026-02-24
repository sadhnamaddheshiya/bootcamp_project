import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import API from '../../../api';
import { toast } from "react-toastify";

const ScheduleSessionForm = ({ onClose, editData }) => {

  const [students, setStudents] = useState([]);
  const [counsellors, setCounsellors] = useState([]);

  const [formData, setFormData] = useState({
    id: null,
    student_id: "",
    counsellor_id: "",
    session_type: "",
    category: "",
    counselling_status: "1",
    date: "",
    time: "",
    meeting_link: "",
    notes: "",
  });

  const fetchDropdownData = async () => {
    try {
      const res = await API.post("/auth/counselling-dropdown-data");

      if (res.data.status) {
        setStudents(res.data.data.students || []);
        setCounsellors(res.data.data.counsellors || []);
      }

    } catch (err) {
      console.error("Dropdown fetch error:", err);
    }
  };

  // useEffect(() => {
  //   fetchDropdownData();
  // }, []);

  useEffect(() => {
    fetchDropdownData();
    if (editData) {
      setFormData({
        id: editData.id,
        student_id: editData.student_id,
        counsellor_id: editData.counsellor_id,
        session_type: editData.session_type,
        category: editData.category,
        counselling_status: String(editData.counselling_status),
        date: editData.date?.substring(0, 10),
        time: editData.time.substring(11, 16),
        meeting_link: editData.meeting_link || "",
        notes: editData.notes || ""
      });
    }
    fetchDropdownData();
  }, [editData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sessData = JSON.parse(sessionStorage.userData || "{}"); // Performed by user info

    const payload = {
      ...formData,
      student_id: Number(formData.student_id),
      counsellor_id: Number(formData.counsellor_id),
      counselling_status: Number(formData.counselling_status),
    };

    try {
      const res = await API.post("/auth/counselling", payload);

      if (res.data.status) {
        // --- ACTIVITY LOG LOGIC START ---
        // Agar status 'Completed' (2) par set kiya gaya hai
        if (Number(formData.counselling_status) === 2) {
          try {
            await API.post("/auth/activity-logs", {
              user_id: formData.student_id,
              typeName: "LEAD_COUNSELLING_COMPLETE",
              performed_by: sessData.id,
              description: `Counselling session marked as COMPLETED. Notes: ${formData.notes || "No additional notes."}`,
              lead_status: "HOT" // Counselling complete hone par lead status Hot hi rehti hai jab tak convert na ho
            });
          } catch (logErr) {
            console.error("Activity Log Error:", logErr);
          }
        }
        // --- ACTIVITY LOG LOGIC END ---

        toast.success(res.data.message);
        onClose();
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error("Something went wrong!");
      console.log(err);
    }
  };
  const inputClass = "w-full border border-orange-300 rounded-md p-2 focus:ring-2 focus:ring-orange-400 focus:outline-none";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="bg-white rounded-lg space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          {editData ? "Update Counselling Session" : "Schedule Counselling Session"}
        </h2>
        <button onClick={onClose}><X className="w-6 h-6" /></button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Student */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Student *</label>
          <select name="student_id" required value={formData.student_id} onChange={handleChange} className={inputClass}>
            <option value="">Select Student</option>
            {students.map(s => (
              <option key={s.id} value={s.id}>
                {s.fullname}
              </option>
            ))}
          </select>
        </div>

        {/* Counsellor */}
        <div>
          <label className={labelClass}>Counsellor *</label>
          <select name="counsellor_id" required value={formData.counsellor_id} onChange={handleChange} className={inputClass}>
            <option value="">Select Counsellor</option>
            {counsellors.map(c => (
              <option key={c.id} value={c.id}>
                {c.fullname}
              </option>
            ))}
          </select>
        </div>
      </div>
        {/* Session Type */}
        <div>
          <label className={labelClass}>Session Type *</label>
          <input type="text" name="session_type" required value={formData.session_type} onChange={handleChange} className={inputClass} placeholder="Online / Offline" />
        </div>

        {/* Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Category *</label>
          <input type="text" name="category" required value={formData.category} onChange={handleChange} className={inputClass} placeholder="Career, Admission..." />
        </div>

        {/* Status */}
        <div>
          <label className={labelClass}>Status *</label>
          <select name="counselling_status" required value={formData.counselling_status} onChange={handleChange} className={inputClass}>
            <option value="1">Scheduled</option>
            <option value="2">Completed</option>
            <option value="3">Missed</option>
            <option value="4">Cancelled</option>
          </select>
        </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Date *</label>
            <input type="date" name="date" required value={formData.date} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Time *</label>
            <input type="time" name="time" required value={formData.time} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        {/* Meeting Link */}
        <div>
          <label className={labelClass}>Meeting Link</label>
          <input type="text" name="meeting_link" value={formData.meeting_link} onChange={handleChange} className={inputClass} />
        </div>

        {/* Notes */}
        <div>
          <label className={labelClass}>Notes</label>
          <textarea name="notes" rows="3" value={formData.notes} onChange={handleChange} className={inputClass}></textarea>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={onClose} className="border px-4 py-2 rounded-md">
            Cancel
          </button>
          <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded-md">
            {editData ? "Update" : "Save"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ScheduleSessionForm;
