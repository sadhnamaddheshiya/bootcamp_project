import React, { useState, useEffect, useContext } from "react";
import { Video, X } from "lucide-react";
import { toast } from "react-toastify";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";

const SessionForm = ({ formData: initialData, closeModal, refreshSessions }) => {
  const { sessUserData } = useContext(AuthContext);
  const sessData = JSON.parse(sessionStorage.userData);


  const STATUS = ["Scheduled", "Ongoing", "Completed", "Cancelled"];

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    description: "",
    course_id: "",
    session_date: "",
    session_time: "",
    duration: "",
    meeting_link: "",
    session_status: "",
  });

  const [courses, setCourses] = useState([]);
  const [submitting, setSubmitting] = useState(false);


  const fetchCourses = async () => {
    try {
      const res = await API.post("/content/courses", {});
      setCourses(res.data.data || []);
    } catch (error) {
      toast.error("Failed to fetch courses.");
    }
  };

  // useEffect(() => {
  //   fetchCourses();
  // }, []);


  useEffect(() => {
    fetchCourses();
    if (initialData) {
    const formattedDate = initialData.session_date
      ? new Date(initialData.session_date).toISOString().split("T")[0]
      : "";
      setFormData({
        id: initialData.id ?? null,
        title: initialData.title ?? "",
        description: initialData.description ?? "",
        course_id: initialData.course_id ? String(initialData.course_id) : "",
        session_date: formattedDate,
        session_time: initialData.session_time ?? "",
        duration: initialData.duration ?? "",
        meeting_link: initialData.meeting_link ?? "",
        session_status: initialData.session_status ?? "",
      });
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.course_id) {
      toast.error("Please select a course");
      return;
    }

    setSubmitting(true);

    const payload = {
      id: formData.id || undefined,
      course_id: parseInt(formData.course_id, 10),
      mentor_id: sessData.id,
      title: formData.title,
      description: formData.description,
      session_date: formData.session_date,
      session_time: formData.session_time.substring(0, 5),
      duration: Number(formData.duration) || 0,
      meeting_link: formData.meeting_link,
      session_status:formData.session_status,
    };

    try {
      const res = await API.post("/auth/online_session", payload);
      if (res?.data?.status) {
        toast.success(formData.id ? "Session updated!" : "Session created!");
        closeModal();
        refreshSessions();
      } else {
        toast.error(res?.data?.message || "Something went wrong");
      }
    } catch (err) {
      console.error("handleSubmit:", err);
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999] px-4 ">
      <div className="bg-white rounded-2xl w-full max-w-md sm:max-w-lg md:max-w-2xl p-4 sm:p-6 md:p-8 shadow-xl relative overflow-y-auto max-h-[90vh]">
        
    {/* Close Button */}
    <button
      onClick={closeModal}
      className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
    >
      <X size={20} />
    </button>

    {/* Header */}
    <div className="flex items-center gap-2 mb-6">
      <div className="p-3 bg-orange-100 rounded-xl">
        <Video className="text-orange-500" size={20} />
      </div>
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
        {formData.id ? "Edit Session" : "Schedule New Session"}
      </h2>
    </div>

    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Session Title */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Session Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          value={formData.title}
          onChange={(e) =>
            setFormData({ ...formData, title: e.target.value })
          }
        />
      </div>

      {/* Description */}
      <div>
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea
          rows="3"
          className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            required
            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={formData.session_date}
            onChange={(e) =>
              setFormData({ ...formData, session_date: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Time <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            required
            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={formData.session_time}
            onChange={(e) =>
              setFormData({ ...formData, session_time: e.target.value })
            }
          />
        </div>
      </div>

      {/* Duration & Session */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">
            Duration (minutes)
          </label>
          <input
            type="number"
            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={formData.duration}
            onChange={(e) =>
              setFormData({ ...formData, duration: e.target.value })
            }
          />
        </div>

        <div>
        
        <label className="text-sm font-medium text-gray-700">
          Session Status
        </label>
        <select
          className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none bg-white focus:ring-2 focus:ring-orange-400"
          value={formData.session_status}
          onChange={(e) => setFormData({ ...formData, session_status: e.target.value })}
        >
        <option value="">Select Session Status</option>
          {STATUS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      </div>

      {/* Course */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Course <span className="text-red-500">*</span>
          </label>
          <select
            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none bg-white focus:ring-2 focus:ring-orange-400"
            value={formData.course_id}
            onChange={(e) =>
              setFormData({ ...formData, course_id: e.target.value })
            }
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.category}
              </option>
            ))}
          </select>
        </div>

      {/* Meeting Link */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Meeting Link
        </label>
        <input
          type="url"
          className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          value={formData.meeting_link}
          onChange={(e) =>
            setFormData({ ...formData, meeting_link: e.target.value })
          }
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-6">
        <button
          type="button"
          onClick={closeModal}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 disabled:opacity-60"
        >
          {submitting
            ? "Please wait..."
            : formData.id
            ? "Save Changes"
            : "Schedule Session"}
        </button>
      </div>
    </form>
  </div>
</div>

  );
};

export default SessionForm;
