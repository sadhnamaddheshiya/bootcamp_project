// import React, { useState, useEffect } from "react";
// import { FiSearch, FiTrash2, FiCalendar, FiPlus } from "react-icons/fi";
// import { Pencil } from "lucide-react";
// import API from "../../../../api";

// const InterviewSchedule = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [openModal, setOpenModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [interviews, setInterviews] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [employers, setEmployers] = useState([]);


//   const [formData, setFormData] = useState({
//     user_id: "",
//     employer_id: "",
//     position: "",
//     interview_date: "",
//     interview_type: "Phone Screen",
//     status: "Scheduled",
//     result: "pending",
//     notes: "",
//   });

//   // Fetch interviews
//   const fetchInterviews = async () => {
//     try {
//       const res = await API.get("/hr/interview-employer");
//       if (res.data.status) setInterviews(res.data.data);
//     } catch (err) {
//       console.error("Error fetching interviews:", err);
//     }
//   };

//   // Fetch students dynamically
//   const fetchStudents = async () => {
//     try {
//       const res = await API.post("/auth/users", { role_id: 2 });
//       setStudents(res.data.data || []);
//     } catch (err) {
//       console.error("Failed to fetch students:", err);
//     }
//   };

//   // Fetch employers dynamically
//   const fetchEmployers = async () => {
//     try {
//       const res = await API.get("/hr/employer"); 
//         setEmployers(res.data.data || []);

//     } catch (err) {
//       console.error("Failed to fetch employer:", err);
//     }
//   };

//   useEffect(() => {
//     fetchInterviews();
//     fetchStudents();
//     fetchEmployers();
//   }, []);

//   const openScheduleModal = () => {
//     setIsEdit(false);
//     setFormData({
//       user_id: "",
//       employer_id: "",
//       position: "",
//       interview_date: "",
//       interview_type: "Phone Screen",
//       status: "Scheduled",
//       result: "pending",
//       notes: "",
//     });
//     setOpenModal(true);
//   };

