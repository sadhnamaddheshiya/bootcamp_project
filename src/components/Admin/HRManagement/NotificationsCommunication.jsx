import React, { useState } from "react";
import { Bell, Mail, Send } from "lucide-react";

const NotificationsCommunication = () => {
  const [form, setForm] = useState({
    recipientType: "Students",
    notificationType: "Email",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleClear = () => {
    setForm({
      recipientType: "Students",
      notificationType: "Email",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Notification Sent Successfully!");
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">
          Notifications & Communication
        </h1>
        <p className="text-gray-500 mt-1">
          Send notifications to students and employers
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

        <div className="border border-gray-300 bg-white hover:shadow-md transition rounded-xl p-4 flex gap-4 cursor-pointer">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Bell className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Interview Reminder</h3>
            <p className="text-xs text-gray-500">Notify about upcoming interviews</p>
          </div>
        </div>

        <div className="border border-gray-300 bg-white hover:shadow-md transition rounded-xl p-4 flex gap-4 cursor-pointer">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Mail className="text-green-600 w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Drive Announcement</h3>
            <p className="text-xs text-gray-500">Share new placement drives</p>
          </div>
        </div>

        <div className="border border-gray-300 bg-white hover:shadow-md transition rounded-xl p-4 flex gap-4 cursor-pointer">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Send className="text-orange-600 w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Bulk Message</h3>
            <p className="text-xs text-gray-500">Send to multiple recipients</p>
          </div>
        </div>

      </div>

      {/* SEND NOTIFICATION BOX */}
      <div className="bg-white border rounded-xl shadow-sm p-6 mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-5 flex items-center gap-2">
          <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
            <Send className="w-4 h-4" />
          </span>
          Send Notification
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* TOP SELECTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-800">Recipient Type</label>
              <select
                name="recipientType"
                value={form.recipientType}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-orange-500 focus:border-gray-500 cursor-pointer"
              >
                <option>Students</option>
                <option>Employers</option>
                <option>Individual</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-800">Notification Type</label>
              <select
                name="notificationType"
                value={form.notificationType}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-gray-200 focus:border-gray-200 cursor-pointer"
              >
                <option>Email</option>
                <option>SMS</option>
                <option>Push Notification</option>
              </select>
            </div>
          </div>

          {/* EMAIL FIELD */}
          <div>
            <label className="text-sm font-medium text-gray-800">Recipient Email *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@example.com"
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 hover:border-gray-400"
            />
            <p className="text-xs text-gray-400 mt-1">For multiple recipients, use comma-separated emails</p>
          </div>

          {/* SUBJECT */}
          <div>
            <label className="text-sm font-medium text-gray-800">Subject *</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter notification subject"
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 hover:border-gray-400"
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="text-sm font-medium text-gray-800">Message *</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="6"
              placeholder="Type your message here..."
              className="w-full border border-gray-300 rounded-lgmt-1 rounded-lg px-3 py-2  hover:border-gray-400"
            ></textarea>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="px-5 py-2 border border-gray-300 rounded-lg text-black hover:bg-gray-100 cursor-pointer"
            >
              Clear
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Notification
            </button>
          </div>

        </form>
      </div>

      {/* QUICK TEMPLATES */}
      <div className="bg-white border rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-medium text-black mb-4 border-b pb-2 border-gray-300">
          Quick Templates
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">

          <div className="border border-gray-300 bg-white rounded-lg p-4 hover:shadow cursor-pointer">
            <h4 className="font-semibold text-gray-800">Interview Reminder</h4>
            <p className="text-xs text-gray-500">Remind students about interviews</p>
          </div>
 
          <div className="border border-gray-300 bg-white rounded-lg p-4 hover:shadow cursor-pointer">
            <h4 className="font-semibold text-gray-800">New Drive Announcement</h4>
            <p className="text-xs text-gray-500">Share placement opportunities</p>
          </div>

          <div className="border border-gray-300 bg-white rounded-lg p-4 hover:shadow cursor-pointer">
            <h4 className="font-semibold text-gray-800">Offer Notification</h4>
            <p className="text-xs text-gray-500">Congratulate students on offers</p>
          </div>

          <div className="border border-gray-300 bg-white rounded-lg p-4 hover:shadow cursor-pointer">
            <h4 className="font-semibold text-gray-800">Document Reminder</h4>
            <p className="text-xs text-gray-500">Request document submission</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default NotificationsCommunication;
