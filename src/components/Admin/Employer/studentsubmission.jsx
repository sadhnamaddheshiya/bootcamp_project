// import React, { useState } from "react";
// import { Users, MessageSquare } from "lucide-react";
// import { motion } from "framer-motion";

// // ================= PAGE =================
// // Student Submissions + Feedback (Single Page UI Only)
//  function StudentSubmissionsFeedbackPage() {
//   const [feedback, setFeedback] = useState("");

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <h1 className="text-2xl font-bold mb-6">Student Submissions & Feedback</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
//         {/* Student Submissions */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
//           <div className="flex items-center gap-2 mb-4">
//             <Users className="text-indigo-600" />
//             <h2 className="text-xl font-semibold">Student Submissions</h2>
//           </div>

//           <table className="w-full border rounded-lg overflow-hidden">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="p-2 border">Student</th>
//                 <th className="p-2 border">Project</th>
//                 <th className="p-2 border">GitHub</th>
//                 <th className="p-2 border">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr className="text-center">
//                 <td className="border p-2">Sadhna</td>
//                 <td className="border p-2">CRM Web App</td>
//                 <td className="border p-2 text-blue-600">View</td>
//                 <td className="border p-2"><button className="bg-green-500 text-white px-3 py-1 rounded">Give Feedback</button></td>
//               </tr>
//               <tr className="text-center">
//                 <td className="border p-2">Aman</td>
//                 <td className="border p-2">CRM Web App</td>
//                 <td className="border p-2 text-blue-600">View</td>
//                 <td className="border p-2"><button className="bg-green-500 text-white px-3 py-1 rounded">Give Feedback</button></td>
//               </tr>
//             </tbody>
//           </table>
//         </motion.div>

//         {/* Feedback Panel */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
//           <div className="flex items-center gap-2 mb-4">
//             <MessageSquare className="text-purple-600" />
//             <h2 className="text-xl font-semibold">Send Feedback</h2>
//           </div>

//           <textarea
//             value={feedback}
//             onChange={(e) => setFeedback(e.target.value)}
//             className="w-full border rounded-lg p-3"
//             rows={6}
//             placeholder="Write feedback for selected student"
//           />
//           <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Send Feedback</button>
//         </motion.div>
//       </div>
//     </div>
//   );
// }
// export default StudentSubmissionsFeedbackPage;



import React, { useState } from "react";
import { Users, MessageSquare, Eye } from "lucide-react";
import { motion } from "framer-motion";

// ================= PAGE =================
// Student Submissions + Feedback (Single Page UI Only with form toggle and view feedback)
export default function StudentSubmissionsFeedbackPage() {
  const [feedback, setFeedback] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [feedbacks, setFeedbacks] = useState({});

  const students = [
    { id: 1, name: "Sadhna", project: "CRM Web App", github: "View" },
    { id: 2, name: "Aman", project: "CRM Web App", github: "View" },
  ];

  const handleGiveFeedback = (student) => {
    setSelectedStudent(student);
    setFeedback(feedbacks[student.id] || "");
  };

  const handleSubmitFeedback = () => {
    if (selectedStudent) {
      setFeedbacks({ ...feedbacks, [selectedStudent.id]: feedback });
      setSelectedStudent(null);
      setFeedback("");
    }
  };

  const handleViewFeedback = (studentId) => {
    alert(`Feedback for student: ${feedbacks[studentId] || 'No feedback yet'}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 ">
      <h1 className="text-2xl font-bold mb-6">Student Submissions & Feedback</h1>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {/* Student Submissions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center gap-2 mb-4">
            <Users className="text-indigo-600" />
            <h2 className="text-xl font-semibold">Student Submissions</h2>
          </div>

          <table className="w-full border rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Student</th>
                <th className="p-2 border">Project</th>
                <th className="p-2 border">GitHub</th>
                <th className="p-2 border">Feedback</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="text-center">
                  <td className="border p-2">{student.name}</td>
                  <td className="border p-2">{student.project}</td>
                  <td className="border p-2 text-blue-600 cursor-pointer">{student.github}</td>
                  <td className="border p-2 flex justify-center gap-2">
                    <button onClick={() => handleGiveFeedback(student)} className="bg-green-500 text-white px-3 py-1 rounded">Give Feedback</button>
                    <button onClick={() => handleViewFeedback(student.id)} className="bg-gray-500 text-white px-3 py-1 rounded flex items-center gap-1"><Eye size={14} /> View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Feedback Panel */}
        {selectedStudent && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="text-purple-600" />
              <h2 className="text-xl font-semibold">Send Feedback for {selectedStudent.name}</h2>
            </div>

            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full border rounded-lg p-3"
              rows={6}
              placeholder="Write feedback here"
            />
            <button onClick={handleSubmitFeedback} className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Submit Feedback</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}