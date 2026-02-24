// import React, { useState, useEffect } from "react";
// import API from "../../../api";
// import { toast } from "react-toastify";

// /* ICONS (unchanged) */
// const Briefcase = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//     <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
//     <rect width="20" height="14" x="2" y="6" rx="2"/>
//     <path d="M22 10H2"/>
//   </svg>
// );

// const Plus = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//     <path d="M5 12h14"/><path d="M12 5v14"/>
//   </svg>
// );

// const X = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//     <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
//   </svg>
// );

// /* ================= CARD ================= */
// const LeaveRequestCard = ({ request }) => {
//   const statusColor =
//     request.status === "approved"
//       ? "bg-green-100 text-green-700"
//       : request.status === "pending"
//       ? "bg-yellow-100 text-yellow-700"
//       : "bg-red-100 text-red-700";

//   return (
//     <div className="bg-white p-4 rounded-xl shadow border">
//       <div className="flex gap-2 mb-2">
//         <span className={`px-2 py-0.5 text-xs rounded-full ${statusColor}`}>
//           {request.status}
//         </span>
//         <span className="px-2 py-0.5 text-xs rounded-full bg-blue-500 text-white">
//           {request.type}
//         </span>
//       </div>

//       <p className="font-semibold">{request.dateRange}</p>
//       <p className="text-sm text-gray-600">{request.reason}</p>
//     </div>
//   );
// };

// /* ================= REQUEST MODAL ================= */
// const RequestLeaveFormModal = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;
//   const user = JSON.parse(sessionStorage.userData);

//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [leaveType, setLeaveType] = useState("");
//   const [reason, setReason] = useState("");

//   const submitLeave = async (e) => {
//     e.preventDefault();

//     if (new Date(startDate) > new Date(endDate)) {
//       toast.error("From date cannot be greater than To date");
//       return;
//     }

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const from = new Date(startDate);
//   from.setHours(0, 0, 0, 0);

//   if (from < today) {
//     toast.error("You cannot apply leave for past dates");
//     return;
//   }


//     try {
//       const res = await API.post("/hr/leave-entry", {
//         user_id: user.id,
//         leave_type: leaveType,
//         from_date: startDate,
//         to_date: endDate,
//         reason
//       });

