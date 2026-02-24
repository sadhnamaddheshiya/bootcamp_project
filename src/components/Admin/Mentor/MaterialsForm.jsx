
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";


const MaterialsForm = ({ closeForm, editData, loadMaterials, courses = [] }) => {

const { sessUserData } = useContext(AuthContext);
const sessData = JSON.parse(sessionStorage.userData);
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    description: "",
    type: "PDF",
    topic: "",
    duration: "",
    course_id: "",
    material_path: "",
    created_by: sessData.id,

  });

  const [file, setFile] = useState(null);

  useEffect(() => {
    if (editData) {
      setFormData({
        id: editData.id,
        title: editData.title || "",
        description: editData.description || "",
        type: editData.type || "PDF",
        topic: editData.topic || "",
        duration: editData.duration || "",
        course_id: editData.course_id || "",
        material_path: editData.material_path || "",
        created_by: editData?.created_by || sessData.id,

      });
    } else {
      setFormData((prev) => ({
        ...prev,
        id: null,
        title: "",
        description: "",
        type: "PDF",
        topic: "",
        duration: "",
        course_id: "",
      }));
      setFile(null);
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
const fd = new FormData();

Object.keys(formData).forEach((key) => {
  fd.append(key, formData[key]);
});

if (file) fd.append("file", file);

const payload = {
  ...formData,
  created_by: sessData.id,
  duration: formData.type === "Video" ? Number(formData.duration) || 0 : 0,
  course_id: formData.course_id ? Number(formData.course_id) : null,
};


    try {

      const res = await API.post("/auth/learning_materials", payload);
      if (res.data.status) {
        toast.success(res.data.message);
        loadMaterials();
        closeForm();
      } else toast.error(res.data.message);
    } catch (err) {
      toast.error("Failed to save!");
    }
  };

 return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999] px-4 ">
      <div className="bg-white rounded-2xl w-full max-w-md sm:max-w-lg md:max-w-2xl p-4 sm:p-6 md:p-8 shadow-xl relative overflow-y-auto max-h-[90vh]">
        <button
          className="absolute right-4 top-4 text-slate-500 hover:text-slate-800"
          onClick={closeForm}
        >
          <X size={20} />
        </button>

        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 text-slate-900">
          {editData ? "Edit Learning Material" : "Upload Learning Material"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
              Title *
            </label>
            <input
              className="border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
              placeholder="e.g., Introduction to React Hooks"
              value={formData.title}
              required
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
              Description
            </label>
            <textarea
              className="border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
              rows={3}
              placeholder="Brief description of the material"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Material Link */}
          <div>
            <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
              Material Link (Drive / Website / YouTube)
            </label>
            <input
              type="url"
              className="border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
              placeholder="https://drive.google.com/..."
              value={formData.material_path}
              onChange={(e) =>
                setFormData({ ...formData, material_path: e.target.value })
              }
            />
          </div>

          {/* Type + Course */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
                Type
              </label>
              <select
                className="border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white"
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value,
                    duration: e.target.value === "Video" ? formData.duration : "",
                  })
                }
              >
                <option value="PDF">PDF</option>
                <option value="Video">Video</option>
                <option value="Presentation">Presentation</option>
                <option value="Notes">Notes</option>
              </select>
            </div>

            <div>
              <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
                Course
              </label>
              <select
                className="border w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base"
                value={formData.course_id || ""}
                onChange={(e) => setFormData({ ...formData, course_id: Number(e.target.value) })}
              >
                <option value="">Select Course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Topic + Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
                Topic
              </label>
              <input
                className="border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
                placeholder="e.g., React Basics"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm sm:text-base font-medium text-slate-700 block mb-1">
                Duration (for videos)
              </label>
              <input
                className={`border border-slate-200 w-full px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-orange-400 ${
                  formData.type !== "Video" ? "bg-slate-50 cursor-not-allowed" : ""
                }`}
                placeholder="e.g., 45 mins"
                value={formData.duration}
                disabled={formData.type !== "Video"}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeForm}
              className="w-full sm:w-auto px-4 py-2 rounded-lg border border-slate-200 text-sm sm:text-base text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm sm:text-base font-medium shadow-sm"
            >
              {editData ? "Update" : "Upload"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaterialsForm;