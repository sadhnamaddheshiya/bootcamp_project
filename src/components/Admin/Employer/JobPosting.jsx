import React, { useState, useEffect, useMemo, useContext } from "react"; 
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../../context/AuthContext";
import API from "../../../api"; 
import { toast } from "react-toastify";
import CreateNewJobForm from "./CreateNewJobForm";
import { FaArrowLeft } from "react-icons/fa6";
import { LuBriefcase, LuUsers } from "react-icons/lu";
import { AiOutlinePlus } from "react-icons/ai";
import { RiMapPinLine } from "react-icons/ri";
import { FaRegClock } from "react-icons/fa6";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { BsEye, BsEyeSlash } from "react-icons/bs";

const mapApiDataToUi = (job) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let statusText = "active";

    const hasDeadline = job.applicationdeadline;
    const deadlineDate = hasDeadline
        ? new Date(job.applicationdeadline)
        : null;

    if (deadlineDate) {
        deadlineDate.setHours(0, 0, 0, 0);
    }

    const isExpired = deadlineDate && deadlineDate < today;

    //  FINAL STATUS LOGIC
    if (isExpired) {
        statusText = "closed";
    } else if (job.status === 0) {
        statusText = "draft";
    } else if (job.status === 2) {
        statusText = "closed";
    } else {
        statusText = "active";
    }

    const typeText = job.type ? job.type.toLowerCase() : "job";

    const skillsArray = job.requiredskills
        ? job.requiredskills
              .split(",")
              .map((s) => s.trim())
              .filter((s) => s.length > 0)
        : [];

    return {
        id: job.id,
        title: job.title,
        type: typeText,
        description: job.description,
        status: statusText, //  auto-closed here
        location: job.location,
        compensation: `${job.currency} ${job.stipendsalary || "N/A"}`,
        duration: job.duration,
        postedDate: job.created_at
            ? new Date(job.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
              })
            : "N/A",
        skills: skillsArray,
        applicants: job.applicants || 0,
        fullData: job,
    };
};