//   const openEditModal = (item) => {
//     setIsEdit(true);
//     setFormData({
//       ...item,
//       user_id: item.user_id?.toString() || "",
//       employer_id: item.employer_id?.toString() || "",
//       interview_date: item.interview_date
//         ? new Date(item.interview_date).toISOString().slice(0, 16)
//         : "",
//     });
//     setOpenModal(true);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this interview?")) return;
//     try {
//       await API.delete(`/hr/interview-employer/${id}`);
//       fetchInterviews();
//     } catch (err) {
//       console.error("Error deleting interview:", err);
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       const payload = {
//         ...formData,
//         user_id: Number(formData.user_id),
//         employer_id: Number(formData.employer_id),
//         interview_date: formData.interview_date
//           ? new Date(formData.interview_date + ":00")
//           : null,
//       };

//       if (isEdit) {
//         await API.put(`/hr/interview-employer/${formData.id}`, payload);
//       } else {
//         await API.post("/hr/interview-employer", payload);
//       }

//       setOpenModal(false);
//       fetchInterviews();
//     } catch (err) {
//       console.error("Error submitting interview:", err);
//     }
//   };

//   const filteredInterviews = interviews.filter(
//     (i) =>
//       i.user_id.toString().includes(searchTerm) ||
//       i.employer_id.toString().includes(searchTerm) ||
//       i.position.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-3xl font-semibold">Interview Schedule</h1>
//           <p className="text-gray-500">Manage and track all student interviews</p>
//         </div>
//         <button
//           onClick={openScheduleModal}
//           className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg shadow-sm text-sm font-medium transition flex items-center gap-2"
//         >
//           <FiPlus size={20} /> Schedule Interview
//         </button>
//       </div>

//       {/* Search */}
//       <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8">
//         <div className="flex items-center bg-white border border-gray-300 rounded-lg px-4 py-3">
//           <FiSearch className="text-gray-400 mr-3" size={20} />
//           <input
//             type="text"
//             placeholder="Search by User ID, Employer ID or Position..."
//             className="w-full outline-none"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
//         <table className="min-w-full text-left">
//           <thead className="bg-gray-50 text-gray-600 text-sm">
//             <tr>
//               <th className="py-4 px-6">Student_Name</th>
//               <th className="py-4 px-6">Employer_Name</th>
//               <th className="py-4 px-6">Position</th>
//               <th className="py-4 px-6">Date</th>
//               <th className="py-4 px-6">Type</th>
//               <th className="py-4 px-6">Status</th>
//               <th className="py-4 px-6">Result</th>
//               <th className="py-4 px-6 text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredInterviews.map((item) => (
//               <tr key={item.id} className="border-t hover:bg-gray-50">
//                 <td className="py-3 px-6">{item.user_id}</td>
//                 <td className="py-3 px-6">{item.employer_id}</td>
//                 <td className="py-3 px-6">{item.position}</td>
//                 <td className="py-3 px-6 flex items-center gap-2">
//                   <FiCalendar size={16} className="text-gray-500" />
//                   {new Date(item.interview_date).toLocaleString()}
//                 </td>
//                 <td className="py-3 px-6">{item.interview_type}</td>
//                 <td className="py-3 px-6">{item.status}</td>
//                 <td className="py-3 px-6">{item.result}</td>
//                 <td className="py-3 px-6 flex justify-center gap-3">
//                   <button
//                     onClick={() => openEditModal(item)}
//                     className="p-2 rounded-lg hover:bg-gray-200 transition"
//                   >
//                     <Pencil size={18} />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(item.id)}
//                     className="p-2 rounded-lg hover:bg-red-100 text-red-500 transition"
//                   >
//                     <FiTrash2 size={18} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal */}
//       {openModal && (
//         <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4">
//           <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 overflow-y-auto max-h-[90vh] border border-gray-200">
//             {/* Top */}
//             <div className="flex justify-between items-center mb-6 border-b pb-3">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 {isEdit ? "Edit Interview" : "Schedule New Interview"}
//               </h2>
//               <button onClick={() => setOpenModal(false)}>
//                 <span className="text-3xl text-gray-600 hover:text-gray-900 cursor-pointer">&times;</span>
//               </button>
//             </div>

//             {/* Form */}
//             <div className="grid grid-cols-1 gap-4">
//               {/* Students Dropdown */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Student
//                 </label>
//                 <select
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"
//                   value={formData.user_id || ''}
//                   onChange={(e) => setFormData({ ...formData, user_id: e.target.value })}
//                 >
//                   <option value="">Assign Member</option>
//                   {students.map((s) => (
//                     <option key={s.id} value={s.id}>
//                       {s.fullname}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Employers Dropdown */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Employer
//                 </label>
//                 <select
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"
//                   value={formData.employer_id || ''}
//                   onChange={(e) => setFormData({ ...formData, employer_id: e.target.value })}
//                 >
//                   <option value="">Select Employer</option>
//                   {employers.map((e) => (
//   <option key={e.id} value={e.id}>
//     {e.company_name} 
//   </option>
// ))}

//                 </select>
//               </div>

//               {/* Other fields */}
//               <input
//                 type="text"
//                 placeholder="Position"
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.position}
//                 onChange={(e) => setFormData({ ...formData, position: e.target.value })}
//               />
//               <input
//                 type="datetime-local"
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.interview_date}
//                 onChange={(e) => setFormData({ ...formData, interview_date: e.target.value })}
//               />
//               <select
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.interview_type}
//                 onChange={(e) => setFormData({ ...formData, interview_type: e.target.value })}
//               >
//                 <option>Phone Screen</option>
//                 <option>Technical</option>
//                 <option>HR Round</option>
//                 <option>Mock Interview</option>
//               </select>
//               <select
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.status}
//                 onChange={(e) => setFormData({ ...formData, status: e.target.value })}
//               >
//                 <option>Scheduled</option>
//                 <option>Ongoing</option>
//                 <option>Completed</option>
//                 <option>Cancelled</option>
//               </select>
//               <select
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.result}
//                 onChange={(e) => setFormData({ ...formData, result: e.target.value })}
//               >
//                 <option>pending</option>
//                 <option>selected</option>
//                 <option>rejected</option>
//               </select>
//               <textarea
//                 rows={4}
//                 placeholder="Notes"
//                 className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
//                 value={formData.notes}
//                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//               />
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={() => setOpenModal(false)}
//                 className="px-5 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-100 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg shadow-md transition"
//               >
//                 {isEdit ? "Save Changes" : "Schedule Interview"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InterviewSchedule;



