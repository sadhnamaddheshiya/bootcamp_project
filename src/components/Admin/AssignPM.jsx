// import React, { useEffect, useState } from "react";
// import API from "../../api";

// const StudentPmFlow = () => {
//   const [loggedUser, setLoggedUser] = useState(null);
//   const [users, setUsers] = useState([]);
//   const [managePM, setManagePM] = useState([]);

//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [selectedPM, setSelectedPM] = useState("");

//   const [loading, setLoading] = useState(true);

//   // ================= LOAD DATA =================
//   useEffect(() => {
//     loadLoggedUser();
//   }, []);

//   const loadLoggedUser = async () => {
//     const res = await API.post("/auth/user-detail", {
//       id: localStorage.getItem("user_id"),
//     });

//     if (res.data.status) {
//       setLoggedUser(res.data.data);
//       loadUsersAndMapping();
//     }
//   };

//   const loadUsersAndMapping = async () => {
//     const usersRes = await API.post("/auth/users");
//     const pmRes = await API.post("/auth/manage-pm");

//     setUsers(usersRes.data.data || []);
//     setManagePM(pmRes.data.data || []);
//     setLoading(false);
//   };

//   if (loading || !loggedUser) {
//     return <div className="p-6">Loading...</div>;
//   }

//   // ================= FILTERS =================
//   const internshipStudents = users.filter(u => u.role_id === 10);
//   const bootcampStudents = users.filter(u => u.role_id === 2);
//   const pms = users.filter(u => u.role_id === 8);

//   // ================= HELPERS =================
//   const getPMMapping = (studentId) =>
//     managePM.find(m => m.student_id === studentId);

//   const getAssignedPMName = (studentId) => {
//     const map = getPMMapping(studentId);
//     if (!map) return "Not Assigned";
//     const pm = users.find(u => u.id === map.pm_id);
//     return pm?.fullname || "Not Assigned";
//   };

//   // ================= ASSIGN / UPDATE =================
//   const handleAssignPM = async () => {
//     await API.post("/auth/assign-pm", {
//       student_id: selectedStudent.id,
//       pm_id: selectedPM,
//       role_id: selectedStudent.role_id,
//       admin_id: loggedUser.id,
//     });

//     setSelectedStudent(null);
//     setSelectedPM("");
//     loadUsersAndMapping();
//   };

//   // ================= UI =================
//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-10">

//       {loggedUser.role_id === 1 && (
//         <div className="bg-white p-6 rounded shadow">
//           <h1 className="text-2xl font-bold mb-6 text-blue-700">
//             Admin – Student PM Assignment
//           </h1>

//           {/* ---------- INTERNSHIP STUDENTS ---------- */}
//           <h2 className="font-semibold mb-2">Internship Students</h2>
//           <table className="w-full border mb-8">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="border p-2">Student</th>
//                 <th className="border p-2">Email</th>
//                 <th className="border p-2">Assigned PM</th>
//                 <th className="border p-2">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {internshipStudents.map(s => {
//                 const mapping = getPMMapping(s.id);
//                 const assignedPM = getAssignedPMName(s.id);

//                 return (
//                   <tr key={s.id}>
//                     <td className="border p-2">{s.fullname}</td>
//                     <td className="border p-2">{s.email}</td>

//                     <td className="border p-2">
//                       {assignedPM}
//                     </td>

//                     <td className="border p-2">
//                       {!mapping ? (
//                         <button
//                           onClick={() => setSelectedStudent(s)}
//                           className="bg-blue-600 text-white px-3 py-1 rounded"
//                         >
//                           Assign PM
//                         </button>
//                       ) : (
//                         <button
//                           onClick={() => {
//                             setSelectedStudent(s);
//                             setSelectedPM(mapping.pm_id);
//                           }}
//                           className="text-blue-600 hover:text-blue-800"
//                           title="Edit PM"
//                         >
//                           ✏️ Edit
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>

