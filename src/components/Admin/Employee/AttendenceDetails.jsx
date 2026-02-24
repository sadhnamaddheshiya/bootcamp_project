// import React, { useEffect, useMemo, useState } from 'react';
// import { Clock, CalendarCheck, Calendar } from 'lucide-react';
// import API from "../../../api";
// import { toast } from "react-toastify";

// // --- Sub-Components ---

// // Status Badge Component
// const StatusBadge = ({ status }) => {
//   const baseClasses = "text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap";
//   let colorClasses = '';
//   let text = '';

//   switch (status) {
//     case 'P':
//       colorClasses = 'bg-emerald-100 text-emerald-700';
//       text = 'P';
//       break;
//     case 'L':
//       colorClasses = 'bg-blue-100 text-blue-700';
//       text = 'L';
//       break;
//     case 'HD':
//       // Using a yellow/orange palette to match the image
//       colorClasses = 'bg-yellow-100 text-amber-700';
//       text = 'HD';
//       break;
//     default:
//       colorClasses = 'bg-gray-100 text-gray-700';
//       text = status;
//   }

//   return (
//     <span className={`${baseClasses} ${colorClasses}`}>
//       {text}
//     </span>
//   );
// };

// // Time Cell Component
// const TimeCell = ({ time, type }) => {
//   const isAvailable = time !== '---';
//   const iconColor = isAvailable 
//     ? (type === 'in' ? 'text-emerald-500' : 'text-rose-500') 
//     : 'text-gray-400';
  
//   // Custom class to match the light grey color of the text when not available, but slightly darker than the icon
//   const timeTextClass = isAvailable ? 'text-gray-700' : 'text-gray-500';

//   return (
//     <div className="flex items-center space-x-2">
//       <Clock className={`w-4 h-4 ${iconColor}`} />
//       <span className={`text-sm font-medium ${timeTextClass}`}>
//         {time}
//       </span>
//     </div>
//   );
// };

// // Table Row Component
// const AttendanceRow = ({ record }) => {
//   // Determine if the check-in/out is an actual time or '---'
//   const isLeave = record.status === 'on leave';

//   return (
//     <tr className="border-b border-gray-100 hover:bg-gray-50 transition duration-150">
//       {/* Date Cell */}
//       <td className="p-4 text-sm font-semibold text-gray-800 flex items-center space-x-2">
//         <Calendar className="w-4 h-4 text-gray-500 hidden sm:inline" />
//         <span>{record.date}</span>
//       </td>

//       {/* Check In Cell */}
//       <td className="p-4">
//         <TimeCell time={record.checkIn} type="in" />
//       </td>

//       {/* Check Out Cell */}
//       <td className="p-4">
//         <TimeCell time={record.checkOut} type="out" />
//       </td>

//       {/* Status Cell */}
//       <td className="p-4 text-right sm:text-left">
//         <StatusBadge status={record.status} />
//       </td>
//     </tr>
//   );
// };

// // --- Main App Component ---
// const AttendenceDetails = () => {

//   const sessData = JSON.parse(sessionStorage.userData);
  
//   const [attendanceData, setAttendanceData] = useState([
//     { date: 'Nov 27, 2025', checkIn: '09:00 am', checkOut: '06:00 pm', status: 'present' }
//   ]);

//   const getTimeFormat = (time) => {
//     const dateObject = new Date(time);

//     // Get hours and minutes in local time
//     const hours = dateObject.getHours();
//     const minutes = dateObject.getMinutes();
// //console.log(time)
//     // Determine AM/PM
//     const ampm = hours >= 12 ? 'pm' : 'am';

//     // Convert to 12-hour format
//     const displayHours = hours % 12 || 12; // 0 becomes 12 for 12 AM/PM

//     // Pad minutes with a leading zero if less than 10
//     const displayMinutes = minutes < 10 ? '0' + minutes : minutes;

//     const formattedTime = `${displayHours}:${displayMinutes} ${ampm}`;

//     return formattedTime;
//   }

//   useEffect(() => {

//     async function fetchAttendance() {
//       try {
//         const attData = await API.post("/hr/getAttendance", {user_id: sessData.id});
//         //console.log('attData',attData.data.data);
//         const allAttData = [];
//         attData.data.data.forEach(element => {
          
