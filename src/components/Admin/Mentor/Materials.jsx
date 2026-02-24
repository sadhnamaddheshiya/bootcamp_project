

import React, { useState, useEffect, useMemo } from "react";
import {
  FileText,
  Video,
  Presentation,
  StickyNote,
  Upload,
  ExternalLink,
  Edit,
  Trash2,
} from "lucide-react";
import MaterialsForm from "./MaterialsForm";
import API from "../../../api";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

const MaterialsList = () => {
  
  const { sessUserData } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.userData);
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const loadMaterials = async () => {
    try {
      const payload = { user_id: sessData.id };
      const res = await API.post("/auth/learning_materials/list", payload);

      if (res.data.status) setMaterials(res.data.data || []);
    } catch (error) {
      toast.error("Failed to load materials");
    }
  };

const loadCourses = async () => {
  try {
    const res = await API.post("/content/courses");
    if (res.data?.status) {
      setCourses(res.data.data || []);
    }
  } catch (error) {
    console.error("Course load error:", error);
  }
};


  useEffect(() => {
    Promise.all([
    loadMaterials(),
    loadCourses(),
  ]);
  }, []);



  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this material?")) return;
    try {
      const res = await API.post("/auth/learning_materials/delete", { id });
      if (res.data.status) {
        toast.success("Material deleted successfully!");
        loadMaterials();
      } else toast.error(res.data.message);
    } catch {
      toast.error("Delete failed!");
    }
  };

  const iconMap = {
    PDF: <FileText className="text-blue-500" size={20} />,
    Video: <Video className="text-red-500" size={20} />,
    Presentation: <Presentation className="text-purple-500" size={20} />,
    Notes: <StickyNote className="text-yellow-500" size={20} />,
  };

const courseMap = useMemo(() => {
  const map = {};
  courses.forEach((c) => {
    map[c.id] = c.category;
  });
  return map;
}, [courses]);


return(
<div className="min-h-screen px-2 py-2 ">
  {/* Header */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
        Learning Materials
      </h1>
      <p className="text-xs sm:text-sm text-slate-500 mt-1">
        Upload and manage course resources
      </p>
    </div>

    <button
      onClick={() => {
        setEditData(null);
        setShowForm(true);
      }}
      className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium shadow-sm"
    >
      <Upload size={16} /> Upload New Material
    </button>
  </div>

  {/* Modal Form */}
  {showForm && (
    <MaterialsForm
      closeForm={() => setShowForm(false)}
      loadMaterials={loadMaterials}
      editData={editData}
      courses={courses}
    />
  )}

  {/* Cards grid */}
  <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
    {materials.map((m) => (
      <div
        key={m.id}
        className="bg-white shadow-md rounded-2xl px-4 sm:px-5 py-4 border border-orange-100 relative hover:shadow-xl transition-shadow flex flex-col"
      >
        {/* Edit / Delete */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            className="text-slate-500 hover:text-blue-500"
            onClick={() => {
              setEditData(m);
              setShowForm(true);
            }}
          >
            <Edit size={16} />
          </button>
          <button
            className="text-slate-500 hover:text-red-500"
            onClick={() => handleDelete(m.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Type pill */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50">
            {iconMap[m.type] || <FileText className="text-slate-400" size={18} />}
          </div>
          <span className="text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-full bg-orange-50 text-orange-700 capitalize">
            {m.type?.toLowerCase()}
          </span>
        </div>

        {/* Title + description */}
        <h2 className="font-semibold text-base sm:text-lg text-slate-900 mb-1 line-clamp-2 sm:line-clamp-3">
          {m.title}
        </h2>
        <p className="text-[11px] sm:text-sm text-slate-600 mb-3 line-clamp-3">
          {m.description}
        </p>

        {/* Course & Topic */}
        <div className="space-y-1 text-[10px] sm:text-sm mb-2">
          <p>
            <span className="font-semibold text-slate-700">Course: </span>
            <span className="text-slate-600">{courseMap[m.course_id] || "—"}</span>
          </p>
          <p>
            <span className="font-semibold text-slate-700">Topic: </span>
            <span className="text-slate-600">{m.topic || "—"}</span>
          </p>
          {m.duration > 0 && (
            <p>
              <span className="font-semibold text-slate-700">Duration: </span>
              <span className="text-slate-600">{m.duration} mins</span>
            </p>
          )}
        </div>

        {/* Uploaded date */}
        <p className="text-[10px] sm:text-xs text-slate-400 mb-3">
          Uploaded {m.created_at ? new Date(m.created_at).toLocaleDateString() : ""}
        </p>

        {/* View button */}
        {m.material_path ? (
          <a
            href={m.material_path}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-auto flex justify-center items-center gap-1 sm:gap-2 
                      text-[10px] sm:text-sm text-orange-600 
                      border border-orange-200 rounded-lg 
                      py-1.5 sm:py-2 hover:bg-orange-50 transition-colors"
          >
            <ExternalLink size={12} /> View Material
          </a>
        ) : (
          <button
            disabled
            className="w-full mt-auto flex justify-center items-center gap-1 sm:gap-2 
                      text-[10px] sm:text-sm text-slate-400 
                      border border-slate-200 rounded-lg 
                      py-1.5 sm:py-2 cursor-not-allowed"
          >
            <ExternalLink size={12} /> No Link
          </button>
        )}

      </div>
    ))}
  </div>

  {materials.length === 0 && (
    <p className="text-[11px] sm:text-sm text-slate-500 mt-6">
      No materials uploaded yet. Click{" "}
      <span className="font-semibold text-orange-600">Upload New Material</span> to add one.
    </p>
  )}
</div>
);
};

export default MaterialsList;