const JobCard = ({ job, index, onEdit, onDelete, onStatusChange, onView }) => {
    const statusClass = job.status === "active" ? "bg-green-100 text-green-700" : job.status === "draft" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-700";
    const typeClass = job.type === "job" ? "text-orange-700 bg-orange-100" : "text-blue-700 bg-blue-100";
    const visibleSkills = job.skills.slice(0, 3);
    const hiddenSkillsCount = job.skills.length - 3;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

const menuOptions = [
    {
        label: "Edit Details",
        action: () => onEdit(job),
        icon: <FiEdit className="w-4 h-4" />,
    },
    ...(job.status !== "closed"?[
    {
        label: job.status === "active" ? "Mark Draft" : "Mark Active",
        action: () =>
            onStatusChange(job.id, job.status === "active" ? 0 : 1),
        icon:
            job.status === "active" ? (
                <BsEyeSlash className="w-4 h-4" />
            ) : (
                <BsEye className="w-4 h-4" />
            ),
    },
    ]
    : []),
    {
        label: "Delete",
        action: () => onDelete(job.id),
        icon: <MdDeleteOutline className="w-4 h-4" />,
        danger: true,
    },
];


    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }} 
            whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }} 
            className="bg-white p-6 rounded-xl shadow-lg transition-all border border-gray-100 relative" 
        >

            <div className="absolute top-4 right-4">
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)} 
                    className="text-gray-400 hover:text-gray-600 p-1 rounded-full relative"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                </button>
                
                {isMenuOpen && (
                    <div 
                        onMouseLeave={() => setIsMenuOpen(false)}
                        onBlur={() => setIsMenuOpen(false)}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-10 border border-gray-200"
                    >
                        {menuOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => { option.action(); setIsMenuOpen(false); }}
                                className={`w-full text-left px-4 py-2 text-sm flex items-center hover:bg-gray-50 ${option.danger ? 'text-red-600' : 'text-gray-700'}`}
                            >
                                <span className="w-4 h-4 mr-2">{option.icon}</span>
                                {option.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><LuBriefcase className="w-5 h-5" /></div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className={`px-2 py-0.5 text-xs font-medium rounded ${typeClass} capitalize`}>{job.type}</span>
                            <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusClass} capitalize`}>{job.status}</span>
                        </div>
                    </div>
                </div>
            </div>

            <p className="text-gray-600 mb-4 line-clamp-2">{job.description}</p>

            <div className="grid grid-cols-2 gap-y-3 mb-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2"><RiMapPinLine className="text-gray-400 h-5 w-5 " /><span>{job.location}</span></div>
                <div className="flex items-center space-x-2"><FaRegClock className="text-gray-400 h-5 w-5" /><span>{job.duration}</span></div>
                <div className="flex items-center space-x-2"><LiaRupeeSignSolid className="text-gray-400 h-5 w-5" /><span>{job.compensation}</span></div>
                <div className="flex items-center space-x-2"><LuUsers className="text-gray-400 h-5 w-5" /><span>{job.applicants} applicants</span></div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4">
                {visibleSkills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-xs font-medium bg-gray-50 text-gray-600 rounded-lg border border-gray-200">Required Skills: {skill}</span>
                ))}
                {hiddenSkillsCount > 0 && (<span className="px-3 py-1 text-xs font-medium bg-gray-50 text-gray-600 rounded-full border border-gray-200">+{hiddenSkillsCount} more</span>)}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">Posted {job.postedDate}</span>
                <button
                    onClick={() => onView(job)}
                    className="px-4 py-2 text-sm font-medium text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                >
                    View Details
                </button>
            </div>
        </motion.div>
    );
};


const JobPostingsList = ({ jobs, setView, isLoading, onEdit, onDelete, onView, onStatusChange }) => {
    // --- 1. Call ALL Hooks UNCONDITIONALLY at the top ---
    const [activeFilter, setActiveFilter] = useState("All"); 
    const filters = ["All", "Active", "Draft", "Closed"];

    const jobCounts = useMemo(() => { 
        return filters.reduce((acc, filter) => {
            if (filter === "All") {
                acc[filter] = jobs.length;
            } else {
                const status = filter.toLowerCase();
                acc[filter] = jobs.filter((job) => job.status === status).length;
            }
            return acc;
        }, {});
    }, [jobs, filters]);

    const filteredJobs = useMemo(() => {
        if (activeFilter === "All") {
            return jobs;
        }
        const status = activeFilter.toLowerCase();
        return jobs.filter((job) => job.status === status);
    }, [jobs, activeFilter]);
    
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 bg-white rounded-xl shadow-inner border border-gray-100 mt-6">
                <LuBriefcase className="w-16 h-16 text-gray-300 animate-pulse mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Loading Postings...</h3>
                <p className="text-gray-500">Fetching the latest job data from the server.</p>
            </div>
        );
    }
    const isEmpty = jobs.length === 0;

    const Content = isEmpty ? (
        <div className="flex flex-col items-center justify-center p-4 sm:p-20 bg-white rounded-xl shadow-inner border border-gray-100 mt-6">
            <LuBriefcase className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No postings found</h3>
            <p className="text-gray-500 mb-6">Create your first job posting to get started</p>
            <button
                onClick={() => setView("create")}
                className="flex items-center px-4 py-2 text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-md transition-colors font-medium"
            >
                <AiOutlinePlus className="w-5 h-5 mr-2" />
                Create New Posting
            </button>
        </div>
    ) : (
        <>
            {/* Filter Buttons */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
                <div className="flex space-x-6 text-sm font-medium">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`py-1 transition-all ${
                                activeFilter === filter
                                    ? "border-b-2 border-orange-600 text-orange-600"
                                    : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            {filter} ({jobCounts[filter] || 0})
                        </button>
                    ))}
                </div>
            </div>
            
            {/* Job Cards */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeFilter}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6"
                >
                    {filteredJobs.map((job, index) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            index={index}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onStatusChange={onStatusChange}
                            onView={onView}
                        />
                    ))}

                    {filteredJobs.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="col-span-full text-center p-10 bg-white rounded-xl shadow-inner border border-gray-100 text-gray-500"
                        >
                            No {activeFilter.toLowerCase()} jobs found.
                        </motion.div>
                    )}
                </motion.div>
            </AnimatePresence>
        </>
    );

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className=" min-h-screen">
            <header className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4 w-full">
                {/* Text Section */}
                <div className="text-left">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Job Postings</h1>
                    <p className="text-gray-600 mt-1 text-sm sm:text-base">
                        Manage your job and internship listings
                    </p>
                </div>

                {/* Button Section */}
                <button
                    onClick={() => setView("create")}
                    className="flex items-center px-5 py-2.5 text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-md transition-all font-medium text-sm shrink-0 active:scale-95"
                >
                    <AiOutlinePlus className="w-5 h-5 mr-2" />
                    Create New Posting
                </button>
            </header>
            {Content}
        </motion.div>
    );
};