//           {/* ---------- BOOTCAMP STUDENTS ---------- */}
//           <h2 className="font-semibold mb-2">Bootcamp Students</h2>
//           <table className="w-full border">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="border p-2">Student</th>
//                 <th className="border p-2">Email</th>
//                 <th className="border p-2">Assigned PM</th>
//                 <th className="border p-2">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bootcampStudents.map(s => {
//                 const mapping = getPMMapping(s.id);
//                 const assignedPM = getAssignedPMName(s.id);

//                 return (
//                   <tr key={s.id}>
//                     <td className="border p-2">{s.fullname}</td>
//                     <td className="border p-2">{s.email}</td>

//                     <td className="border p-2">
//                       {assignedPM}
//                     </td>

//                     <td className="border p-2">
//                       {!mapping ? (
//                         <button
//                           onClick={() => setSelectedStudent(s)}
//                           className="bg-blue-600 text-white px-3 py-1 rounded"
//                         >
//                           Assign PM
//                         </button>
//                       ) : (
//                         <button
//                           onClick={() => {
//                             setSelectedStudent(s);
//                             setSelectedPM(mapping.pm_id);
//                           }}
//                           className="text-blue-600 hover:text-blue-800"
//                         >
//                           ✏️ Edit
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* ================= ASSIGN / EDIT MODAL ================= */}
//       {selectedStudent && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded w-96">
//             <h2 className="font-bold mb-4">
//               {getPMMapping(selectedStudent.id) ? "Edit PM" : "Assign PM"}
//             </h2>

//             <p className="mb-2">
//               <b>{selectedStudent.fullname}</b><br />
//               {selectedStudent.email}
//             </p>

//             <select
//               className="w-full border p-2 mb-4"
//               value={selectedPM}
//               onChange={(e) => setSelectedPM(e.target.value)}
//             >
//               <option value="">Select PM</option>
//               {pms.map(pm => (
//                 <option key={pm.id} value={pm.id}>
//                   {pm.fullname}
//                 </option>
//               ))}
//             </select>

//             <div className="flex justify-end gap-2">
//               <button
//                 onClick={() => {
//                   setSelectedStudent(null);
//                   setSelectedPM("");
//                 }}
//                 className="px-3 py-1"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleAssignPM}
//                 disabled={!selectedPM}
//                 className="bg-green-600 text-white px-4 py-1 rounded disabled:opacity-50"
//               >
//                 {getPMMapping(selectedStudent.id) ? "Update" : "Assign"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentPmFlow;


import React, { useEffect, useState } from "react";
import API from "../../api";
import { FiEdit } from "react-icons/fi";
import { FiX } from "react-icons/fi";