//           allAttData.push({ date: new Date(element.attendance_date).toLocaleDateString("en-US", {weekday: "short", year: "numeric", month: "short", day: "numeric",}), checkIn: element.in_time, checkOut: element.out_time, status: element.status });

//         });
//         setAttendanceData(allAttData);
//       } catch(e) {
//         //toast.error("Failed to fetch Attendance record.");
//         console.log(e);
//       }
//     }
//     fetchAttendance();
//   }, []);

//   return (
//     <div className="min-h-screen flex justify-center items-start">
//       <div className="w-full bg-white shadow-xl rounded-xl overflow-hidden">
        
//         {/* Header Section */}
//         <div className="p-6 sm:p-8 border-b border-gray-100">
//           <h1 className="flex items-center text-xl sm:text-2xl font-bold text-gray-800">
//             <CalendarCheck className="w-6 h-6 mr-3 text-orange-500" />
//             Attendance Details
//           </h1>
//         </div>

//         {/* Table Container - Responsive wrapper */}
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-100">
            
//             {/* Table Header */}
//             <thead className="bg-white">
//               <tr>
//                 <th 
//                   scope="col" 
//                   className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[120px] sm:min-w-0"
//                 >
//                   Date
//                 </th>
//                 <th 
//                   scope="col" 
//                   className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
//                 >
//                   Check In
//                 </th>
//                 <th 
//                   scope="col" 
//                   className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
//                 >
//                   Check Out
//                 </th>
//                 <th 
//                   scope="col" 
//                   className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
//                 >
//                   Status
//                 </th>
//               </tr>
//             </thead>
            
//             {/* Table Body */}
//             <tbody className="bg-white divide-y divide-gray-100">
//               {attendanceData.map((record, index) => (
//                 <AttendanceRow key={index} record={record} />
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Optional: Footer or pagination */}
//         {/* <div className="p-4 text-sm text-gray-500 text-center border-t border-gray-100">
//           Showing 1 - 10 of 20 records
//         </div> */}
//       </div>
//     </div>
//   );
// };

// export default AttendenceDetails;



import React, { useEffect, useMemo, useState } from 'react';
import { Clock, CalendarCheck, Calendar } from 'lucide-react';
import API from "../../../api";
import { toast } from "react-toastify";

// --- Sub-Components ---

// Status Badge Component
const StatusBadge = ({ status }) => {
  const baseClasses = "text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap";
  let colorClasses = '';
  let text = '';

  switch (status) {
    case 'H':
  colorClasses = 'bg-purple-100 text-purple-700';
  text = 'H';
  break;
    case 'P':
      colorClasses = 'bg-emerald-100 text-emerald-700';
      text = 'P';
      break;
    case 'L':
      colorClasses = 'bg-blue-100 text-blue-700';
      text = 'L';
      break;
    case 'HD':
      // Using a yellow/orange palette to match the image
      colorClasses = 'bg-yellow-100 text-amber-700';
      text = 'HD';
      break;
    default:
      colorClasses = 'bg-gray-100 text-gray-700';
      text = status;
  }

  return (
    <span className={`${baseClasses} ${colorClasses}`}>
      {text}
    </span>
  );
};

// Time Cell Component
const TimeCell = ({ time, type }) => {
  const isAvailable = time !== '---';
  const iconColor = isAvailable 
    ? (type === 'in' ? 'text-emerald-500' : 'text-rose-500') 
    : 'text-gray-400';
  
  // Custom class to match the light grey color of the text when not available, but slightly darker than the icon
  const timeTextClass = isAvailable ? 'text-gray-700' : 'text-gray-500';

  return (
    <div className="flex items-center space-x-2">
      <Clock className={`w-4 h-4 ${iconColor}`} />
      <span className={`text-sm font-medium ${timeTextClass}`}>
        {time}
      </span>
    </div>
  );
};

