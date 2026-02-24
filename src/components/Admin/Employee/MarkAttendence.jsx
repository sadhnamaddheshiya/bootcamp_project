import React, { useState, useEffect } from 'react';
import { Calendar, LogIn, LogOut, Clock, CheckCircle, X, Briefcase } from 'lucide-react';
import API from "../../../api";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const MarkAttendence = () => {
  const sessData = JSON.parse(sessionStorage.userData);
  const navigate = useNavigate();

  // States
  const [status, setStatus] = useState('not-checked-in'); // 'not-checked-in' | 'checked-in' | 'checked-out' | 'on-leave'
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isCheckOutModalOpen, setIsCheckOutModalOpen] = useState(false);
  const [tempTime, setTempTime] = useState("");
  const [attendanceId, setAttendanceId] = useState('');
const [isHoliday, setIsHoliday] = useState(false);
const [holidayName, setHolidayName] = useState("");

// useEffect(() => {
//   async function checkHoliday() {
//     const res = await API.post("/hr/getHolidays", {
//       month: new Date().getMonth() + 1,
//       year: new Date().getFullYear(),
//     });

//     const todayKey = new Date().toISOString().split("T")[0];

//     const holiday = res.data?.data?.find(
//       (h) => h.holiday_date === todayKey
//     );

//     if (holiday) {
//       setIsHoliday(true);
//       setHolidayName(holiday.holiday_name);
//       setStatus("holiday"); //  custom status
//     }
//   }

//   checkHoliday();
// }, []);

//   // 1. Fetch Attendance & Leave Status on Load
//   useEffect(() => {
//     let timer;
//     async function checkTodayStatus() {
//       try {
//         const res = await API.post("/hr/getAttendance", { 
//             user_id: sessData.id, 
//             attendance_date: new Date() 
//         });

//         if (res.data.data && res.data.data.length > 0) {
//           const record = res.data.data[0];

//           // Check if user is on Leave (Status 'L')
//           if (record.status === 'L') {
//             setStatus('on-leave');
//           } else {
//             if (record.in_time) {
//               setCheckInTime(record.in_time);
//               setStatus('checked-in');
//               setAttendanceId(record.id);
//             }
//             if (record.out_time) {
//               setCheckOutTime(record.out_time);
//               setStatus('checked-out');
//             }
//           }
//         }
//       } catch (e) {
//         console.error("Error fetching status:", e);
//       }
//     }
//     checkTodayStatus();

//       timer = setInterval(() => {
//         const now = new Date();
//         const time = now.toTimeString().split(' ')[0]; // HH:MM:SS
//         setTempTime(time);
//       }, 1000);
//       return () => {
//         if (timer) clearInterval(timer);
//       };
//   }, [sessData.id]);