const StudentPmFlow = () => {
  const [loggedUser, setLoggedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [managePM, setManagePM] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedPM, setSelectedPM] = useState("");

  const [loading, setLoading] = useState(true);

  // ================= LOAD DATA =================
  useEffect(() => {
    loadLoggedUser();
  }, []);

  const loadLoggedUser = async () => {
    const res = await API.post("/auth/user-detail", {
      id: localStorage.getItem("user_id"),
    });

    if (res.data.status) {
      setLoggedUser(res.data.data);
      loadUsersAndMapping();
    }
  };

  const loadUsersAndMapping = async () => {
    const usersRes = await API.post("/auth/users");
    const pmRes = await API.post("/auth/manage-pm");

    setUsers(usersRes.data.data || []);
    setManagePM(pmRes.data.data || []);
    setLoading(false);
  };

  if (loading || !loggedUser) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  // ================= FILTERS =================
  const internshipStudents = users.filter(
    u => u.role_id === 10 && u.step === 6
  );
  const bootcampStudents = users.filter(
    u => u.role_id === 2 && u.step === 6
  );
  const pms = users.filter(u => u.role_id === 8);

  // ================= HELPERS =================
  const getPMMapping = (studentId) =>
    managePM.find(m => m.student_id === studentId);

  const getAssignedPMName = (studentId) => {
    const map = getPMMapping(studentId);
    if (!map) return "Not Assigned";
    const pm = users.find(u => u.id === map.pm_id);
    return pm?.fullname || "Not Assigned";
  };

  // ================= ASSIGN / UPDATE =================
  const handleAssignPM = async () => {
    await API.post("/auth/assign-pm", {
      student_id: selectedStudent.id,
      pm_id: selectedPM,
      role_id: selectedStudent.role_id,
      admin_id: loggedUser.id,
    });

    setSelectedStudent(null);
    setSelectedPM("");
    loadUsersAndMapping();
  };

  // ================= TABLE COMPONENT =================
  const StudentTable = ({ title, students }) => (
    <>
      <h2 className="font-semibold mb-4 text-xl">{title}</h2>

      {/* responsive table wrapper */}
      <div className="overflow-x-auto">
        <table className="min-w-[700px] w-full border mb-8 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Student</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Assigned PM</th>
              <th className="border p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => {
              const mapping = getPMMapping(s.id);
              const assignedPM = getAssignedPMName(s.id);

              return (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="border p-2 font-medium">{s.fullname}</td>
                  <td className="border p-2 break-all">{s.email}</td>

                  <td className="border p-2">
                    {assignedPM}
                  </td>

                  <td className="border p-2 text-center">
                    {!mapping ? (
                      <button
                        onClick={() => setSelectedStudent(s)}
                        className="bg-orange-600 text-white px-3 py-1 rounded text-sm font-medium"
                      >
                        Assign PM
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedStudent(s);
                          setSelectedPM(mapping.pm_id);
                        }}
                        className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700"
                        title="Edit PM"
                      >
                        <FiEdit size={16} />
                        <span className="hidden sm:inline">Edit</span>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );

  // ================= UI =================
  return (
    <div className=" bg-gray-50 min-h-screen">

      {loggedUser.role_id === 1 && (
        <div className="bg-white p-4 sm:p-6 rounded shadow">
          <h1 className="text-2xl  font-bold mb-6 text-orange-600">
            Student Project Manager Assignment
          </h1>

          <StudentTable
            title="Internship Students"
            students={internshipStudents}
          />

          <StudentTable
            title="Bootcamp Students"
            students={bootcampStudents}
          />
        </div>
      )}

      {/* ================= ASSIGN / EDIT MODAL ================= */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center px-4 z-50">
            <div className="bg-white p-6 rounded w-full max-w-md relative">

            {/*  CLOSE ICON */}
            <button
                onClick={() => {
                setSelectedStudent(null);
                setSelectedPM("");
                }}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                title="Close"
            >
                <FiX size={20} />
            </button>

            {/* HEADING */}
            <h2 className="font-bold mb-1 text-lg">
                {getPMMapping(selectedStudent.id)
                ? "Edit Assigned PM"
                : "Assign PM"}
            </h2>

            {/* SUB TEXT */}
            <p className="text-base text-gray-600 mb-4">
                Please select a Project Manager for this student.
            </p>

            {/* STUDENT INFO */}
            <div className="mb-4 text-base">
                <p className="font-semibold text-gray-800">Name:{"  "}{selectedStudent.fullname}</p>
                <p className="text-gray-600 break-all">Email:{"  "}
                {selectedStudent.email}
                </p>
            </div>

            {/* PM DROPDOWN */}
            <select
                className="w-full border p-2 mb-5 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={selectedPM}
                onChange={(e) => setSelectedPM(e.target.value)}
            >
                <option value="">Select PM</option>
                {pms.map(pm => (
                <option key={pm.id} value={pm.id}>
                    {pm.fullname}
                </option>
                ))}
            </select>

            {/* ACTION BUTTONS */}
            <div className="flex justify-end gap-3">
                <button
                onClick={() => {
                    setSelectedStudent(null);
                    setSelectedPM("");
                }}
                className="px-4 py-1 border rounded hover:bg-gray-100"
                >
                Cancel
                </button>

                <button
                onClick={handleAssignPM}
                disabled={!selectedPM}
                className="bg-orange-600 text-white px-4 py-1 rounded disabled:opacity-50"
                >
                {getPMMapping(selectedStudent.id) ? "Update PM" : "Assign PM"}
                </button>
            </div>
            </div>
        </div>
        )}
    </div>
  );
};

export default StudentPmFlow;