// Table Row Component
const AttendanceRow = ({ record }) => {
  // Determine if the check-in/out is an actual time or '---'
  const isLeave = record.status === 'on leave';

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition duration-150">
      {/* Date Cell */}
      <td className="p-4 text-sm font-semibold text-gray-800 flex items-center space-x-2">
        <Calendar className="w-4 h-4 text-gray-500 hidden sm:inline" />
        <span>{record.date}</span>
      </td>

      {/* Check In Cell */}
      <td className="p-4">
        <TimeCell time={record.checkIn} type="in" />
      </td>

      {/* Check Out Cell */}
      <td className="p-4">
        <TimeCell time={record.checkOut} type="out" />
      </td>

      {/* Status Cell */}
      <td className="p-4 text-right sm:text-left">
        <StatusBadge status={record.status} />
      </td>
    </tr>
  );
};

// --- Main App Component ---
const AttendenceDetails = () => {
  const sessData = JSON.parse(sessionStorage.userData);


  const [attendanceData, setAttendanceData] = useState([]);


//   const getTimeFormat = (time) => {
//     const dateObject = new Date(time);

//     // Get hours and minutes in local time
//     const hours = dateObject.getHours();
//     const minutes = dateObject.getMinutes();
// //console.log(time)
//     // Determine AM/PM
//     const ampm = hours >= 12 ? 'pm' : 'am';

//     // Convert to 12-hour format
//     const displayHours = hours % 12 || 12; // 0 becomes 12 for 12 AM/PM

//     // Pad minutes with a leading zero if less than 10
//     const displayMinutes = minutes < 10 ? '0' + minutes : minutes;

//     const formattedTime = `${displayHours}:${displayMinutes} ${ampm}`;

//     return formattedTime;
//   }



useEffect(() => {
  async function fetchData() {
    try {
      const [attRes, holRes] = await Promise.all([
        API.post("/hr/getAttendance", { user_id: sessData.id }),
        API.post("/hr/getHolidays", {
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
        })
      ]);

      const attendance = attRes.data?.data || [];
      const holidays = holRes.data?.data || [];

      const map = {};

      // Attendance inject
      attendance.forEach((el) => {
        const key = new Date(el.attendance_date).toISOString().split("T")[0];

        map[key] = {
          date: new Date(el.attendance_date).toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
          checkIn: el.in_time || "---",
          checkOut: el.out_time || "---",
          status: el.status || "P",
        };
      });

      // Holiday inject (only if attendance not present)
      holidays.forEach((h) => {
        if (!map[h.holiday_date]) {
          map[h.holiday_date] = {
            date: new Date(h.holiday_date).toLocaleDateString("en-US", {
              weekday: "short",
              year: "numeric",
              month: "short",
              day: "numeric",
            }),
            checkIn: "---",
            checkOut: "---",
            status: "H",
          };
        }
      });

      // Sort by actual date
      const finalData = Object.entries(map)
        .sort(([a], [b]) => new Date(a) - new Date(b))
        .map(([, v]) => v);

      setAttendanceData(finalData);

    } catch (err) {
      console.error(err);
      toast.error("Failed to load attendance details");
    }
  }

  fetchData();
}, [sessData.id]);



  return (
    <div className="min-h-screen flex justify-center items-start">
      <div className="w-full bg-white shadow-xl rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="p-6 sm:p-8 border-b border-gray-100">
          <h1 className="flex items-center text-xl sm:text-2xl font-bold text-gray-800">
            <CalendarCheck className="w-6 h-6 mr-3 text-orange-500" />
            Attendance Details
          </h1>
        </div>

        {/* Table Container - Responsive wrapper */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            
            {/* Table Header */}
            <thead className="bg-white">
              <tr>
                <th 
                  scope="col" 
                  className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[120px] sm:min-w-0"
                >
                  Date
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
                >
                  Check In
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
                >
                  Check Out
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[100px] sm:min-w-0"
                >
                  Status
                </th>
              </tr>
            </thead>
            
            {/* Table Body */}
            <tbody className="bg-white divide-y divide-gray-100">
              {attendanceData.map((record, index) => (
                <AttendanceRow key={index} record={record} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Optional: Footer or pagination */}
        {/* <div className="p-4 text-sm text-gray-500 text-center border-t border-gray-100">
          Showing 1 - 10 of 20 records
        </div> */}
      </div>
    </div>
  );
};

export default AttendenceDetails;