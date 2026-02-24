
// // import React, { useState, useMemo, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import API from "../../../api"; 
// // import { toast } from "react-toastify";

// // // --- CONSTANTS ---
// // const ALL_STATUSES = ["All Status", "Applied", "Screening", "Shortlisted", "Interview Scheduled", "Offered", "Rejected"];
// // const CARD_STATUS_OPTIONS = ["Applied", "Screening", "Shortlisted", "Schedule Interview", "Offer Extended", "Rejected"];

// // const statusColors = {
// //   Rejected: "bg-red-100 text-red-700",
// //   Interview_Scheduled: "bg-purple-100 text-purple-700",
// //   Shortlisted: "bg-green-100 text-green-700",
// //   Screening: "bg-yellow-100 text-yellow-700",
// //   Offered: "bg-blue-100 text-blue-700",
// //   Applied: "bg-gray-100 text-gray-700",
// //   "Interview Scheduled": "bg-purple-100 text-purple-700",
// //   "Schedule Interview": "bg-purple-100 text-purple-700",
// //   "Offer Extended": "bg-blue-100 text-blue-700",
// // };

// // const cardVariants = {
// //   hidden: { opacity: 0, y: 20, scale: 0.98 },
// //   visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
// //   exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
// // };

// // const CandidateCard = React.memo(({ candidate, onStatusChange }) => {
// //   const [showStatusDropdown, setShowStatusDropdown] = useState(false);

// //   const handleStatusClick = (newStatus) => {
// //     const normalizedStatus = 
// //         newStatus === "Schedule Interview" ? "Interview_Scheduled" : 
// //         newStatus === "Offer Extended" ? "Offered" : 
// //         newStatus;

// //     onStatusChange(candidate.id, normalizedStatus);
// //     setShowStatusDropdown(false);
// //   };
// // const currentStatusDisplay = candidate.status.replace('_', ' ');
// //   const buttonColorClass = statusColors[candidate.status] || "bg-gray-100 text-gray-700";
// //   return (
// //     <motion.div 
// //       variants={cardVariants} 
// //       layout 
// //       initial="hidden" 
// //       animate="visible" 
// //       exit="exit"
// //       className="bg-white p-5 sm:p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
// //     >
// //       <div className="flex items-start mb-4">
// //         <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-base sm:text-lg font-semibold mr-3 sm:mr-4 shrink-0">
// //           {candidate.name ? candidate.name.charAt(0).toUpperCase() : "?"}
// //         </div>
// //         <div className="flex-grow min-w-0">
// //           <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug truncate">
// //             {candidate.name}
// //           </h3>
// //           <p className="text-gray-600 text-xs sm:text-sm mb-1 truncate">{candidate.position}</p>
// //           <div className="flex flex-wrap gap-2 items-center">
// //             <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${statusColors[candidate.status] || "bg-gray-100 text-gray-700"}`}>
// //               {candidate.status.replace('_', ' ')}
// //             </span>
// //             {/* <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium">
// //               {candidate.category}
// //             </span> */}
// //           </div>
// //         </div>
// //       </div>

// //       <div className="mb-4 text-gray-700 space-y-1">
// //         <div className="flex items-center text-xs sm:text-sm">
// //           <svg className="h-4 w-4 mr-2 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
// //           </svg>
// //           <span className="truncate">{candidate.email}</span>
// //         </div>
// //         <div className="flex items-center text-xs sm:text-sm">
// //           <svg className="h-4 w-4 mr-2 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
// //           </svg>
// //           <span>{candidate.phone}</span>
// //         </div>
// //       </div>

// //       <p className="text-xs sm:text-sm text-gray-600 mb-6 line-clamp-2 ">
// //         {candidate.bio || "No bio available"}
// //       </p>

// //       <div className="relative">
// //         <button 
// //           onClick={() => setShowStatusDropdown(!showStatusDropdown)} 
// //           className={`flex items-center justify-between w-full rounded-lg border px-4 py-2 text-xs sm:text-sm font-bold transition-all ${buttonColorClass} border-current opacity-90 hover:opacity-100 shadow-sm`}
// //         >
// //           <span>Status: {currentStatusDisplay}</span>
// //           <svg className={`ml-2 h-4 w-4 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
// //             <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
// //           </svg>
// //         </button>
// //         <AnimatePresence>
// //           {showStatusDropdown && (
// //             <motion.div 
// //               initial={{ opacity: 0, y: -5 }} 
// //               animate={{ opacity: 1, y: 0 }} 
// //               exit={{ opacity: 0, y: -5 }} 
// //               className="absolute z-20 mt-2 w-full rounded-md shadow-xl bg-white ring-1 ring-black ring-opacity-5 max-h-48 overflow-y-auto"
// //             >
// //               <div className="py-1">
// //                 {CARD_STATUS_OPTIONS.map((status) => (
// //                   <button 
// //                     key={status} 
// //                     onClick={() => handleStatusClick(status)} 
// //                     className="block w-full text-left px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
// //                   >
// //                     {status}
// //                   </button>
// //                 ))}
// //               </div>
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </div>
// //     </motion.div>
// //   );
// // });

// // const Candidates = () => {
// //   const [candidates, setCandidates] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [filterStatus, setFilterStatus] = useState("All Status");
// //   const [showFilterDropdown, setShowFilterDropdown] = useState(false);
// // const fetchCandidates = async () => {
// //   setLoading(true);
// //   try {
// //     // Session storage se user data nikalna
// //     const userData = sessionStorage.getItem("userData");
// //     if (!userData) {
// //       toast.error("User not logged in");
// //       return;
// //     }
    
// //     const employerId = JSON.parse(userData).id; // Make sure 'id' exists here
// //     const res = await API.post("/auth/candidates/public-list", { employerId }); 
    
// //     if (res.data.status) {
// //       setCandidates(res.data.data);
// //     }
// //   } catch (err) {
// //     console.error(err);
// //     toast.error("Failed to load candidates");
// //   } finally {
// //     setLoading(false);
// //   }
// // };
// //   useEffect(() => { fetchCandidates(); }, []);

// //   const handleStatusChange = async (applicationId, newStatus) => {
// //     try {
// //       const res = await API.post("/auth/job_applications/update-status", { 
// //         id: applicationId, 
// //         status: newStatus 
// //       });
      
// //       if (res.data.status) {
// //         toast.success(`Updated to ${newStatus.replace('_', ' ')}`);
// //         setCandidates(prev => 
// //           prev.map(c => c.id === applicationId ? { ...c, status: newStatus } : c)
// //         );
// //       }
// //     } catch (err) {
// //       toast.error("Update failed");
// //     }
// //   };

// //   const filteredCandidates = useMemo(() => {
// //     return candidates.filter(c => {
// //       const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
// //                             c.position.toLowerCase().includes(searchTerm.toLowerCase());
// //       const matchesFilter = filterStatus === "All Status" || c.status === filterStatus;
// //       return matchesSearch && matchesFilter;
// //     });
// //   }, [candidates, searchTerm, filterStatus]);

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <header className="mb-6 sm:mb-10">
// //         <h1 className="text-3xl font-bold text-gray-800">Candidate Management</h1>
// //         <p className="text-gray-500 text-base mt-1">Review and manage student applications</p>
// //       </header>

// //       {/* Responsive Filter/Search Bar */}
// //       <div className="flex flex-col sm:flex-row gap-4 mb-8">
// //         <div className="relative flex-grow">
// //           <svg className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
// //           </svg>
// //           <input 
// //             type="text" 
// //             placeholder="Search by name or job..." 
// //             className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-orange-400 outline-none transition-all" 
// //             value={searchTerm} 
// //             onChange={(e) => setSearchTerm(e.target.value)} 
// //           />
// //         </div>

// //         <div className="relative">
// //           <button 
// //             onClick={() => setShowFilterDropdown(!showFilterDropdown)}
// //             className="w-full sm:w-48 flex items-center justify-between px-4 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
// //           >
// //             <span className="truncate">{filterStatus}</span>
// //             <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
// //               <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
// //             </svg>
// //           </button>
          
// //           <AnimatePresence>
// //             {showFilterDropdown && (
// //               <motion.div 
// //                 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
// //                 className="absolute right-0 mt-2 w-full sm:w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-30"
// //               >
// //                 <div className="py-1">
// //                   {ALL_STATUSES.map((status) => (
// //                     <button 
// //                       key={status} 
// //                       onClick={() => { setFilterStatus(status); setShowFilterDropdown(false); }}
// //                       className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 transition-colors"
// //                     >
// //                       {status}
// //                     </button>
// //                   ))}
// //                 </div>
// //               </motion.div>
// //             )}
// //           </AnimatePresence>
// //         </div>
// //       </div>

// //       <motion.div layout className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4">
// //         <AnimatePresence mode="popLayout">
// //           {loading ? (
// //             <div className="col-span-full py-20 text-center text-gray-400">Loading applications...</div>
// //           ) : filteredCandidates.length > 0 ? (
// //             filteredCandidates.map((c) => (
// //               <CandidateCard key={c.id} candidate={c} onStatusChange={handleStatusChange} />
// //             ))
// //           ) : (
// //             <motion.div 
// //               initial={{ opacity: 0 }} animate={{ opacity: 1 }}
// //               className="col-span-full py-20 bg-white rounded-2xl border border-dashed border-gray-300 text-center"
// //             >
// //               <p className="text-gray-500">No applications found matching your criteria.</p>
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </motion.div>
// //     </div>
// //   );
// // };

// // export default Candidates;


import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import API from "../../../api";
import { toast } from "react-toastify";
import CVPage from "../Student/CVPage"; //   CV PAGE USE

/* ================= CONSTANTS & STYLES ================= */
const ALL_STATUSES = ["All Status", "Applied", "Screening", "Shortlisted", "Interview Scheduled", "Offered", "Rejected"];
const CARD_STATUS_OPTIONS = ["Applied", "Screening", "Shortlisted", "Schedule Interview", "Offer Extended", "Rejected"];

const statusColors = {
  Rejected: "bg-red-100 text-red-700",
  Interview_Scheduled: "bg-purple-100 text-purple-700",
  "Interview Scheduled": "bg-purple-100 text-purple-700",
  Shortlisted: "bg-green-100 text-green-700",
  Screening: "bg-yellow-100 text-yellow-700",
  Offered: "bg-blue-100 text-blue-700",
  Applied: "bg-gray-100 text-gray-700",
  "Schedule Interview": "bg-purple-100 text-purple-700",
  "Offer Extended": "bg-blue-100 text-blue-700",
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
};

/* ================= CANDIDATE CARD  ================= */
const CandidateCard = React.memo(({ candidate, onStatusChange, onViewCV }) => {
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const handleStatusClick = (newStatus) => {
    const normalizedStatus =
      newStatus === "Schedule Interview" ? "Interview_Scheduled" :
      newStatus === "Offer Extended" ? "Offered" :
      newStatus;

    onStatusChange(candidate.id, normalizedStatus);
    setShowStatusDropdown(false);
  };

  const currentStatusDisplay = candidate.status.replace('_', ' ');
  const buttonColorClass = statusColors[candidate.status] || "bg-gray-100 text-gray-700";

  return (
    <motion.div
      variants={cardVariants}
      layout
      initial="hidden"
      animate="visible"
      exit="exit"
      className="bg-white p-5 sm:p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-start mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-base sm:text-lg font-semibold mr-3 sm:mr-4 shrink-0">
          {candidate.name ? candidate.name.charAt(0).toUpperCase() : "?"}
        </div>
        <div className="flex-grow min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug truncate">
            {candidate.name}
          </h3>
          <p className="text-gray-600 text-xs sm:text-sm mb-1 truncate">{candidate.position}</p>
          <div className="flex flex-wrap gap-2 items-center">
            <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${statusColors[candidate.status] || "bg-gray-100 text-gray-700"}`}>
              {candidate.status.replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4 text-gray-700 space-y-1">
        <div className="flex items-center text-xs sm:text-sm">
          <svg className="h-4 w-4 mr-2 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="truncate">{candidate.email}</span>
        </div>
        <div className="flex items-center text-xs sm:text-sm">
          <svg className="h-4 w-4 mr-2 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>{candidate.phone || "N/A"}</span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-gray-600 mb-6 line-clamp-2">
        {candidate.bio || "No bio available"}
      </p>

      <div className="relative">
        <button
          onClick={() => setShowStatusDropdown(!showStatusDropdown)}
          className={`flex items-center justify-between w-full rounded-lg border px-4 py-2 text-xs sm:text-sm font-bold transition-all ${buttonColorClass} border-current opacity-90 hover:opacity-100 shadow-sm`}
        >
          <span>Status: {currentStatusDisplay}</span>
          <svg className={`ml-2 h-4 w-4 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </button>
        <AnimatePresence>
          {showStatusDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute z-20 mt-2 w-full rounded-md shadow-xl bg-white ring-1 ring-black ring-opacity-5 max-h-48 overflow-y-auto"
            >
              <div className="py-1">
                {CARD_STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusClick(status)}
                    className="block w-full text-left px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
        {/*  VIEW CV BUTTON */}
      <div className="mt-4">
        <button
           onClick={() => onViewCV(candidate.student_id)}
           className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg text-sm font-semibold"
        >
          View CV
        </button>
      </div>
    </motion.div>
  );
});

/* ================= MAIN COMPONENT ================= */
const Candidates = () => {
  const [viewCVStudentId, setViewCVStudentId] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All Status");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const fetchJobs = async () => {
    const userData = JSON.parse(sessionStorage.getItem("userData"));
    if (!userData) return;
    const res = await API.post("/auth/job_postings/list", { user_id: userData.id });
    if (res.data.status) setJobs(res.data.data);
  };


  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(sessionStorage.getItem("userData"));
      const res = await API.post("/auth/candidates/public-list", { employerId: userData.id });
      if (res.data.status) setCandidates(res.data.data);
    } catch (err) {
      toast.error("Failed to load candidates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchCandidates();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await API.post("/auth/job_applications/update-status", { id, status });
      if (res.data.status) {
        toast.success(`Updated to ${status.replace('_', ' ')}`);
        setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
      }
    } catch {
      toast.error("Update failed");
    }
  };


  const filteredCandidates = useMemo(() => {
    return candidates.filter((c) => {
      const matchJob = c.job_id === selectedJob?.id;
      const matchSearch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === "All Status" || c.status === filterStatus;
      return matchJob && matchSearch && matchStatus;
    });
  }, [candidates, selectedJob, searchTerm, filterStatus]);
  if (viewCVStudentId) {
      return (
        <CVPage
          studentId={viewCVStudentId}
          onBack={() => setViewCVStudentId(null)}
        />
      );
    }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ========== VIEW 1: JOB LIST========== */}
      {!selectedJob && (
        <>
          <header className="mb-10">
            <h1 className="text-3xl font-bold text-gray-800">Job Applicants</h1>
            <p className="text-gray-500 mt-1">Select a job to view its candidates</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <motion.div
                key={job.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedJob(job)}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start">
                    <h2 className="font-bold text-lg text-gray-900">{job.title}</h2>
                    <span className="bg-orange-100 text-orange-600 text-xs font-bold px-2 py-1 rounded">
                        {job.applicants || 0} Applicants
                    </span>
                </div>
                <p className="text-gray-500 text-sm mt-2">Click to manage applicants</p>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* ========== VIEW 2: CANDIDATES LIST ========== */}
      {selectedJob && (
        <>
          <button
            onClick={() => setSelectedJob(null)}
            className="mb-4 flex items-center text-orange-600 font-semibold hover:underline text-lg"
          >
            <FaArrowLeft /> Back to Jobs
          </button>

          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">{selectedJob.title}</h1>
            <p className="text-gray-500 mt-1">Reviewing candidates for this position</p>
          </header>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
              <svg className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-orange-400 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className="w-full sm:w-48 flex items-center justify-between px-4 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <span className="truncate">{filterStatus}</span>
                <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </button>
              <AnimatePresence>
                {showFilterDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-full sm:w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-30"
                  >
                    <div className="py-1">
                      {ALL_STATUSES.map((status) => (
                        <button
                          key={status}
                          onClick={() => { setFilterStatus(status); setShowFilterDropdown(false); }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 transition-colors"
                        >
                          {status}
                        </button>
                      ))}
                    </div>                   
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Candidates Grid */}
          <motion.div layout className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {loading ? (
                <div className="col-span-full py-20 text-center text-gray-400">Loading...</div>
              ) : filteredCandidates.length > 0 ? (
                filteredCandidates.map((c) => (
                  <CandidateCard key={c.id} candidate={c} onStatusChange={handleStatusChange} onViewCV={setViewCVStudentId}/>
                  
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="col-span-full py-20 bg-white rounded-2xl border border-dashed border-gray-300 text-center"
                >
                  <p className="text-gray-500">No applicants found for this job.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Candidates;