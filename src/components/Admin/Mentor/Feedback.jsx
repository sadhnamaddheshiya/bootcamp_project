import React, { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, CalendarDays, Zap, Clock, Shield } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";
import StudentEvaluationForm from "./FeedbackForm";


const getInitials = (name) => {
  if (!name) return 'A';
  const parts = name.split(' ');
  if (parts.length > 1) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0][0].toUpperCase();
};


const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

const StudentEvaluation = () => {

  const [showForm, setShowForm] = useState(false);
  const [evaluations, setEvaluations] = useState([]);
  const [editData, setEditData] = useState(null);

  const fetchEvaluations = async () => {
    try {
      const res = await API.post("/auth/student_evaluation-list");
      if (res.data.status) {
        setEvaluations(res.data.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // useEffect(() => {
  //   fetchEvaluations();
  // }, []);

    useEffect(() => {
      Promise.all([
        fetchEvaluations(),
      ]);
    }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const res = await API.post("/auth/student_evaluation-delete", { id });
      if (res.data.status) {
        toast.success("Deleted successfully!");
        fetchEvaluations();
      }
    } catch {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="min-h-screen">
      <div className="flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-4 mb-8">
        <div>
        <h1 className="text-3xl font-bold">Feedback & Evaluation</h1>
        <p className="text-gray-600">Provide grades and submit evaluations to admin</p>
        </div>

        {!showForm && (
          <button
            onClick={() => {
                setEditData(null);
                setShowForm(true);
            }}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
          >
            <Plus size={18} /> Create Evaluation
            </button>
        )}
      </div>

      {/* Modal Style Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999] p-4 md:px-4"> {/* Added p-4 for mobile spacing */}
          <div className="w-full max-w-2xl">
            <StudentEvaluationForm
              editData={editData}
              onClose={() => {
                setShowForm(false);
                setEditData(null);
                fetchEvaluations();
              }}
            />
          </div>
        </div>
      )}

      {/* Evaluation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {evaluations.map((ev) => (
          <div
            key={ev.id}
            className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition"
          >
            {/* 1. Student Header Section */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center text-lg font-bold text-orange-800">
                  {getInitials(ev.student_name)}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 leading-none">
                    {ev.student_name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {ev.course_name || "Web Development"}
                  </p>
                </div>
              </div>

              {/* Actions (Edit/Delete) */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditData(ev);
                    setShowForm(true);
                  }}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <Edit2 className="text-blue-600" size={18} />
                </button>
                <button onClick={() => handleDelete(ev.id)} className="p-1 rounded-full hover:bg-gray-100">
                  <Trash2 className="text-red-600" size={18} />
                </button>
              </div>
            </div>

            {/* 2. Evaluation Period */}
            <div className="mb-5">
              <p className="text-sm text-gray-500 font-medium mb-1">Evaluation Period</p>
              <div className="flex items-center text-lg font-semibold text-gray-800">
                <CalendarDays size={18} className="text-orange-500 mr-2" />
                {ev.evaluation_period}
              </div>
            </div>

            {/* 3. Grading Grid  */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-sm mb-6 pb-6 border-b border-gray-100">
              {/* Item 1: Attendance */}
              <GradeItem title="Attendance" value={`${ev.attendance_perc}%`} icon={Clock} />

              {/* Item 2: Technical Skills */}
              <GradeItem title="Technical Skills" value={`${ev.technical_rating}/10`} icon={Zap} />

              {/* Item 3: Participation */}
              <GradeItem title="Participation" value={`${ev.participation_rating}/10`} icon={Shield} />

              {/* Item 4: Assignments */}
              <GradeItem title="Assignments" value={`${ev.assignment_rating}/10`} icon={Edit2} />
            </div>

            {/* 4. Strengths */}
            <div className="mb-6">
              <h4 className="text-base font-semibold text-gray-900 mb-2">Strengths</h4>
              <p className="text-sm text-gray-700">{ev.strength}</p>
            </div>

            {/* 5. Areas for Improvement */}
            <div className="mb-6">
              <h4 className="text-base font-semibold text-gray-900 mb-2">Areas for Improvement</h4>
              <p className="text-sm text-gray-700">{ev.improvement_area}</p>
            </div>

            {/* 6. Created Date */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Created {formatDate(ev.created_at)}
              </p>
              <span className={`inline-block text-xs px-3 py-1 rounded-full font-medium ${ev.overall_progress === 'Excellent' ? 'bg-green-100 text-green-700' :
                  ev.overall_progress === 'Good' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                }`}>
                {ev.overall_progress}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

const GradeItem = ({ title, value, icon: Icon }) => (
  <div className="flex flex-col">
    <p className="text-sm text-gray-500 font-medium leading-none mb-1">{title}</p>
    <div className="flex items-center text-lg font-semibold text-gray-900">

      <span className="text-xl font-bold text-orange-600 mr-2">{value.split('/')[0]}</span>
      {value.includes('/') ? <span className="text-gray-500">/{value.split('/')[1]}</span> : null}
    </div>
  </div>
);


export default StudentEvaluation;