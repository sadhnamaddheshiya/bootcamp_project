import React, { useEffect, useState } from "react";
import API from "../../../api";
import { toast } from "react-toastify";
import {
  FiMail,
  FiPhone,
  FiCalendar,
  FiCheck,
  FiX
} from "react-icons/fi";

/* ---------- BADGE ---------- */
const Badge = ({ type }) => {
  const map = {
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700"
  };

  return (
    <span className={`px-2 py-1 text-xs rounded-full capitalize ${map[type]}`}>
      {type}
    </span>
  );
};

/* ---------- MAIN ---------- */
function CounsellorLeaveDashboard() {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [rejected, setRejected] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await API.post("/hr/leave-dashboard");
      setPending(res.data.data.pending || []);
      setApproved(res.data.data.approved || []);
      setRejected(res.data.data.rejected || []);
    } catch {
      toast.error("Failed to load leave dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.all([
      fetchDashboard(),
    ]);
  }, []);

  const approveLeave = async (leave_id) => {
    const res = await API.post("/hr/approve-leave", { leave_id });
    if (res.data.status) {
      toast.success("Leave approved");
      fetchDashboard();
    }
  };

  const rejectLeave = async (leave_id) => {
    const res = await API.post("/hr/reject-leave", { leave_id });
    if (res.data.status) {
      toast.success("Leave rejected");
      fetchDashboard();
    }
  };

  const format = (f, t) =>
    `${new Date(f).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })} – ${new Date(t).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })}`;

  return (
    <div className="grid xl:grid-cols-3 lg:grid-cols-1 md:grid-cols-1 grid-cols-1 gap-4 bg-gray-50">

      {/* ================= PENDING ================= */}
      <div className="col-span-2">
        <h2 className="text-2xl  font-semibold mb-3">Pending Leaves</h2>

        {loading && <p>Loading...</p>}

        {pending.map((l) => (
          <div
            key={l.id}
            className="bg-white border rounded-md p-3 mb-2"
          >
            <div className="flex justify-between">
              <div className="space-y-1">
                <div className="font-semibold text-sm text-gray-800 flex justify-between">
                  {l.users?.fullname}
                  <Badge type="pending" />
                </div>

                <p className="text-xs text-gray-600 flex items-center gap-2">
                  <FiMail /> {l.users?.email}
                  <span className="mx-1">|</span>
                  <FiPhone /> {l.users?.contact_number}
                </p>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <FiCalendar />
                  {l.leave_type} | {format(l.from_date, l.to_date)}
                </p>

                <p className="text-xs text-gray-700">
                  Reason: {l.reason || "—"}
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => approveLeave(l.id)}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
              >
                <FiCheck /> Approve
              </button>

              <button
                onClick={() => rejectLeave(l.id)}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
              >
                <FiX /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= APPROVED / REJECTED ================= */}
      <div className="space-y-4">

        {/* ---------- APPROVED ---------- */}
        <div className="bg-white border rounded-md p-3">
          <h3 className="font-semibold text-sm mb-2">Approved</h3>

          {approved.map((l) => (
            <div key={l.id} className="text-sm mb-2">
              <div className="flex items-center gap-2">
                <Badge type="approved" />
                <span className="font-medium">{l.users?.fullname}</span>
              </div>
                <p className="text-xs text-gray-600 flex items-center gap-2">
                  <FiMail /> {l.users?.email}
                  <span className="mx-1">|</span>
                  <FiPhone /> {l.users?.contact_number}
                </p>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <FiCalendar />
                  {l.leave_type} | {format(l.from_date, l.to_date)}
                </p>
              <div className="text-gray-600 flex items-center gap-1">
                <FiCalendar /> {format(l.from_date, l.to_date)}
              </div>
            </div>
          ))}
        </div>

        {/* ---------- REJECTED ---------- */}
        <div className="bg-white border rounded-md p-3">
          <h3 className="font-semibold text-sm mb-2">Rejected</h3>

          {rejected.map((l) => (
            <div key={l.id} className="text-sm mb-2">
              <div className="flex items-center gap-2">
                <Badge type="rejected" />
                <span className="font-medium">{l.users?.fullname}</span>
              </div>
                <p className="text-xs text-gray-600 flex items-center gap-2">
                  <FiMail /> {l.users?.email}
                  <span className="mx-1">|</span>
                  <FiPhone /> {l.users?.contact_number}
                </p>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <FiCalendar />
                  {l.leave_type} | {format(l.from_date, l.to_date)}
                </p>
              <div className="text-gray-500 flex items-center gap-1">
                <FiCalendar /> {format(l.from_date, l.to_date)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default CounsellorLeaveDashboard;