import React, { useState, useEffect } from "react";
import { FiSearch, FiTrash2, FiCalendar, FiPlus } from "react-icons/fi";
import { Pencil } from "lucide-react";
import API from "../../../../api";

const InterviewSchedule = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [interviews, setInterviews] = useState([]);
  const [students, setStudents] = useState([]);
  const [employers, setEmployers] = useState([]);

  const [formData, setFormData] = useState({
    user_id: "",
    employer_id: "",
    position: "",
    interview_date: "",
    interview_type: "Phone Screen",
    status: "Scheduled",
    result: "pending",
    notes: "",
  });

  // ================= FETCH DATA =================

  const fetchInterviews = async () => {
    try {
      const res = await API.get("/hr/interview-employer");
      if (res.data.status) setInterviews(res.data.data);
    } catch (err) {
      console.error("Error fetching interviews:", err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await API.post("/auth/users", { role_id: 2 });
      setStudents(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const fetchEmployers = async () => {
    try {
      const res = await API.post("/auth/users", { role_id: 4 });
      setEmployers(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch employer:", err);
    }
  };

  useEffect(() => {
    fetchInterviews();
    fetchStudents();
    fetchEmployers();
  }, []);

  // ================= HELPERS (ID → NAME) =================

  const getStudentName = (userId) => {
    const student = students.find((s) => s.id === userId);
    return student ? student.fullname : "—";
  };

  const getEmployerName = (employerId) => {
    const employer = employers.find((e) => e.id === employerId);
    return employer ? employer.fullname : "—";
  };

  // ================= MODAL HANDLERS =================

  const openScheduleModal = () => {
    setIsEdit(false);
    setFormData({
      user_id: "",
      employer_id: "",
      position: "",
      interview_date: "",
      interview_type: "Phone Screen",
      status: "Scheduled",
      result: "pending",
      notes: "",
    });
    setOpenModal(true);
  };

  const openEditModal = (item) => {
    setIsEdit(true);
    setFormData({
      ...item,
      user_id: item.user_id?.toString() || "",
      employer_id: item.employer_id?.toString() || "",
      interview_date: item.interview_date
        ? new Date(item.interview_date).toISOString().slice(0, 16)
        : "",
    });
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this interview?")) return;
    try {
      await API.delete(`/hr/interview-employer/${id}`);
      fetchInterviews();
    } catch (err) {
      console.error("Error deleting interview:", err);
    }
  };
  
const handleSubmit = async () => {
  try {
    if (!formData.user_id || !formData.employer_id) {
      alert("Student and Employer are required");
      return;
    }

    const payload = {
      user_id: Number(formData.user_id),
      employer_id: Number(formData.employer_id),
      position: formData.position,
      interview_type: formData.interview_type,
      status: formData.status,
      result: formData.result,
      notes: formData.notes,
      interview_date: formData.interview_date
        ? new Date(formData.interview_date)
        : null,
    };

    if (isEdit) {
      await API.put(`/hr/interview-employer/${formData.id}`, payload);
    } else {
      await API.post("/hr/interview-employer", payload);
    }

    setOpenModal(false);
    fetchInterviews();
  } catch (err) {
    console.error("Error submitting interview:", err);
  }
};


  // ================= SEARCH =================

  const filteredInterviews = interviews.filter(
    (i) =>
      getStudentName(i.user_id)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      getEmployerName(i.employer_id)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      i.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ================= UI =================

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Interview Schedule</h1>
          <p className="text-gray-500">Manage and track all student interviews</p>
        </div>
        <button
          onClick={openScheduleModal}
          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg shadow-sm text-sm font-medium transition flex items-center gap-2"
        >
          <FiPlus size={20} /> Schedule Interview
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm  mb-8">
        <div className="flex items-center border rounded-lg px-4 py-3">
          <FiSearch className="text-gray-400 mr-3" size={20} />
          <input
            type="text"
            placeholder="Search by Student, Employer or Position..."
            className="w-full outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden ">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="py-4 px-6">Student Name</th>
              <th className="py-4 px-6">Employer Name</th>
              <th className="py-4 px-6">Position</th>
              <th className="py-4 px-6">Date</th>
              <th className="py-4 px-6">Type</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6">Result</th>
              <th className="py-4 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInterviews.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-6">
                  {getStudentName(item.user_id)}
                </td>
                <td className="py-3 px-6">
                  {getEmployerName(item.employer_id)}
                </td>
                <td className="py-3 px-6">{item.position}</td>
                <td className="py-3 px-6 flex items-center gap-2">
                  <FiCalendar size={16} />
                  {new Date(item.interview_date).toLocaleString()}
                </td>
                <td className="py-3 px-6">{item.interview_type}</td>
                <td className="py-3 px-6">{item.status}</td>
                <td className="py-3 px-6">{item.result}</td>
                <td className="py-3 px-6 flex justify-center gap-3">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-2 rounded-lg hover:bg-gray-200"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg hover:bg-red-100 text-red-500"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal remains SAME – unchanged */}
            {/* Modal */}
{openModal && (
  <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4">
    <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 overflow-y-auto max-h-[90vh] border border-gray-200">
      
      {/* Top */}
      <div className="flex justify-between items-center mb-6 border-b pb-3">
        <h2 className="text-xl font-semibold text-gray-800">
          {isEdit ? "Edit Interview" : "Schedule New Interview"}
        </h2>
        <button onClick={() => setOpenModal(false)}>
          <span className="text-3xl text-gray-600 hover:text-gray-900 cursor-pointer">
            &times;
          </span>
        </button>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 gap-4">
        
        {/* Students Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Student
          </label>
          <select
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"
            value={formData.user_id || ""}
            onChange={(e) =>
              setFormData({ ...formData, user_id: e.target.value })
            }
          >
            <option value="">Assign Member</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullname}
              </option>
            ))}
          </select>
        </div>

        {/* Employers Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Employer
          </label>
          <select
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"
            value={formData.employer_id || ""}
            onChange={(e) =>
              setFormData({ ...formData, employer_id: e.target.value })
            }
          >
            <option value="">Select Employer</option>
            {employers.map((e) => (
              <option key={e.id} value={e.id}>
                {e.fullname
                }
              </option>
            ))}
          </select>
        </div>

        {/* Other fields */}
        <input
          type="text"
          placeholder="Position"
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.position}
          onChange={(e) =>
            setFormData({ ...formData, position: e.target.value })
          }
        />

        <input
          type="datetime-local"
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.interview_date}
          onChange={(e) =>
            setFormData({ ...formData, interview_date: e.target.value })
          }
        />

        <select
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.interview_type}
          onChange={(e) =>
            setFormData({ ...formData, interview_type: e.target.value })
          }
        >
          <option>Phone Screen</option>
          <option>Technical</option>
          <option>HR Round</option>
          <option>Mock Interview</option>
        </select>

        <select
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.status}
          onChange={(e) =>
            setFormData({ ...formData, status: e.target.value })
          }
        >
          <option>Scheduled</option>
          <option>Ongoing</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <select
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.result}
          onChange={(e) =>
            setFormData({ ...formData, result: e.target.value })
          }
        >
          <option>pending</option>
          <option>selected</option>
          <option>rejected</option>
        </select>

        <textarea
          rows={4}
          placeholder="Notes"
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-8">
        <button
          onClick={() => setOpenModal(false)}
          className="px-5 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-100 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg shadow-md transition"
        >
          {isEdit ? "Save Changes" : "Schedule Interview"}
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default InterviewSchedule;
