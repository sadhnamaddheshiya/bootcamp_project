// // import React, { useState } from "react";
// // import { LayoutDashboard, PlusCircle, FolderKanban, Users, MessageSquare, LogOut } from "lucide-react";
// // import { motion } from "framer-motion";
// // function CompanyDashboard() {
// //   const [activeTab, setActiveTab] = useState("dashboard");

// //   return (
// //     <div className="flex min-h-screen bg-gray-100">
// //       {/* Sidebar */}
// //       <aside className="w-64 bg-white shadow-lg p-5">
// //         <h2 className="text-xl font-bold mb-6">Company Panel</h2>
// //         <nav className="space-y-3">
// //           <SidebarItem icon={<LayoutDashboard />} label="Dashboard" onClick={() => setActiveTab("dashboard")} />
// //           <SidebarItem icon={<PlusCircle />} label="Post Project" onClick={() => setActiveTab("post")} />
// //           <SidebarItem icon={<FolderKanban />} label="My Projects" onClick={() => setActiveTab("projects")} />
// //           <SidebarItem icon={<Users />} label="Student Submissions" onClick={() => setActiveTab("students")} />
// //           <SidebarItem icon={<MessageSquare />} label="Feedback" onClick={() => setActiveTab("feedback")} />
// //           <SidebarItem icon={<LogOut />} label="Logout" />
// //         </nav>
// //       </aside>

// //       {/* Main Content */}
// //       <main className="flex-1 p-8">
// //         {activeTab === "dashboard" && <DashboardHome />}
// //         {activeTab === "post" && <PostProject />}
// //         {activeTab === "projects" && <MyProjects />}
// //         {activeTab === "students" && <StudentSubmissions />}
// //         {activeTab === "feedback" && <FeedbackPanel />}
// //       </main>
// //     </div>
// //   );
// // }

// // function SidebarItem({ icon, label, onClick }) {
// //   return (
// //     <button onClick={onClick} className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-blue-100">
// //       {icon}
// //       <span>{label}</span>
// //     </button>
// //   );
// // }

// // function DashboardHome() {
// //   return (
// //     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
// //       <h1 className="text-2xl font-bold">Welcome, TechNova Pvt Ltd</h1>
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //         <StatCard title="Total Projects" value="5" />
// //         <StatCard title="Approved Projects" value="3" />
// //         <StatCard title="Student Submissions" value="28" />
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function StatCard({ title, value }) {
// //   return (
// //     <div className="bg-white p-5 rounded-xl shadow">
// //       <p className="text-gray-500">{title}</p>
// //       <h2 className="text-2xl font-bold">{value}</h2>
// //     </div>
// //   );
// // }

// // function PostProject() {
// //   return (
// //     <div className="bg-white p-6 rounded-xl shadow max-w-2xl">
// //       <h2 className="text-xl font-semibold mb-4">Post New Industry Project</h2>
// //       <div className="space-y-3">
// //         <input className="w-full border p-2 rounded" placeholder="Project Title" />
// //         <input className="w-full border p-2 rounded" placeholder="Tech Stack (React, Node, Python...)" />
// //         <textarea className="w-full border p-2 rounded" placeholder="Project Description" rows={4} />
// //         <input className="w-full border p-2 rounded" placeholder="Expected Duration (weeks)" />
// //         <button className="bg-blue-600 text-white px-4 py-2 rounded">Submit Project</button>
// //       </div>
// //     </div>
// //   );
// // }

// // function MyProjects() {
// //   return (
// //     <div className="bg-white p-6 rounded-xl shadow">
// //       <h2 className="text-xl font-semibold mb-4">My Projects</h2>
// //       <table className="w-full border">
// //         <thead className="bg-gray-100">
// //           <tr>
// //             <th className="border p-2">Title</th>
// //             <th className="border p-2">Status</th>
// //             <th className="border p-2">Submissions</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           <tr>
// //             <td className="border p-2">CRM Web App</td>
// //             <td className="border p-2">Approved</td>
// //             <td className="border p-2">12</td>
// //           </tr>
// //           <tr>
// //             <td className="border p-2">E‑commerce API</td>
// //             <td className="border p-2">Pending</td>
// //             <td className="border p-2">—</td>
// //           </tr>
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // function StudentSubmissions() {
// //   return (
// //     <div className="bg-white p-6 rounded-xl shadow">
// //       <h2 className="text-xl font-semibold mb-4">Student Submissions</h2>
// //       <table className="w-full border">
// //         <thead className="bg-gray-100">
// //           <tr>
// //             <th className="border p-2">Student</th>
// //             <th className="border p-2">Project</th>
// //             <th className="border p-2">GitHub</th>
// //             <th className="border p-2">Action</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           <tr>
// //             <td className="border p-2">Sadhna</td>
// //             <td className="border p-2">CRM Web App</td>
// //             <td className="border p-2 text-blue-600">View</td>
// //             <td className="border p-2"><button className="bg-green-500 text-white px-3 py-1 rounded">Review</button></td>
// //           </tr>
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // function FeedbackPanel() {
// //   return (
// //     <div className="bg-white p-6 rounded-xl shadow max-w-xl">
// //       <h2 className="text-xl font-semibold mb-4">Send Feedback</h2>
// //       <textarea className="w-full border p-2 rounded" placeholder="Write feedback for student" rows={4} />
// //       <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded">Send Feedback</button>
// //     </div>
// //   );
// // }
// // export default CompanyDashboard;



// import React, { useState } from "react";
// import { PlusCircle, FolderKanban, Users, MessageSquare } from "lucide-react";
// import { motion } from "framer-motion";

// // ================= PAGE 1 =================
// // Post Project + My Projects (Single Page)

//  function CompanyDashboard() {
//   return (
//     <div className="min-h-screen bg-gray-100 ">
//       <h1 className="text-2xl font-bold mb-6">Projects Management</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Post Project */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
//           <div className="flex items-center gap-2 mb-4">
//             <PlusCircle className="text-blue-600" />
//             <h2 className="text-xl font-semibold">Post New Project</h2>
//           </div>
//           <div className="space-y-3">
//             <input className="w-full border rounded-lg p-2" placeholder="Project Title" />
//             <input className="w-full border rounded-lg p-2" placeholder="Tech Stack (React, Node, etc)" />
//             <textarea className="w-full border rounded-lg p-2" rows={4} placeholder="Project Description" />
//             <input className="w-full border rounded-lg p-2" placeholder="Duration (in weeks)" />
//             <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Submit Project</button>
//           </div>
//         </motion.div>

//         {/* My Projects */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
//           <div className="flex items-center gap-2 mb-4">
//             <FolderKanban className="text-green-600" />
//             <h2 className="text-xl font-semibold">My Projects</h2>
//           </div>

//           <div className="space-y-4">
//             <ProjectCard title="CRM Web App" status="Approved" submissions="12" />
//             <ProjectCard title="E-commerce API" status="Pending" submissions="—" />
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }

// function ProjectCard({ title, status, submissions }) {
//   return (
//     <div className="border rounded-xl p-4 flex justify-between items-center">
//       <div>
//         <h3 className="font-semibold">{title}</h3>
//         <p className={`text-sm ${status === "Approved" ? "text-green-600" : "text-orange-500"}`}>{status}</p>
//       </div>
//       <div className="text-sm text-gray-600">Submissions: {submissions}</div>
//     </div>
//   );
// }

// // ================= PAGE 2 =================
// // Student Submissions + Feedback (Single Page)

// export function StudentSubmissionsPage() {
//   const [feedback, setFeedback] = useState("");

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <h1 className="text-2xl font-bold mb-6">Student Submissions & Feedback</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
//               </tr>
//             </thead>
//             <tbody>
//               <tr className="text-center">
//                 <td className="border p-2">Sadhna</td>
//                 <td className="border p-2">CRM Web App</td>
//                 <td className="border p-2 text-blue-600">View</td>
//               </tr>
//               <tr className="text-center">
//                 <td className="border p-2">Aman</td>
//                 <td className="border p-2">CRM Web App</td>
//                 <td className="border p-2 text-blue-600">View</td>
//               </tr>
//             </tbody>
//           </table>
//         </motion.div>

//         {/* Feedback */}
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
// export default CompanyDashboard;



import React, { useState } from "react";
import { PlusCircle, FolderKanban, Users, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

// ================= PAGE 1 =================
// Post Project + My Projects with popup form and summary

function CompanyDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([
    { title: "CRM Web App", status: "Approved", submissions: 12 },
    { title: "E-commerce API", status: "Pending", submissions: 0 },
  ]);
  const [formData, setFormData] = useState({ title: "", tech: "", description: "", duration: "" });

  const handleSubmit = () => {
    setProjects([...projects, { title: formData.title, status: "Pending", submissions: 0 }]);
    setShowForm(false);
    setFormData({ title: "", tech: "", description: "", duration: "" });
  };

  const totalProjects = projects.length;
  const approvedProjects = projects.filter(p => p.status === "Approved").length;
  const totalSubmissions = projects.reduce((acc, p) => acc + p.submissions, 0);

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Projects Management</h1>

      {/* Summary Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-gray-500">Total Projects</h2>
          <p className="text-3xl font-bold">{totalProjects}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-gray-500">Approved Projects</h2>
          <p className="text-3xl font-bold">{approvedProjects}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-gray-500">Student Submissions</h2>
          <p className="text-3xl font-bold">{totalSubmissions}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {/* Post Project */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="">
          <div className="flex items-center gap-2 mb-4">
            <PlusCircle className="text-blue-600" />
            <h2 className="text-xl font-semibold">Post New Project</h2>
            <button onClick={() => setShowForm(true)} className="ml-auto bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Add Project</button>
          </div>
        </motion.div>

        {/* My Projects */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="text-green-600" />
            <h2 className="text-xl font-semibold">My Projects</h2>
          </div>
          <div className="space-y-4">
            {projects.map((p, idx) => (
              <ProjectCard key={idx} title={p.title} status={p.status} submissions={p.submissions} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Popup Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-4">Add New Project</h2>
            <input className="w-full border rounded-lg p-2 mb-3" placeholder="Project Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <input className="w-full border rounded-lg p-2 mb-3" placeholder="Tech Stack" value={formData.tech} onChange={e => setFormData({...formData, tech: e.target.value})} />
            <textarea className="w-full border rounded-lg p-2 mb-3" rows={4} placeholder="Project Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            <input className="w-full border rounded-lg p-2 mb-3" placeholder="Duration (weeks)" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ title, status, submissions }) {
  return (
    <div className="border rounded-xl p-4 flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className={`text-sm ${status === "Approved" ? "text-green-600" : "text-orange-500"}`}>{status}</p>
      </div>
      <div className="text-sm text-gray-600">Submissions: {submissions}</div>
    </div>
  );
}

export default CompanyDashboard;
