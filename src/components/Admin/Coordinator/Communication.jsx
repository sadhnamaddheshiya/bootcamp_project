import React, { useState } from "react";
import { Plus, X, AlertCircle, Calendar, Pencil } from "lucide-react";

const Communication = () => {
  const [updates, setUpdates] = useState([
    {
      id: 1,
      title: "Upcoming Hiring Drive - TechCorp",
      category: "Hiring Drive",
      date: "2025-02-05",
      audience: "All Eligible Students",
      content:
        "TechCorp is visiting our campus on Feb 5 for campus recruitment. They’re hiring for Full Stack Developer roles. Eligibility: Completed bootcamp with 80%+ attendance. Register now!",
      urgent: true,
    },
    {
      id: 2,
      title: "Mock Interview Session - January Batch",
      category: "Mock Interview",
      date: "2025-01-25",
      audience: "January 2025 Batch",
      content:
        "Attention January batch students! Mock interview sessions will be conducted on Jan 25-26. Industry experts from top tech companies will conduct one-on-one sessions. Please register by Jan 20.",
      urgent: false,
    },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    audience: "",
    content: "",
    urgent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.date || !formData.content) {
      alert("Please fill all required fields!");
      return;
    }

    if (editingId) {
      // Update existing
      setUpdates(
        updates.map((item) =>
          item.id === editingId ? { ...item, ...formData } : item
        )
      );
    } else {
      // Add new
      const newUpdate = { id: Date.now(), ...formData };
      setUpdates([newUpdate, ...updates]);
    }

    setModalOpen(false);
    setEditingId(null);
    setFormData({
      title: "",
      category: "",
      date: "",
      audience: "",
      content: "",
      urgent: false,
    });
  };

  const handleEdit = (update) => {
    setEditingId(update.id);
    setFormData(update);
    setModalOpen(true);
  };

  return (
    <div className="bg-[#fffaf5] min-h-screen p-6 sm:p-10">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span role="img" aria-label="bell">
              🔔
            </span>
            Communication Hub
          </h1>
          <p className="text-gray-600">
            Share updates and announcements with students
          </p>
        </div>

        <button
          onClick={() => {
            setModalOpen(true);
            setEditingId(null);
            setFormData({
              title: "",
              category: "",
              date: "",
              audience: "",
              content: "",
              urgent: false,
            });
          }}
          className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2.5 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={18} /> Create Update
        </button>
      </div>

      {/* Create/Edit Form */}
      {modalOpen && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              {editingId ? "Edit Update" : "Create New Update"}
            </h2>
            <button
              onClick={() => setModalOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter title"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Category + Date */}
            <div className="flex gap-4 flex-col sm:flex-row">
              <div className="w-full sm:w-1/2">
                <label className="block text-sm font-medium mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="">Select Category</option>
                  <option value="Hiring Drive">Hiring Drive</option>
                  <option value="Mock Interview">Mock Interview</option>
                  <option value="Announcement">Announcement</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Placement Update">Placement Update</option>
                </select>
              </div>

              <div className="w-full sm:w-1/2">
                <label className="block text-sm font-medium mb-1">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Audience */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Target Audience
              </label>
              <input
                type="text"
                name="audience"
                value={formData.audience}
                onChange={handleChange}
                placeholder="e.g. Batch 2024, All Students"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Content <span className="text-red-500">*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Detailed message..."
                className="w-full border rounded-lg px-3 py-2 h-28 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Urgent Checkbox */}
            <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
              <input
                type="checkbox"
                name="urgent"
                checked={formData.urgent}
                onChange={handleChange}
                className="accent-red-500 w-5 h-5"
              />
              <span className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={16} /> Mark as Urgent
              </span>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition"
              >
                {editingId ? "Update" : "Publish"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Updates List */}
      <div className="space-y-6">
        {updates.map((update) => (
          <div
            key={update.id}
            onClick={() => handleEdit(update)}
            className={`cursor-pointer rounded-xl shadow-md border-l-4 ${
              update.urgent
                ? "border-red-500 bg-red-50"
                : "border-gray-200 bg-white"
            } p-5 transition hover:shadow-lg`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  {update.title}{" "}
                  <Pencil size={16} className="text-gray-400 hover:text-gray-600" />
                </h2>
                <div className="flex gap-3 mt-2 flex-wrap">
                  <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full capitalize">
                    {update.category}
                  </span>
                  {update.audience && (
                    <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1">
                      👥 {update.audience}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-gray-600 flex items-center gap-1 text-sm">
                <Calendar size={16} /> {update.date}
              </div>
            </div>
            <p className="text-gray-700 mt-3 leading-relaxed">
              {update.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Communication;
