import React, { useEffect, useState } from "react";

// FeedbackReports.jsx
// Single-file React component (TailwindCSS required in the project)

function FeedbackReports() {
  // Dummy seed data
  const seedFeedback = [
    {
      id: 1,
      name: "Prince",
      email: "pppp@gmail.com",
      type: "course content",
      rating: 1,
      comment: "hye",
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      name: "Riya",
      email: "riya@example.com",
      type: "instructor",
      rating: 5,
      comment: "Great support and explanation!",
      createdAt: new Date().toISOString(),
    },
  ];

  const seedReports = [
    {
      id: 1,
      title: "Weekly Progress - Team A",
      type: "Weekly",
      period: "Jan 2025",
      submittedTo: "Admin",
      content: "Team A completed modules 1 & 2. Some blockers in integration.",
      createdAt: new Date().toISOString(),
    },
  ];

  // State
  const [activeTab, setActiveTab] = useState("feedback"); // 'feedback' | 'reports'
  const [feedbacks, setFeedbacks] = useState(seedFeedback);
  const [reports, setReports] = useState(seedReports);

  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // form states for feedback
  const initialFeedbackForm = {
    name: "",
    email: "",
    type: "General",
    rating: 5,
    comment: "",
  };
  const [feedbackForm, setFeedbackForm] = useState(initialFeedbackForm);

  // form states for report
  const initialReportForm = {
    title: "",
    type: "Weekly",
    period: "",
    submittedTo: "",
    content: "",
  };
  const [reportForm, setReportForm] = useState(initialReportForm);

  // computed stats
  const totalFeedback = feedbacks.length;
  const avgRating =
    totalFeedback === 0
      ? 0
      : Math.round((feedbacks.reduce((s, f) => s + f.rating, 0) / totalFeedback) * 10) / 10;
  const reportsCount = reports.length;

  // Helpers
  useEffect(() => {
    // simple keyboard handler to close modals on Escape
    const onKey = (e) => {
      if (e.key === "Escape") {
        setShowFeedbackModal(false);
        setShowReportModal(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openAddFeedback() {
    setFeedbackForm(initialFeedbackForm);
    setShowFeedbackModal(true);
  }
  function openAddReport() {
    setReportForm(initialReportForm);
    setShowReportModal(true);
  }

  function submitFeedback(e) {
    e.preventDefault();
    const next = {
      id: Date.now(),
      name: feedbackForm.name || "Anonymous",
      email: feedbackForm.email || "",
      type: feedbackForm.type || "General",
      rating: Number(feedbackForm.rating) || 0,
      comment: feedbackForm.comment || "",
      createdAt: new Date().toISOString(),
    };
    setFeedbacks((s) => [next, ...s]);
    setShowFeedbackModal(false);
  }

  function submitReport(e) {
    e.preventDefault();
    const next = {
      id: Date.now(),
      title: reportForm.title || "Untitled Report",
      type: reportForm.type || "Weekly",
      period: reportForm.period || "",
      submittedTo: reportForm.submittedTo || "",
      content: reportForm.content || "",
      createdAt: new Date().toISOString(),
    };
    setReports((s) => [next, ...s]);
    setShowReportModal(false);
  }

  function renderStars(rating) {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${i < rating ? "text-orange-400" : "text-gray-300"}`}
            viewBox="0 0 20 20"
            fill={i < rating ? "currentColor" : "none"}
            stroke={i < rating ? "none" : "currentColor"}
            strokeWidth={1.5}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 1.5l2.6 5.27L18.5 7.6l-4 3.9.95 5.53L10 15.9 4.55 17.03 5.5 11.5 1.5 7.6l5.9-.83L10 1.5z"
              className={i < rating ? "fill-current" : "stroke-current"}
            />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 flex items-center gap-3">
              <span className="inline-block w-8 h-8 bg-orange-200 text-orange-600 rounded-md flex items-center justify-center">💬</span>
              Feedback & Reports
            </h1>
            <p className="text-sm text-slate-600 mt-1">Collect feedback and submit reports</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={openAddFeedback}
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md shadow-md"
            >
              <span className="text-2xl">+</span>
              <span className="hidden sm:inline">Add Feedback</span>
            </button>
            <button
              onClick={openAddReport}
              className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-md shadow-sm"
            >
              Create Report
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600">Total Feedback</p>
              <p className="text-3xl font-bold text-slate-800">{totalFeedback}</p>
            </div>
            <div className="bg-blue-100 rounded-full p-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z" />
              </svg>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600">Average Rating</p>
              <p className="text-3xl font-bold text-slate-800">{avgRating} <span className="text-orange-400">★</span></p>
            </div>
            <div className="bg-orange-50 rounded-full p-3">
              <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.36 2.447c-.784.57-1.84-.197-1.54-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.662 9.373c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.946z" />
              </svg>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600">Reports Submitted</p>
              <p className="text-3xl font-bold text-slate-800">{reportsCount}</p>
            </div>
            <div className="bg-green-50 rounded-full p-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M21 12v6a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab("feedback")}
                className={`px-4 py-2 rounded-md ${activeTab === "feedback" ? "bg-orange-600 text-white" : "bg-white text-slate-700 border border-gray-200"}`}
              >
                Student Feedback
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`px-4 py-2 rounded-md ${activeTab === "reports" ? "bg-orange-600 text-white" : "bg-white text-slate-700 border border-gray-200"}`}
              >
                Reports
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="text-sm text-slate-500">Showing {activeTab === "feedback" ? feedbacks.length : reports.length} items</div>
            </div>
          </div>

          {/* Content */}
          <div>
            {activeTab === "feedback" ? (
              <div className="space-y-4">
                {feedbacks.map((f) => (
                  <div key={f.id} className="bg-white rounded-lg p-4 shadow-inner border border-gray-50">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-800">{f.name}</h3>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-xs bg-blue-50 px-2 py-1 rounded-full text-blue-600">{f.type}</span>
                          <span className="text-sm text-slate-500">{new Date(f.createdAt).toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2">{renderStars(f.rating)}</div>
                      </div>
                    </div>

                    <div className="mt-4 text-slate-700">{f.comment}</div>

                    <div className="mt-3 text-sm text-slate-400">{f.email}</div>
                  </div>
                ))}

                {feedbacks.length === 0 && <p className="text-slate-500">No feedback yet.</p>}
              </div>
            ) : (
              <div className="space-y-4">
                {reports.map((r) => (
                  <div key={r.id} className="bg-white rounded-lg p-4 shadow-inner border border-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-800">{r.title}</h3>
                        <div className="mt-1 text-sm text-slate-500">{r.type} • {r.period}</div>
                      </div>
                      <div className="text-sm text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</div>
                    </div>

                    <div className="mt-3 text-slate-700">{r.content}</div>

                    <div className="mt-3 text-sm text-slate-400">Submitted to: {r.submittedTo || '—'}</div>
                  </div>
                ))}

                {reports.length === 0 && <p className="text-slate-500">No reports yet.</p>}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFeedbackModal(false)} />
          <form
            onSubmit={submitFeedback}
            className="relative z-10 w-full max-w-2xl bg-white rounded-xl shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Add Student Feedback</h2>
              <button type="button" onClick={() => setShowFeedbackModal(false)} aria-label="close">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Student Name *</label>
                <input
                  className="w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  value={feedbackForm.name}
                  onChange={(e) => setFeedbackForm((s) => ({ ...s, name: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  className="w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  value={feedbackForm.email}
                  onChange={(e) => setFeedbackForm((s) => ({ ...s, email: e.target.value }))}
                  type="email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Feedback Type *</label>
                <select
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                  value={feedbackForm.type}
                  onChange={(e) => setFeedbackForm((s) => ({ ...s, type: e.target.value }))}
                >
                  <option>General</option>
                  <option>course content</option>
                  <option>instructor</option>
                  <option>platform</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Rating (1-5) *</label>
                <select
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                  value={feedbackForm.rating}
                  onChange={(e) => setFeedbackForm((s) => ({ ...s, rating: Number(e.target.value) }))}
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Comments *</label>
                <textarea
                  required
                  rows={4}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-orange-200"
                  value={feedbackForm.comment}
                  onChange={(e) => setFeedbackForm((s) => ({ ...s, comment: e.target.value }))}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowFeedbackModal(false)} className="px-4 py-2 rounded-md border">
                Cancel
              </button>
              <button className="px-5 py-2 rounded-md bg-orange-600 text-white">Add Feedback</button>
            </div>
          </form>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowReportModal(false)} />

          <form
            onSubmit={submitReport}
            className="relative z-10 w-full max-w-2xl bg-white rounded-xl shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Create New Report</h2>
              <button type="button" onClick={() => setShowReportModal(false)} aria-label="close">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Report Title *</label>
                <input
                  required
                  value={reportForm.title}
                  onChange={(e) => setReportForm((s) => ({ ...s, title: e.target.value }))}
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Report Type *</label>
                <select
                  value={reportForm.type}
                  onChange={(e) => setReportForm((s) => ({ ...s, type: e.target.value }))}
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                >
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Quarterly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Reporting Period</label>
                <input
                  value={reportForm.period}
                  onChange={(e) => setReportForm((s) => ({ ...s, period: e.target.value }))}
                  placeholder="e.g., Jan 2024"
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Submitted To</label>
                <input
                  value={reportForm.submittedTo}
                  onChange={(e) => setReportForm((s) => ({ ...s, submittedTo: e.target.value }))}
                  placeholder="e.g., Admin, HR Manager"
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Report Content *</label>
                <textarea
                  required
                  rows={6}
                  value={reportForm.content}
                  onChange={(e) => setReportForm((s) => ({ ...s, content: e.target.value }))}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowReportModal(false)} className="px-4 py-2 rounded-md border">
                Cancel
              </button>
              <button className="px-5 py-2 rounded-md bg-orange-600 text-white">Submit Report</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default FeedbackReports;