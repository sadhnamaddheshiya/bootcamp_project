// // =============================
// // BOOTCAMP – INDUSTRY PLATFORM UI
// // Admin, Company, Student Dashboards (UI ONLY)
// // React + TailwindCSS
// // =============================

// import React from "react";

// // ---------------- ADMIN DASHBOARD ----------------
//  function AllAttendanceSheet() {
//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Admin Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white shadow rounded p-4">Total Students<br /><b>120</b></div>
//         <div className="bg-white shadow rounded p-4">Partner Companies<br /><b>18</b></div>
//         <div className="bg-white shadow rounded p-4">Active Projects<br /><b>24</b></div>
//       </div>

//       <div className="bg-white shadow rounded p-4">
//         <h2 className="font-semibold mb-2">Pending Company Approvals</h2>
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-2">Company</th>
//               <th className="border p-2">Email</th>
//               <th className="border p-2">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td className="border p-2">TechNova Pvt Ltd</td>
//               <td className="border p-2">hr@technova.com</td>
//               <td className="border p-2"><button className="bg-green-500 text-white px-3 py-1 rounded">Approve</button></td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // ---------------- COMPANY DASHBOARD ----------------
// export function CompanyDashboard() {
//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Company Dashboard</h1>

//       <div className="bg-white shadow rounded p-4">
//         <h2 className="font-semibold mb-3">Post New Industry Project</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           <input placeholder="Project Title" className="border p-2 rounded" />
//           <input placeholder="Tech Stack (React, Node, etc)" className="border p-2 rounded" />
//         </div>
//         <textarea placeholder="Project Description" className="border p-2 rounded w-full mt-3" />
//         <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">Submit Project</button>
//       </div>

//       <div className="bg-white shadow rounded p-4">
//         <h2 className="font-semibold mb-3">Your Projects</h2>
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-2">Title</th>
//               <th className="border p-2">Status</th>
//               <th className="border p-2">Submissions</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td className="border p-2">CRM Web App</td>
//               <td className="border p-2">Approved</td>
//               <td className="border p-2">8 Students</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // ---------------- STUDENT DASHBOARD ----------------
// export function StudentDashboard() {
//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Student Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="bg-white shadow rounded p-4">
//           <h2 className="font-semibold">Assigned Project</h2>
//           <p className="mt-2"><b>Title:</b> CRM Web App</p>
//           <p><b>Company:</b> TechNova Pvt Ltd</p>
//           <p><b>Status:</b> In Progress</p>
//         </div>

//         <div className="bg-white shadow rounded p-4">
//           <h2 className="font-semibold mb-2">Submit Your Work</h2>
//           <input placeholder="GitHub Repo Link" className="border p-2 rounded w-full mb-2" />
//           <input placeholder="Live Demo Link" className="border p-2 rounded w-full mb-2" />
//           <button className="bg-green-600 text-white px-4 py-2 rounded">Submit</button>
//         </div>
//       </div>

//       <div className="bg-white shadow rounded p-4">
//         <h2 className="font-semibold">Feedback</h2>
//         <p className="mt-2 text-gray-600">No feedback yet</p>
//       </div>
//     </div>
//   );
// }
// export default AllAttendanceSheet

import React, { useEffect, useState } from "react";
import API from "../../../api"; // axios instance

 function AllAttendanceSheet() {
  const [companies, setCompanies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([
      fetchCompanies(),
      fetchProjects(),
    ]);
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await API.get("/admin/companies");
      setCompanies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await API.get("/admin/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const approveCompany = async (id) => {
    setLoading(true);
    await API.post("/admin/approve-company", { companyId: id });
    await fetchCompanies();
    setLoading(false);
  };

  const approveProject = async (id) => {
    setLoading(true);
    await API.post("/admin/approve-project", { projectId: id });
    await fetchProjects();
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {/* Companies Section */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-4">Partner Companies</h2>
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Company</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c.id}>
                <td className="border p-2">{c.name}</td>
                <td className="border p-2">{c.user.email}</td>
                <td className="border p-2">{c.status}</td>
                <td className="border p-2">
                  {c.status !== "approved" && (
                    <button
                      disabled={loading}
                      onClick={() => approveCompany(c.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Projects Section */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-4">Industry Projects</h2>
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Title</th>
              <th className="border p-2">Company</th>
              <th className="border p-2">Tech Stack</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.title}</td>
                <td className="border p-2">{p.company.name}</td>
                <td className="border p-2">{p.techStack}</td>
                <td className="border p-2">{p.status}</td>
                <td className="border p-2">
                  {p.status === "pending" && (
                    <button
                      disabled={loading}
                      onClick={() => approveProject(p.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AllAttendanceSheet