import React, { useState, useEffect } from "react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import API from "../../../api";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from 'framer-motion';


// --- Icons ---
const SearchIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const LocationIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// --- JobCard Component ---
const JobCard = ({
  id, companyLogo, title, companyName, source, location, salary, description, isApplied, onApply,
}) => {
  const sourceStyles = {
    // Glassdoor: " text-green-800",
    // Indeed: " text-blue-800",
    Internal: " text-orange-800",
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        <div className="flex items-start gap-4">
          <img src={companyLogo} alt="logo" className="w-12 h-12 rounded-md object-contain" />
          <div>
            <h2 className="text-lg font-bold text-gray-800">{title}</h2>
            <p className="text-gray-600">{companyName}</p>
          </div>
        </div>
        {source && (
          <span className={`p-2 text-base bg-green-100 font-semibold rounded-lg ${sourceStyles[source] || "bg-gray-500"}`}>
            {source}
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        <div className="flex flex-col gap-3">
          <p className="text-gray-600">{description}...</p>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-1"><LocationIcon className="w-5 h-5" />{location}</div>
            <div className="flex items-center gap-1"><FaIndianRupeeSign />{salary}</div>
          </div>
        </div>
        <button 
          disabled={isApplied}
          onClick={() => onApply(id)}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            isApplied 
            ? "bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200" 
            : "bg-orange-500 text-white hover:bg-orange-600"
          }`}
        >
          {isApplied ? "Applied" : "Apply Now"}
        </button>
      </div>
    </div>
  );
};
const isJobExpired = (deadline) => {
  if (!deadline) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0);

  return deadlineDate < today;
};

const mapApiJobToUI = (job) => ({
  id: job.id,
  employer_id: job.employer_id,
  companyLogo: job.company_logo || "https://cdn.logo.com/hotlink-ok/logo-social.png",
  title: job.title,
  companyName: job.company_name || "Company",
  source: "Internal",
  location: job.location || "N/A",
  salary: job.stipendsalary ? `${job.currency} ${job.stipendsalary}` : "Not Disclosed",
  description: job.description ? job.description.slice(0, 120) : "No description available",
});

const JobSearchPage = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [titleFilter, setTitleFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [appliedJobTitle, setAppliedJobTitle] = useState("");

  const sortJobs = (list) => {
    return [...list].sort((a, b) => (a.isApplied === b.isApplied ? 0 : a.isApplied ? 1 : -1));
  };

  const fetchJobs = async () => {
    setLoading(true);
    try {
      let studentId = null;
      if (sessionStorage.userData) {
        studentId = JSON.parse(sessionStorage.userData).id;
      }
      const res = await API.post("/auth/job_postings/public-list", { student_id: studentId });

      if (res.data.status) {
        const mapped = res.data.data
          .filter(job => 
            job.status !== 2 &&               //  closed by admin
            !isJobExpired(job.applicationdeadline) // deadline crossed
          )
          .map((job) => ({
            ...mapApiJobToUI(job),
            isApplied: job.isApplied || false,
          }));

        // const mapped = res.data.data.map((job) => ({
        //   ...mapApiJobToUI(job),
        //   isApplied: job.isApplied || false,
        // }));
        const sorted = sortJobs(mapped);
        setJobs(sorted);
        setFilteredJobs(sorted);
      }
    } catch (err) {
      toast.error("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

const handleApply = async (jobId) => {
  try {
    const userData = JSON.parse(sessionStorage.userData);
    const studentId = userData.id;
    const currentJob = jobs.find(j => j.id === jobId);

    // 2. API call mein employer_id add karein
    const res = await API.post("/auth/job_applications/apply", { 
      job_id: jobId, 
      student_id: studentId,
      employer_id: currentJob.employer_id // <--- Yeh zaroori hai
    });

    if (res.data.status) {
      setAppliedJobTitle(currentJob.title);
      setShowSuccessPopup(true);
      setTimeout(() => setShowSuccessPopup(false), 3000);

      const updateState = (prev) => {
        const updated = prev.map(j => j.id === jobId ? { ...j, isApplied: true } : j);
        return sortJobs(updated);
      };
      setJobs(updateState);
      setFilteredJobs(updateState);
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to apply");
  }
};

  useEffect(() => { fetchJobs(); }, []);

  const handleSearch = () => {
    const filtered = jobs.filter((job) => {
      const titleMatch = job.title.toLowerCase().includes(titleFilter.toLowerCase());
      const locationMatch = job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return titleMatch && locationMatch;
    });
    setFilteredJobs(sortJobs(filtered));
  };

  return (
    <div className="bg-gray-50  min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-2.5 mb-8">
          <div className="flex-grow flex bg-white border rounded-lg overflow-hidden">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center"><SearchIcon className="w-5 h-5 text-gray-400" /></div>
              <input
                placeholder="Job title"
                value={titleFilter}
                onChange={(e) => setTitleFilter(e.target.value)}
                className="w-full pl-11 py-3 outline-none"
              />
            </div>
            <div className="border-l"></div>
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center"><LocationIcon className="w-5 h-5 text-gray-400" /></div>
              <input
                placeholder="City, state or remote"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full pl-11 py-3 outline-none"
              />
            </div>
          </div>
          <button onClick={handleSearch} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">Find Jobs</button>
        </div>

        <div className="space-y-4">
          {loading ? (
            <p className="text-center text-gray-500">Loading jobs...</p>
          ) : filteredJobs.length ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} {...job} isApplied={job.isApplied} onApply={handleApply} />
            ))
          ) : (
            <div className="text-center bg-white p-10 rounded-xl border text-gray-500">No jobs found matching your criteria</div>
          )}
        </div>
      </div>

      {/* Success Popup Modal */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-white rounded-2xl p-8 shadow-2xl max-w-sm w-full text-center border border-gray-100"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Success!</h3>
              <p className="text-gray-600 mb-6">
                You have successfully applied for <br />
                <span className="font-semibold text-orange-500">{appliedJobTitle}</span>
              </p>
              <button 
                onClick={() => setShowSuccessPopup(false)}
                className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
              >
                Got it!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default JobSearchPage;