//       if (res.data.status) {
//         toast.success("Leave request sent (Pending approval)");
//         onClose();
//         window.location.reload();
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch {
//       toast.error("Something went wrong");
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg w-full max-w-lg">
//         <div className="flex justify-between p-4 border-b">
//           <h2 className="font-bold">Request Leave</h2>
//           <button onClick={onClose}><X /></button>
//         </div>

//         <form onSubmit={submitLeave} className="p-4 space-y-4">
//           <div className="grid grid-cols-2 gap-3">
//             <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
//             <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
//           </div>

//           <select value={leaveType} onChange={e => setLeaveType(e.target.value)} required>
//             <option value="">Select Leave Type</option>
//             <option value="SL">Sick Leave</option>
//             <option value="CL">Casual Leave</option>
//             <option value="EL">Earned Leave</option>
//           </select>

//           <textarea
//             rows="3"
//             placeholder="Reason"
//             value={reason}
//             onChange={e => setReason(e.target.value)}
//             required
//           />

//           <div className="flex justify-end gap-2">
//             <button type="button" onClick={onClose}>Cancel</button>
//             <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded">
//               Submit
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// /* ================= MAIN ================= */
// export default function LeaveRequest() {
//   const user = JSON.parse(sessionStorage.userData);
//   const [leaveRequests, setLeaveRequests] = useState([]);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     API.post("/hr/getLeaveRequests", { user_id: user.id })
//       .then(res => {
//         const data = res.data.data.map(l => ({
//           id: l.id,
//           status: l.leave_status,
//           type: l.leave_type,
//           reason: l.reason,
//           dateRange:
//             new Date(l.from_date).toDateString() +
//             " - " +
//             new Date(l.to_date).toDateString()
//         }));
//         setLeaveRequests(data);
//       });
//   }, []);

//   return (
//     <div className="p-6">
//       <div className="flex justify-between mb-6">
//         <h1 className="flex items-center gap-2 text-xl font-bold">
//           <Briefcase /> My Leave Requests
//         </h1>

//         <button
//           onClick={() => setOpen(true)}
//           className="bg-orange-500 text-white px-4 py-2 rounded flex items-center gap-1"
//         >
//           <Plus /> New Request
//         </button>
//       </div>

//       <div className="space-y-3">
//         {leaveRequests.map(r => (
//           <LeaveRequestCard key={r.id} request={r} />
//         ))}
//       </div>

//       <RequestLeaveFormModal isOpen={open} onClose={() => setOpen(false)} />
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import API from "../../../api";
import { toast } from "react-toastify";

/* --- MODERN ICONS --- */
const Icons = {
  Briefcase: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Plus: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  X: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
};

/* ================= CARD ================= */
const LeaveRequestCard = ({ request }) => {
  const statusStyles = {
    approved: "bg-green-50 text-green-700 border-green-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    rejected: "bg-red-50 text-red-700 border-red-200"
  };

  const currentStatusStyle = statusStyles[request.status.toLowerCase()] || statusStyles.pending;

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <Icons.Briefcase />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${currentStatusStyle}`}>
                {request.status.toUpperCase()}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-slate-100 text-slate-600 uppercase">
                {request.type}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-900 font-bold">
              <Icons.Calendar />
              {request.dateRange}
            </div>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              {request.reason}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= REQUEST MODAL ================= */
const RequestLeaveFormModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const user = JSON.parse(sessionStorage.userData);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [reason, setReason] = useState("");

  const inputClass = "w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm";

  const submitLeave = async (e) => {
    e.preventDefault();
    if (new Date(startDate) > new Date(endDate)) {
      toast.error("From date cannot be greater than To date");
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const from = new Date(startDate);
    from.setHours(0, 0, 0, 0);

    if (from < today) {
      toast.error("You cannot apply leave for past dates");
      return;
    }

    try {
      const res = await API.post("/hr/leave-entry", {
        user_id: user.id,
        leave_type: leaveType,
        from_date: startDate,
        to_date: endDate,
        reason
      });

      if (res.data.status) {
        toast.success("Leave request sent (Pending approval)");
        onClose();
        window.location.reload();
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Something went wrong");
    }
  };
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-black text-gray-800">New Leave Request</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
            <Icons.X />
          </button>
        </div>
        <form onSubmit={submitLeave} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">From</label>
              <input type="date" className={inputClass} value={startDate} onChange={e => setStartDate(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">To</label>
              <input type="date" className={inputClass} value={endDate} onChange={e => setEndDate(e.target.value)} required />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Leave Category</label>
            <select className={inputClass} value={leaveType} onChange={e => setLeaveType(e.target.value)} required>
              <option value="">Select Type</option>
              <option value="SL">Sick Leave</option>
              <option value="CL">Casual Leave</option>
              <option value="EL">Earned Leave</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Reason for Absence</label>
            <textarea
              className={inputClass}
              rows="3"
              placeholder="Briefly describe why you need leave..."
              value={reason}
              onChange={e => setReason(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 active:scale-95 transition-all">
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ================= MAIN ================= */
function LeaveRequest() {
  const user = JSON.parse(sessionStorage.userData);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    API.post("/hr/getLeaveRequests", { user_id: user.id })
      .then(res => {
        const data = res.data.data.map(l => ({
          id: l.id,
          status: l.leave_status,
          type: l.leave_type,
          reason: l.reason,
          dateRange:
            new Date(l.from_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) +
            " - " +
            new Date(l.to_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        }));
        setLeaveRequests(data);
      });
  }, [user.id]);

  return (
    <div className="min-h-screen bg-slate-50/50 ">
      <div className="w-full mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Icons.Briefcase /></span>
              My Leave Requests
            </h1>
            <p className="text-slate-500 mt-1 font-medium">Track and manage your time-off applications</p>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="group bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-xl shadow-orange-100 transition-all hover:-translate-y-1"
          >
            <Icons.Plus /> 
            <span>New Request</span>
          </button>
        </div>

        {/* List Section */}
        <div className="space-y-4">
          {leaveRequests.length > 0 ? (
            leaveRequests.map(r => (
              <LeaveRequestCard key={r.id} request={r} />
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 text-slate-300 mb-4">
                <Icons.Briefcase />
              </div>
              <p className="text-slate-400 font-bold">No leave requests found</p>
            </div>
          )}
        </div>
      </div>

      <RequestLeaveFormModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
export default LeaveRequest;