useEffect(() => {
  let timer;

  async function initAttendanceFlow() {
    try {
      /* ----------  Holiday Check ---------- */
      const holidayRes = await API.post("/hr/getHolidays", {
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
      });

      const todayKey = new Date().toISOString().split("T")[0];

      const holiday = holidayRes.data?.data?.find(
        (h) => h.holiday_date === todayKey
      );

      if (holiday) {
        setIsHoliday(true);
        setHolidayName(holiday.holiday_name);
        setStatus("holiday");
        return; // holiday hai to attendance check skip
      }

      /* ----------  Attendance Status Check ---------- */
      const attendanceRes = await API.post("/hr/getAttendance", {
        user_id: sessData.id,
        attendance_date: new Date(),
      });

      if (attendanceRes.data.data && attendanceRes.data.data.length > 0) {
        const record = attendanceRes.data.data[0];

        if (record.status === "L") {
          setStatus("on-leave");
        } else {
          if (record.in_time) {
            setCheckInTime(record.in_time);
            setAttendanceId(record.id);
            setStatus("checked-in");
          }
          if (record.out_time) {
            setCheckOutTime(record.out_time);
            setStatus("checked-out");
          }
        }
      }
    } catch (err) {
      console.error("Attendance init error:", err);
    }
  }

  initAttendanceFlow();

  /* ----------  Live Clock ---------- */
  timer = setInterval(() => {
    const now = new Date();
    const time = now.toTimeString().split(" ")[0];
    setTempTime(time);
  }, 1000);

  return () => {
    if (timer) clearInterval(timer);
  };
}, [sessData.id]);

  const today = new Date().toLocaleDateString("en-US", { 
    weekday: "short", year: "numeric", month: "short", day: "numeric" 
  });

  // Handlers
  const handleCheckInConfirm = async () => {
    try {
      const payload = {
        user_id: sessData.id,
        attendance_date: new Date().toISOString(),
        in_time: tempTime,
        status: 'P'
      };
      const res = await API.post("/hr/attendance-entry", payload);
      if (res.data.status) {
        toast.success(res.data.message);
        window.location.reload(); // Refresh to sync state
      }
    } catch (error) {
      toast.error("Check-in failed");
    }
  };

  const handleCheckOutConfirm = async () => {
    try {
      const payload = {
        user_id: sessData.id,
        attendance_id: attendanceId,
        out_time: tempTime
      };
      const res = await API.post("/hr/attendance-update", payload);
      if (res.data.status) {
        toast.success(res.data.message);
        window.location.reload();
      }
    } catch (error) {
      toast.error("Check-out failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans text-slate-800">
      <div className="max-w-4xl mx-auto">
        
        {/* Date Header */}
        <div className="flex items-center text-slate-600 mb-6 font-medium">
          <Calendar className="w-5 h-5 mr-2" />
          <span>{today}</span>
        </div>

        {/* Status Banner */}
        <div className={`rounded-2xl p-8 mb-8 shadow-sm flex items-start gap-4 ${
          status === 'holiday' ? (
  <>
    <h2 className="text-2xl font-bold text-purple-600">Holiday</h2>
    <p className="text-slate-500 mt-1">{holidayName}</p>
  </>
) :

          status === 'on-leave' ? 'bg-blue-50 border border-blue-100' :
          status === 'not-checked-in' ? 'bg-slate-100' : 'bg-orange-50'
        }`}>
          <div className="mt-1">
            {status === 'on-leave' ? (
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Briefcase className="w-6 h-6 text-blue-500" />
              </div>
            ) : status === 'not-checked-in' ? (
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <X className="w-6 h-6 text-slate-400" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-orange-100">
                <CheckCircle className="w-6 h-6 text-orange-500" />
              </div>
            )}


          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Today's Status</p>
            {status === 'on-leave' ? (
              <>
                <h2 className="text-2xl font-bold text-blue-600">On Leave</h2>
                <p className="text-slate-500 mt-1">Your leave for today has been approved. Enjoy your day off!</p>
              </>
            ) : status === 'not-checked-in' ? (
              <>
                <h2 className="text-2xl font-bold text-slate-700">Not Checked In</h2>
                <p className="text-slate-500 mt-1">You have not marked your attendance yet.</p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-orange-500">Present</h2>
                <p className="text-slate-500 mt-1 text-sm">
                  In: {checkInTime} {checkOutTime && `• Out: ${checkOutTime}`}
                </p>
              </>
            )}

          </div>
        </div>

        {/* Quick Actions */}
        <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Check In Button */}
          <button 
            onClick={() => setIsCheckInModalOpen(true)}

            disabled={status !== 'not-checked-in' || status === 'on-leave'|| isHoliday}
            className={`h-40 rounded-xl flex flex-col items-center justify-center gap-3 transition-all ${
              status === 'not-checked-in' 
                ? 'bg-orange-400 text-white shadow-lg hover:bg-orange-500' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <LogIn className="w-8 h-8" />
            <span className="font-semibold text-lg">Check In</span>
          </button>

          {/* Check Out Button */}
          <button 
            onClick={() => setIsCheckOutModalOpen(true)}
            disabled={status !== 'checked-in' || status === 'on-leave' || isHoliday}
            className={`h-40 rounded-xl flex flex-col items-center justify-center gap-3 transition-all ${
              status === 'checked-in'
                ? 'bg-slate-700 text-white shadow-lg hover:bg-slate-800'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
            
          >
            <LogOut className="w-8 h-8" />
            <span className="font-semibold text-lg">Check Out</span>
          </button>
        </div>

        {/* Time Log Display */}
        {(status === 'checked-in' || status === 'checked-out') && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-orange-500" />
              <h3 className="font-bold text-slate-800">Today's Time Log</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-lg p-4 pl-6 border-l-4 border-emerald-400">
                <p className="text-slate-500 text-sm mb-1">Check In Time</p>
                <p className="text-emerald-600 text-2xl font-bold">{checkInTime}</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 pl-6 border-l-4 border-orange-300">
                <p className="text-slate-500 text-sm mb-1">Check Out Time</p>
                <p className="text-orange-500 text-2xl font-bold">{checkOutTime || '--:--'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* CHECK IN MODAL (Green Theme) */}
      {isCheckInModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[450px] p-6 shadow-2xl relative">
            <button 
                onClick={() => setIsCheckInModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
                <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <LogIn className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Check In</h2>
            </div>

            <div className="mb-8">
                <label className="block text-slate-500 font-semibold mb-2 text-sm">Select Time</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input 
                        type="text" 
                        value={tempTime}
                        onChange={(e) => setTempTime(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 border-2 border-orange-400 rounded-lg focus:outline-none text-slate-800 text-lg"
                        readOnly
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-slate-800" />
                    </div>
                </div>
                {/*<p className="text-slate-400 mt-2 text-sm">Current selection: 12:26</p>*/}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={() => setIsCheckInModalOpen(false)}
                    className="py-3 px-4 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
                >
                    Cancel
                </button>
                <button 
                    onClick={handleCheckInConfirm}
                    className="py-3 px-4 rounded-xl bg-emerald-500 font-semibold text-white hover:bg-emerald-600 shadow-md shadow-emerald-200"
                >
                    Confirm
                </button>
            </div>
          </div>
        </div>
      )}

      {/* CHECK OUT MODAL (Orange Theme) */}
      {isCheckOutModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[450px] p-6 shadow-2xl relative">
            <button 
                onClick={() => setIsCheckOutModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
                <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <LogOut className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Check Out</h2>
            </div>

            <div className="mb-8">
                <label className="block text-slate-500 font-semibold mb-2 text-sm">Select Time</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input 
                        type="text" 
                        value={tempTime}
                        onChange={(e) => setTempTime(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 border-2 border-orange-400 rounded-lg focus:outline-none text-slate-800 text-lg"
                        readOnly
                    />
                     <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-slate-800" />
                    </div>
                </div>
                {/*<p className="text-slate-400 mt-2 text-sm">Current selection: 12:26</p>*/}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={() => setIsCheckOutModalOpen(false)}
                    className="py-3 px-4 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
                >
                    Cancel
                </button>
                <button 
                    onClick={handleCheckOutConfirm}
                    className="py-3 px-4 rounded-xl bg-orange-500 font-semibold text-white hover:bg-orange-600 shadow-md shadow-orange-200"
                >
                    Confirm
                </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MarkAttendence;