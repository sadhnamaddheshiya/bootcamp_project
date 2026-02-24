import React, { useState } from "react";
import { Search, Plus, Check, X } from "lucide-react";

const LeaveManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const leaves = [
    {
      name: "Rahul Sharma",
      type: "student",
      leaveType: "sick",
      startDate: "Jan 20, 2024",
      endDate: "Jan 22, 2024",
      reason: "Fever and cold, doctor advised rest",
      status: "approved",
      by: "admin@buildup.com",
    },
    {
      name: "Priya Patel",
      type: "student",
      leaveType: "personal",
      startDate: "Jan 25, 2024",
      endDate: "Jan 25, 2024",
      reason: "Family function to attend",
      status: "pending",
      by: "",
    },
  ];

  const filteredLeaves = leaves.filter((leave) =>
    leave.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "";
    }
  };

  const leaveTypeColor = (type) => {
    switch (type) {
      case "sick":
        return "bg-red-100 text-red-700";
      case "personal":
        return "bg-blue-100 text-blue-700";
      case "vacation":
        return "bg-purple-100 text-purple-700";
      case "emergency":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Leave Management</h1>
          <p className="text-gray-600">Manage leave requests and approvals</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg shadow"
        >
          <Plus size={18} /> New Leave Request
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white border-gray-300 border rounded-lg p-5 mb-6">
        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-3">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by person name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full outline-none ml-2 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-300">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-4 font-medium text-sm">Name</th>
              <th className="p-4 font-medium text-sm">Type</th>
              <th className="p-4 font-medium text-sm">Leave Type</th>
              <th className="p-4 font-medium text-sm">Start Date</th>
              <th className="p-4 font-medium text-sm">End Date</th>
              <th className="p-4 font-medium text-sm">Reason</th>
              <th className="p-4 font-medium text-sm">Status</th>
              <th className="p-4 font-medium text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.map((leave, index) => (
              <tr
                key={index}
                className="border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="p-4 font-medium text-sm">{leave.name}</td>
                <td className="p-4">
                  <span className="border border-gray-300 text-black text-xs font-medium px-2 py-1 rounded-full">
                    {leave.type}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${leaveTypeColor(
                      leave.leaveType
                    )}`}
                  >
                    {leave.leaveType}
                  </span>
                </td>
                <td className="p-4 text-sm">{leave.startDate}</td>
                <td className="p-4 text-sm">{leave.endDate}</td>
                <td className="p-4 text-sm">{leave.reason}</td>
                <td className="p-4">
                  <span
                    className={`text-sm px-3 py-1 rounded-full ${statusColor(
                      leave.status
                    )}`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td className="p-4">
                  {leave.status === "pending" ? (
                    <div className="flex gap-3">
                      <button className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded border border-gray-300 cursor-pointer">
                        <Check size={16} /> Approve
                      </button>
                      <button className="flex items-center gap-1 hover:bg-red-100 text-red-600 px-3 py-1 rounded border border-gray-300 cursor-pointer">
                        <X size={16} /> Reject
                      </button>
                    </div>
                  ) : (
                    leave.by && (
                      <p className="text-xs text-gray-500 italic">
                        By: {leave.by}
                      </p>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80  flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-red-500 cursor-pointer"
            >
              <X size={22} />
            </button>
            <h2 className="text-xl font-semibold mb-5">Submit Leave Request</h2>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Person Type *
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Student</option>
                    <option>Staff</option>
                    <option>Mentor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Leave Type *
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Sick Leave</option>
                    <option>Personal Leave</option>
                    <option>Vacation</option>
                    <option>Emergency</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    End Date *
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Reason *
                </label>
                <textarea
                  rows="3"
                  placeholder="Please provide a reason for your leave..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded"
                >
                  Submit Leave Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveManagement;
