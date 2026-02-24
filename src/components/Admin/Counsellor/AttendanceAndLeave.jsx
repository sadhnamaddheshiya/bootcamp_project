import React, { useState, useEffect } from "react";
import API from "../../../api";
import { toast } from "react-toastify";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import * as XLSX from "xlsx";
import AddHoliday from "./AddHolidayForm";

function AllAttendanceSheet() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [holidays, setHolidays] = useState([]);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
const [showHolidayForm, setShowHolidayForm] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  /* ================= FETCH ================= */

  // useEffect(() => {
  //   fetchEmployees();
  //   fetchAttendance();
  //   fetchLeaves();
  //   fetchHolidays();
  // },);
  
      useEffect(() => {
        Promise.all([
          fetchEmployees(),
          fetchAttendance(),
          fetchLeaves(),
          fetchHolidays(),
        ]);
      }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.post("/hr/getAllEmployees");
      setEmployees(res.data?.data || []);
    } catch {
      toast.error("Failed to fetch employees");
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await API.post("/hr/getAttendance", {
        month: currentMonth + 1,
        year: currentYear,
      });
      setAttendance(res.data?.data || []);
    } catch {
      toast.error("Failed to fetch attendance");
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await API.post("/hr/getLeaveRequests", {
        month: currentMonth + 1,
        year: currentYear,
      });
      setLeaves(res.data?.data || []);
    } catch {
      toast.error("Failed to fetch leaves");
    }
  };
  const fetchHolidays = async () => {
  try {
    const res = await API.post("/hr/getHolidays", {
      month: currentMonth + 1,
      year: currentYear,
    });
    setHolidays(res.data?.data || []);
  } catch {
    toast.error("Failed to fetch holidays");
  }
};

  /* ================= HELPERS ================= */

  const getDateKey = (day) =>
    `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const formatDate = (d) => d?.split("T")[0];

  const timeToMinutes = (time) => {
    if (!time) return null;
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  // 2nd & 4th Saturday
  const isSecondOrFourthSaturday = (year, month, day) => {
    const date = new Date(year, month, day);
    if (date.getDay() !== 6) return false;

    let count = 0;
    for (let i = 1; i <= day; i++) {
      const d = new Date(year, month, i);
      if (d.getDay() === 6) count++;
    }
    return count === 2 || count === 4;
  };

  const getAttendanceForDay = (empId, day) =>
    attendance.find(
      (a) =>
        a.user_id === empId &&
        formatDate(a.attendance_date) === getDateKey(day)
    );

  /* ================= HALF DAY LOGIC ================= */

  const getHalfDayStatus = (emp, att) => {
    const inTime = timeToMinutes(att.in_time);
    const outTime = timeToMinutes(att.out_time);

    // EMPLOYEE (9:30–6:30)
    if ([3,4,5,6,7,8].includes(Number(emp.role_id))) {
      if (inTime > timeToMinutes("09:45")) return "HD";
      if (outTime && outTime < timeToMinutes("14:00")) return "HD";
      return "P";
    }

    // STUDENT
    if (Number(emp.role_id) === 2) {
      if (emp.shift === "SHIFT_1") {
        if (inTime > timeToMinutes("09:45")) return "HD";
      }
      if (emp.shift === "SHIFT_2") {
        if (inTime > timeToMinutes("14:45")) return "HD";
      }
      return "P";
    }

    return "P";
  };

  const isHoliday = (day) => {
  const dateKey = getDateKey(day);
    return holidays.find(
      (h) => h.holiday_date === dateKey
    );
  };

  /* ================= STATUS ================= */

  const getStatus = (emp, day) => {
  const cellDate = new Date(currentYear, currentMonth, day);

  //  HOLIDAY (TOP PRIORITY)
  const holiday = isHoliday(day);
  if (holiday) return "H";

  // Sunday OFF
  if (cellDate.getDay() === 0) return "WO";

  // 2nd & 4th Saturday OFF
  if (isSecondOrFourthSaturday(currentYear, currentMonth, day)) return "WO";

  // Leave
  const isLeave = leaves.find((l) => {
    const d = new Date(getDateKey(day));
    return (
      l.user_id === emp.id &&
      l.leave_status === "approved" &&
      d >= new Date(l.from_date) &&
      d <= new Date(l.to_date)
    );
  });
  if (isLeave) return "L";

  const att = getAttendanceForDay(emp.id, day);

  if (!att && cellDate <= today) return "A";
  if (!att) return "-";

  return getHalfDayStatus(emp, att);
};


  const getStatusColor = (status) => {
    switch (status) {
      case "P": return "text-green-700 bg-green-50 border-green-300";
      case "HD": return "text-yellow-700 bg-yellow-50 border-yellow-300";
      case "A": return "text-red-600 bg-red-50 border-red-300";
      case "WO": return "text-blue-600 bg-blue-50 border-blue-300";
      case "L": return "text-orange-600 bg-orange-50 border-orange-300";
      case "H":
  return "text-purple-700 bg-purple-50 border-purple-300";

      default: return "text-gray-400";
    }
  };

  const ROLE_MAP = {
    2: "Student",
    3: "Mentor",
    4: "Employer",
    5: "HR",
    6: "Counsellor",
    7: "Coordinator",
    8: "Project Manager",
  };

  /* ================= ROLE SPLIT ================= */

  const students = employees.filter(
    (e) =>
      Number(e.role_id) === 2 &&
      e.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const staff = employees.filter(
    (e) =>
      [3,4,5,6,7,8].includes(Number(e.role_id)) &&
      e.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ================= EXPORT ================= */

  const handleExport = (list, label) => {
    const data = list.map((emp) => {
      const row = { Employee: emp.name };
      days.forEach((day) => {
        row[day] = getStatus(emp, day);
      });
      return row;
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");
    XLSX.writeFile(wb, `Attendance_${label}_${monthNames[currentMonth]}_${currentYear}.xlsx`);
  };

  /* ================= TABLE ================= */

  const renderTable = (list, title) => (
    <>
    <div className="flex flex-col sm:flex-row justify-between items-start mt-4 gap-4 w-full">
      <h3 className="text-xl font-semibold mt-4 mb-3">{title}</h3>
      <button
        onClick={() => handleExport(list, title)}
        className="mt-2 bg-orange-500 text-white px-4 py-2 rounded text-base flex items-center gap-2"
      >
        <Download size={18} /> Export {title}
      </button>
      </div>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-xs border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="sticky left-0 bg-gray-50 border p-2 min-w-[130px]">
                NAME
              </th>
              {days.map((d) => (
                <th key={d} className="border p-2 min-w-[40px]">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((emp) => (
              <tr key={emp.id}>
                <td className="sticky left-0 bg-white border p-1">
                  <p className="font-semibold">{emp.name}</p>
                  <p className="text-[10px] text-gray-400">
                    {/* ID: {emp.id}
                    <span className="mx-1">|</span> */}
                    <span className="font-medium text-gray-600">
                      {ROLE_MAP[emp.role_id] || "N/A"}
                    </span>
                  </p>
                </td>

                {/* <td className="sticky left-0 bg-white border p-1">
                  <p className="font-semibold">{emp.name}</p>
                  <p className="text-[10px] text-gray-400">ID: {emp.id}</p>
                </td> */}

                {days.map((day) => {
                  const status = getStatus(emp, day);
                  const att = getAttendanceForDay(emp.id, day);

                  return (
                    <td key={day} className="border p-1">
                      <div
                        className={` w-8 h-8 mx-auto flex flex-col items-center justify-center rounded border text-[8px] ${getStatusColor(status)}`}
                      >
                        <span className="font-bold">{status}</span>
                          {status === "H" && (
                            <span className="text-[7px]">
                              {isHoliday(day)?.holiday_name}
                            </span>
                          )}

                        {(status === "P" || status === "HD") && att && (
                          <>
                            <span>{att.in_time}</span>
                            <span>{att.out_time || "--:--"}</span>
                          </>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <button
        onClick={() => handleExport(list, title)}
        className="mt-3 bg-orange-500 text-white px-4 py-2 rounded text-sm flex items-center gap-2"
      >
        <Download size={14} /> Export {title}
      </button> */}
    </>
  );

  /* ================= RENDER ================= */

  return (
    <div className=" min-h-screen">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

        {/* LEFT: Title + Month Navigation */}
        <div>
          <h2 className="text-xl font-bold">Attendance Register</h2>

          <div className="flex items-center gap-2 mt-2">
            <button
            // onClick={() => setCurrentMonth((m) => (m === 0 ? 11 : m - 1))}
              onClick={() => {
                setCurrentMonth((m) => {
                  if (m === 0) {
                    setCurrentYear((y) => y - 1); //  year decrease
                    return 11;
                  }
                  return m - 1;
                });
              }}
              className="p-1 border rounded hover:bg-gray-100"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="font-semibold px-4">
              {monthNames[currentMonth]} {currentYear}
            </span>

            <button
            // onClick={() => setCurrentMonth((m) => (m === 11 ? 0 : m + 1))}
              onClick={() => {
                setCurrentMonth((m) => {
                  if (m === 11) {
                    setCurrentYear((y) => y + 1); //  year increase
                    return 0;
                  }
                  return m + 1;
                });
              }}
              className="p-1 border rounded hover:bg-gray-100"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT: Search + Add Holiday */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            className="border p-2 rounded text-sm w-full sm:w-64"
            placeholder="Search by name..."
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <button
            onClick={() => setShowHolidayForm(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
          >
            + Add Holiday
          </button>
        </div>

      </div>

      {showHolidayForm && (
        <AddHoliday
          onClose={() => setShowHolidayForm(false)}
          onSuccess={() => {
            fetchHolidays();      //  IMPORTANT
            setShowHolidayForm(false);
          }}
        />
      )}

      {renderTable(students, "Students")}
      {renderTable(staff, "Staff")}
    </div>
  );
}

export default AllAttendanceSheet;
