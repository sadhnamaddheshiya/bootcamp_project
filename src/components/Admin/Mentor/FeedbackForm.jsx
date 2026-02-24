import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";

const StudentEvaluationForm = ({ onClose, editData }) => {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    id: null,
    student_id: "",
    evaluation_period: "",
    attendance_perc: "",
    overall_progress: "Good",
    technical_rating: "",
    participation_rating: "",
    assignment_rating: "",
    strength: "",
    improvement_area: "",
    comments: "",
  });


  const fetchDropdownData = async () => {
    try {
      const res = await API.post("/auth/student_evaluation-dropdown-data");
      if (res.data.status) {
        setStudents(res.data.data.students || []);
      }
    } catch (err) {
      console.error("Dropdown Error:", err);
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
        evaluation_period: editData.evaluation_period || "",
        attendance_perc: editData.attendance_perc || "",
        overall_progress: editData.overall_progress || "Good",
        technical_rating: editData.technical_rating || "",
        participation_rating: editData.participation_rating || "",
        assignment_rating: editData.assignment_rating || "",
        strength: editData.strength || "",
        improvement_area: editData.improvement_area || "",
        comments: editData.comments || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      student_id: Number(formData.student_id),
      attendance_perc: Number(formData.attendance_perc),
      technical_rating: Number(formData.technical_rating),
      participation_rating: Number(formData.participation_rating),
      assignment_rating: Number(formData.assignment_rating),
    };

    try {
      const res = await API.post("/auth/student_evaluation", payload);
      if (res.data.status) {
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

  const inputClass =
    "w-full border border-orange-300 rounded-md p-2 focus:ring-2 focus:ring-orange-400 focus:outline-none";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

return (
  <div className="bg-white rounded-2xl  p-4 sm:p-6 md:p-8 shadow-xl relative overflow-y-auto max-h-[90vh]">
        
    <div className="flex justify-between items-center pb-3">
      <h2 className="text-xl font-semibold text-gray-800">
        {editData ? "Update Student Evaluation" : "Create Student Evaluation"}
      </h2>
      <button onClick={onClose}>
        <X />
      </button>
    </div>

    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Student & Period */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Select Student *</label>
          <select
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Choose a student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullname}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Evaluation Period *</label>
          <input
            name="evaluation_period"
            value={formData.evaluation_period}
            onChange={handleChange}
            placeholder="e.g. Month 1 - January"
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Attendance & Progress */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Attendance (%)</label>
          <input
            type="number"
            name="attendance_perc"
            value={formData.attendance_perc}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Overall Progress</label>
          <select
            name="overall_progress"
            value={formData.overall_progress}
            onChange={handleChange}
            className={inputClass}
          >
            <option>Good</option>
            <option>Excellent</option>
            <option>Average</option>
            <option>Needs Improvement</option>
          </select>
        </div>
      </div>

      {/* Ratings */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Technical Skills (1-10)</label>
          <input className={inputClass} name="technical_rating" type="number" placeholder="Technical (1-10)" value={formData.technical_rating} onChange={handleChange} />
        </div>
        <div>
          <label className={labelClass}>Participation (1-10)</label>
          <input className={inputClass} name="participation_rating" type="number" placeholder="Participation (1-10)" value={formData.participation_rating} onChange={handleChange} />
        </div>
        <div>
          <label className={labelClass}>Assignment Quality (1-10) </label>
          <input className={inputClass} name="assignment_rating" type="number" placeholder="Assignments (1-10)" value={formData.assignment_rating} onChange={handleChange} />
        </div>
      </div>

      {/* Textareas */}
      <label className={labelClass}>Strengths</label>
      <textarea className={inputClass} name="strength" placeholder="Strengths" value={formData.strength} onChange={handleChange} />
      <label className={labelClass}>Areas for Improvement</label>
      <textarea className={inputClass} name="improvement_area" placeholder="Areas for Improvement" value={formData.improvement_area} onChange={handleChange} />
      <label className={labelClass}>Additional Comments</label>
      <textarea className={inputClass} name="comments" placeholder="Additional Comments" value={formData.comments} onChange={handleChange} />

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onClose} className="border px-4 py-2 rounded-md">
          Cancel
        </button>
        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md">
          {editData ? "Update" : "Save"}
        </button>
      </div>

    </form>
  </div>
);
};

export default StudentEvaluationForm;