const JobPosting = () => {
    const [jobs, setJobs] = useState([]);
    const [view, setView] = useState("list");
    const [isLoading, setIsLoading] = useState(false);
    const [jobToEdit, setJobToEdit] = useState(null);
    const { user } = useContext(AuthContext);
    const sessData = sessionStorage.getItem("userData") ? JSON.parse(sessionStorage.getItem("userData")) : null;
    const employerId = user?.id || sessData?.id;

    const fetchJobs = async () => {
        if (!employerId) return;
        setIsLoading(true);
        try {
            const res = await API.post("/auth/job_postings/list", {
                user_id: employerId
            });
            if (res.data.status) {
                const fetchedJobs = res.data.data.map(mapApiDataToUi);
                setJobs(fetchedJobs);
            } else {
                toast.error(res.data.message || "Failed to fetch job list.");
            }
        } catch (err) {
            console.error("Fetch Error:", err);
            toast.error("An error occurred while fetching jobs.");
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        if (view === "list" && employerId) {
            fetchJobs();
        }
    }, [view, employerId]);


    const handleJobSubmit = (apiJobData, isUpdate) => {
        const newJobForList = mapApiDataToUi(apiJobData);
        if (isUpdate) {
            setJobs(prevJobs => prevJobs.map(job => 
                job.id === newJobForList.id ? newJobForList : job
            ));
        } else {
            setJobs(prevJobs => [newJobForList, ...prevJobs]);
        }
        setJobToEdit(null);
        setView("list");
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to close this job posting?")) return;
        try {
            const res = await API.post("/auth/job_postings/delete", {
                id,
                employer_id: employerId
            });
            if (res.data.status) {
                toast.success(res.data.message);
                setJobs(prevJobs => prevJobs.filter(job => job.id !== id));
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error("Failed to delete posting.");
        }
    };

    const handleEdit = (job) => {
        setJobToEdit(job.fullData);
        setView("edit");
    };
    const [jobToView, setJobToView] = useState(null);
    const handleView = (job) => {
        setJobToView(job.fullData);
        setView("view");
    };
    const handleStatusChange = async (id, newStatus) => {
        const statusText = newStatus === 1 ? "activated" : "drafted";
        try {
            const jobToUpdate = jobs.find(j => j.id === id).fullData;
            const res = await API.post("/auth/job_postings", {
                ...jobToUpdate,
                id,
                status: newStatus,
                employer_id: employerId
            });

            if (res.data.status) {
                toast.success(`Job posting ${statusText} successfully.`);
                setJobs(prevJobs => prevJobs.map(job =>
                    job.id === id ? mapApiDataToUi(res.data.data) : job
                ));
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(`Failed to change status.`);
        }
    };

    
const JobDetails = ({ job, onBack }) => {
    if (!job) return null;

return (
  <div className="bg-gradient-to-br from-indigo-50 via-white to-pink-50 p-8 rounded-3xl shadow-2xl border border-indigo-100">
    
    {/* Back Button */}
    <button
      onClick={onBack}
      className="mb-6 inline-flex items-center gap-2 text-xl font-semibold text-orange-500 hover:text-orange-700 transition"
    >
      <FaArrowLeft /> Back to Listings
    </button>

    {/* Header */}
    <div className="mb-4">
        <span className="inline-block mb-3 px-4 py-1 rounded-full bg-orange-100 text-orange-600 text-xl font-semibold">
            JOB DETAILS
        </span>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {job.title}
        </h1>

        <p className="flex items-center gap-3 text-gray-600">
            <span className="flex items-center gap-2 px-3 py-1 rounded-lg bg-pink-100 text-pink-600 text-base">
                <RiMapPinLine className="text-base" />
                {job.location}
            </span>

            <span className="flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-600 text-base">
                <FaRegClock className="text-base" />
                {job.type}
            </span>
        </p>
    </div>

    {/* Sections */}
    <div className="mb-4 bg-gradient-to-br ${color} from-indigo-100 to-indigo-50 rounded-2xl px-5 py-4 shadow-md">
        <h3 className="font-semibold text-lg text-orange-600 mb-2">
            Job Description
        </h3>
        <p className="text-gray-700 leading-relaxed">
            {job.description}
        </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
        <div className="mb-4 bg-gradient-to-br ${color} from-pink-100 to-pink-50 rounded-2xl px-5 py-4 shadow-md">
        <h3 className="font-semibold text-lg text-orange-600 mb-2">
            Responsibilities
        </h3>
        <p className="text-gray-700 leading-relaxed">
            {job.responsibilities}
        </p>
        </div>

        <div className="mb-4 bg-gradient-to-br ${color} from-red-100 to-red-50 rounded-2xl px-5 py-4 shadow-md">
        <h3 className="font-semibold text-lg text-orange-600 mb-2">
            Required Skills
        </h3>
        <p className="text-gray-700 leading-relaxed">
            {job.requiredskills}
        </p>
        </div>
    </div>
    {/* Meta Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {[
            ["Department", job.department, "from-purple-100 to-purple-50"],
            ["Work Mode", job.workmode, "from-blue-100 to-blue-50"],
            ["Experience", job.experiencelevel, "from-amber-100 to-amber-50"],
            ["Salary", `${job.currency} ${job.stipendsalary}`, "from-green-100 to-green-50"],
            ["Duration", job.duration, "from-pink-100 to-pink-50"],
            ["Openings", job.openings, "from-indigo-100 to-indigo-50"],
            ["Deadline", job.applicationdeadline, "from-red-100 to-red-50"],
        ].map(([label, value, color], index) => (
            <div
            key={index}
            className={`bg-gradient-to-br ${color} border border-white rounded-2xl px-5 py-4 shadow-md`}
            >
            <p className="text-base font-semibold text-orange-600">
                {label}
            </p>
            <p className="text-base font-medium text-gray-700 mt-1">
                {value}
            </p>
            </div>
        ))}
    </div>


  </div>
);

};

    return (
        <div className="min-h-screen bg-gray-50">
            {view === "list" && (
                <JobPostingsList
                    jobs={jobs}
                    setView={setView}
                    isLoading={isLoading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                    onView={handleView}
                />
            )}

            {view === "view" && (
                <JobDetails
                    job={jobToView}
                    onBack={() => setView("list")}
                />
            )}

            {view !== "list" && view !== "view" && (
                <CreateNewJobForm
                    setView={setView}
                    addJob={handleJobSubmit}
                    initialData={jobToEdit}
                    isEdit={view === 'edit'}
                    currentEmployerId={employerId}
                />
            )}
        </div>
    );
};

export default JobPosting;  
