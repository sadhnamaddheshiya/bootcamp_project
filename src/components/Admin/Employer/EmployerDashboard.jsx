import React, { useState, useMemo, useEffect, useContext } from 'react';
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Users,
  CheckSquare,
  Clock,
  ArrowLeft,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import API from "../../../api"; 
import { AuthContext } from "../../../context/AuthContext";
import { toast } from "react-toastify";

const statusColors = {
  Rejected: "bg-red-100 text-red-600",
  Shortlisted: "bg-green-100 text-green-600",
  Screening: "bg-yellow-100 text-yellow-600",
  Offered: "bg-green-100 text-green-600",
  Applied: "bg-gray-100 text-gray-600",
  "Interview Scheduled": "bg-purple-100 text-purple-600",
};


const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div whileHover={{ scale: 1.02 }} className="p-5 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{title}</p>
    </div>
    <div className={`p-3 rounded-full ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </motion.div>
);

const ApplicationCard = ({ name, status, email }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <div className="flex items-center">
      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
        {name?.charAt(0).toUpperCase()}
      </div>
      <div className="ml-4">
        <p className="text-md font-semibold text-gray-800">{name}</p>
        <p className="text-xs text-gray-500">{email}</p>
      </div>
    </div>
    <span className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${statusColors[status] || "bg-gray-100 text-gray-600"}`}>
      {status?.replace('_', ' ').toLowerCase()}
    </span>
  </motion.div>
);

const PostingCard = ({ title, type, applicants }) => (
  <motion.div className="p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <div className="flex justify-between items-start">
      <p className="text-base font-semibold text-gray-800 truncate pr-2">{title}</p>
      <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full capitalize shrink-0 ${type === 'internship' ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'}`}>
        {type}
      </span>
    </div>
    <div className="flex items-center mt-2 text-xs text-gray-500">
      <User className="w-3 h-3 mr-1" />
      <span>{applicants} applicants</span>
    </div>
  </motion.div>
);

// --- MAIN DASHBOARD ---
const EmployerDashboard = ( ) => {
  const navigate = useNavigate(); // Hook initialize
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);
  const sessData = sessionStorage.getItem("userData") ? JSON.parse(sessionStorage.getItem("userData")) : null;
  const employerId = user?.id || sessData?.id;
    const employerName = user?.fullname || sessData?.fullname || "Employer";


  const fetchData = async () => {
    if (!employerId) return;
    setLoading(true);
    try {
      const candRes = await API.post("/auth/candidates/public-list", { employerId });
      const jobRes = await API.post("/auth/job_postings/list", { user_id: employerId });

      if (candRes.data.status) setCandidates(candRes.data.data);
      if (jobRes.data.status) setJobs(jobRes.data.data);
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [employerId]);


  const stats = useMemo(() => {
    const activePostings = jobs.filter(j => j.status === 1).length;
    const totalApps = candidates.length;
    const shortlisted = candidates.filter(c => c.status === "Shortlisted").length;
    const screening = candidates.filter(c => c.status === "Screening").length;

    return [
      { title: "Active Postings", value: activePostings, icon: Briefcase, color: "bg-orange-500" },
      { title: "Total Applications", value: totalApps, icon: Users, color: "bg-pink-500" },
      { title: "Shortlisted", value: shortlisted, icon: CheckSquare, color: "bg-green-500" },
      { title: "In Screening", value: screening, icon: Clock, color: "bg-yellow-500" },
    ];
  }, [jobs, candidates]);

  // Use your existing logic to show latest items
  const recentApplications = useMemo(() => candidates.slice(0, 4), [candidates]);
  const activePostingsList = useMemo(() => jobs.filter(j => j.status === 1).slice(0, 4), [jobs]);

  if (loading) return 
  <div className="p-10 text-center text-gray-500 animate-pulse">Loading Dashboard...</div>;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:text-left sm:flex-row justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Welcome, <span className="text-orange-500">{employerName}</span>
          </h1>
          <p className="text-gray-600 mt-1">Manage your job listings and applicants here.</p>
        </div>
      </div>
      {/* <div className="flex flex-col text-center sm:text-left sm:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Employer Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here is what's happening with your recruitment.</p>
        </div>
      </div> */}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications Column */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-100 h-fit">
          <div className="flex justify-between items-center p-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Recent Applications</h2>
            <button
              onClick={() => navigate("/admin/employer/employer-candidates")}
              className="text-orange-600 text-sm font-semibold flex items-center hover:underline"
            >
              View All
            </button>
            </div>
          <div className="divide-y divide-gray-100">
            {recentApplications.length > 0 ? (
              recentApplications.map((app, index) => (
                <ApplicationCard key={app.id || index} name={app.name} email={app.email} status={app.status} />
              ))
            ) : (
              <p className="p-10 text-center text-gray-400">No applications received yet.</p>
            )}
          </div>
        </div>

        {/* Active Postings Column */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 h-fit">
          <div className="flex justify-between items-center p-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Active Postings</h2>
              <button
                onClick={() => navigate("/admin/employer/employer-jobposting")}
                className="text-orange-600 text-sm font-semibold flex items-center hover:underline"
              >
                View All
              </button>
            </div>
          <div className="divide-y divide-gray-100">
            {activePostingsList.length > 0 ? (
              <AnimatePresence>
              {
              activePostingsList.map((job) => (
                <PostingCard
                  key={job.id}
                  title={job.title}
                  type={job.type || 'job'}
                  applicants={job.applicants || 0}
                />
              ))}
              </AnimatePresence>
            ) : (
              <p className="p-10 text-center text-gray-400">No active job listings.</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div
              // onClick={() => navigate("admin/employer/employer-jobposting")}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 cursor-pointer hover:shadow-lg transition-all flex items-start"
            >
              <Briefcase className="w-6 h-6 text-orange-500 mr-4 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Post a Job</p>
                <p className="text-sm text-gray-500">Create a new listing for students</p>
              </div>
            </div>

            <div
              // onClick={() => navigate("admin/employer/employer-candidates")}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 cursor-pointer hover:shadow-lg transition-all flex items-start"
            >
              <Users className="w-6 h-6 text-orange-500 mr-4 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Review Candidates</p>
                <p className="text-sm text-gray-500">Manage screening and interviews</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;