import React, { useState, useEffect, useCallback, useContext } from "react";
import { CircleAlert, MessageSquare, X, Loader2, XCircle, Github, ExternalLink } from "lucide-react";
import { toast } from "react-toastify";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";

const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        console.error("Failed to parse sessionStorage.userData:", e);
        return {};
    }
};

const getStatusFromStage = (stage) => {
    const stageMap = {
        'Submitted': 'submitted', 
        'Approved': 'approved', 
        'Rejected': 'rejected', 
        'Needs Work': 'needs work', 
    };
    return stageMap[stage] || 'submitted';
};

const statusStyle = {
    approved: "bg-green-100 text-green-700",
    submitted: "bg-blue-100 text-blue-700",
    rejected: "bg-red-100 text-red-700",
    "needs work": "bg-blue-100 text-blue-700",
};

const tabs = ["All", "Submitted", "Approved", "Rejected", "Needs Work"];

const PMSubmission = () => {
    const { sessUserData } = useContext(AuthContext);
    const sessData = getSessData();
    const PM_USER_ID = sessUserData?.id || sessData?.id; 
    
    const [tasks, setTasks] = useState([]); 
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState("All");
    const [page, setPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState(null); 
    const [feedbackInput, setFeedbackInput] = useState("");
    const [scoreInput, setScoreInput] = useState("");

    const PER_PAGE = 10;

    const fetchTasks = useCallback(async () => {
        if (!PM_USER_ID) return; 

        setLoading(true);
        try {
            const res = await API.post("/project/getTasks"); 

            if (res.data.status && Array.isArray(res.data.data)) {
                const allTasks = res.data.data
                    .map(task => ({
                        ...task,
                        status: getStatusFromStage(task.stage),
                        score: task.score, 
                        feedback: task.feedback,
                        github_link: task.github_link,
                        live_link: task.live_link,
                        name: task.users?.fullname || 'N/A',
                        email: task.users?.email || 'N/A',
                        project: task.projects?.title || 'N/A Project',
                        project_manager_id: task.projects?.project_manager_id, 
                        taskTitle: task.title, 
                        description: task.description,
                        submitted: task.submission_date ? new Date(task.submission_date).toLocaleString() : 'N/A',
                    }))
                    .filter(task => 
                        task.project_manager_id === parseInt(PM_USER_ID) &&
                        ['submitted', 'approved', 'rejected', 'needs work'].includes(task.status)
                    );
                
                setTasks(allTasks);
            } else {
                toast.error("Failed to load tasks");
            }
        } catch (error) {
            console.error("API Fetch Tasks Error:", error);
            toast.error("Failed to connect to task data API.");
        } finally {
            setLoading(false);
        }
    }, [PM_USER_ID]);

    useEffect(() => {
        if (PM_USER_ID) fetchTasks();
    }, [fetchTasks, PM_USER_ID]);

    const filteredData = tasks.filter((item) => {
        const itemStatus = item.status; 
        const requiredStatus = activeTab.toLowerCase(); 
        if (requiredStatus === "all") return true;
        // Tab check for "Submitted"
        return itemStatus === requiredStatus;
    });

    const totalPages = Math.ceil(filteredData.length / PER_PAGE);
    const visibleData = filteredData.slice((page - 1) * PER_PAGE, page * PER_PAGE);

    const changeTab = (tab) => {
        setActiveTab(tab);
        setPage(1);
    };

    const openReviewModal = (item) => {
        setSelectedSubmission(item);
        setFeedbackInput(item.feedback || "");
        setScoreInput(item.score || "");
        setShowModal(true);
    };

    const submitReview = async (actionType) => {
        if (!selectedSubmission) return;

        let newStage = actionType;
        let isScoreRequired = (actionType === "Approved");

        if (isScoreRequired && (!feedbackInput.trim() || !scoreInput.trim())) {
             return toast.error("Feedback and Score are required for Approval.");
        }
        if (!isScoreRequired && !feedbackInput.trim()) {
            return toast.error(`Feedback is required for ${actionType.toLowerCase()}.`);
        }
        
        const payload = {
            id: selectedSubmission.id,
            stage: newStage, 
            feedback: feedbackInput,
            score: scoreInput || null
        };

        try {
            const res = await API.post("/project/task-update", payload);
            if (res.data.status) {
                toast.success(`Submission ${actionType.toLowerCase()} successfully!`);
                setShowModal(false);
                fetchTasks(); 
            } else {
                toast.error("Failed to update: " + res.data.message);
            }
        } catch (error) {
            toast.error("An error occurred during review submission.");
        }
    };

    return (
        <div className="bg-[#fafafa] min-h-screen px-4 sm:px-6 pb-24 sm:pb-8">
            <h1 className="text-3xl sm:text-4xl font-semibold">Submissions</h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">Review tasks for your assigned projects</p>

            {/* TABS */}
            <div className="flex overflow-x-auto mt-6 pr-4">
                <div className="flex border border-gray-300 rounded-xl shadow-sm bg-white p-1 gap-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => changeTab(tab)}
                            className={`px-6 sm:px-12 py-2 text-sm rounded-lg whitespace-nowrap transition cursor-pointer ${
                                activeTab === tab ? "bg-gray-300 text-black" : "text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {loading && (
                <div className="flex justify-center items-center mt-8 p-4">
                    <Loader2 className="animate-spin mr-2" size={24} /> Loading...
                </div>
            )}
            
            {!loading && visibleData.length === 0 && (
                <p className="text-center text-gray-500 mt-8">No {activeTab.toLowerCase()} submissions found for your projects.</p>
            )}

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {visibleData.map((item) => (
                    <div key={item.id} className="bg-white border border-gray-200 shadow rounded-xl p-6 w-full min-h-[300px]">
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                            <div className="w-full sm:w-[65%]">
                                <h2 className="text-lg sm:text-xl font-semibold">{item.name}</h2>
                                <p className="text-gray-600 text-sm">{item.email}</p>

                                <div className="mt-3">
                                    <p className="font-semibold text-black text-sm">Project</p>
                                    <p className="text-gray-600 text-sm">{item.project}</p>
                                </div>
                                
                                <div className="mt-2">
                                    <p className="font-semibold text-black text-sm">Task Title</p>
                                    <p className="text-gray-600 text-sm">{item.taskTitle}</p>
                                </div>

                                <div className="mt-4 flex gap-3">
                                    {item.github_link && (
                                        <a href={item.github_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-black transition">
                                            <Github size={14} /> Github
                                        </a>
                                    )}
                                    {item.live_link && (
                                        <a href={item.live_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition">
                                            <ExternalLink size={14} /> Live Link
                                        </a>
                                    )}
                                </div>

                                <div className="mt-2 text-sm">
                                    <p className="font-semibold text-black">Description</p>
                                    <p className="text-gray-600 line-clamp-3">{item.description}</p>
                                </div>

                                {item.status === "approved" && (
                                    <div className="mt-4 border-t border-gray-300 pt-4">
                                        <p className="font-medium text-green-700 text-sm flex items-center gap-2">
                                            <MessageSquare size={16} /> Feedback: {item.feedback}
                                        </p>
                                        <p className="mt-1 text-green-700 font-bold text-sm">Score: {item.score}/100</p>
                                    </div>
                                )}

                                {["rejected", "needs work"].includes(item.status) && (
                                    <div className="mt-4 border-t border-gray-300 pt-4">
                                        <p className={`font-medium ${item.status === 'rejected' ? 'text-red-700' : 'text-blue-700'} text-sm flex items-center gap-2`}>
                                            <MessageSquare size={16} /> Comment: {item.feedback}
                                        </p>
                                    </div>
                                )}

                                <p className="text-gray-500 text-xs mt-3">Submitted: {item.submitted}</p>
                            </div>

                            <div className="flex flex-col items-end gap-3 w-[140px]">
                                <span className={`${statusStyle[item.status] || 'bg-gray-100'} px-3 py-1 text-xs rounded-md capitalize`}>
                                    {item.status}
                                </span>

                                {/* Review button logic: Only show if status is 'submitted' */}
                                {item.status === "submitted" && (
                                    <button
                                        onClick={() => openReviewModal(item)}
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg w-full text-xs sm:text-sm cursor-pointer"
                                    >
                                        Review
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {filteredData.length > PER_PAGE && (
                <div className="flex justify-between items-center gap-3 bg-white px-4 py-3 shadow-md fixed bottom-0 left-0 w-full z-40 sm:static sm:mt-6 sm:rounded-lg">
                    <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 border rounded-lg disabled:opacity-50">Previous</button>
                    <span className="text-sm font-medium">{page} / {totalPages}</span>
                    <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 border rounded-lg disabled:opacity-50">Next</button>
                </div>
            )}

            {/* Modal */}
            {showModal && selectedSubmission && (
                <div className="fixed inset-0 bg-black/80 flex justify-center items-center px-4 z-50">
                    <div className="bg-white w-full max-w-lg rounded-xl p-6 relative">
                        <button onClick={() => setShowModal(false)} className="absolute right-3 top-3 text-gray-500 hover:text-red-500"><X /></button>
                        <h2 className="text-xl font-bold mb-2">Review Submission</h2>
                        <div className="text-sm text-gray-600 mb-4">
                            <p><strong>Student:</strong> {selectedSubmission.name}</p>
                            <p><strong>Task:</strong> {selectedSubmission.taskTitle}</p>
                        </div>

                        <label className="block text-sm font-medium">Feedback *</label>
                        <textarea className="w-full border rounded-lg p-2 mt-1 text-sm h-24" value={feedbackInput} onChange={(e) => setFeedbackInput(e.target.value)} placeholder="Enter feedback..."/>

                        <label className="block mt-4 text-sm font-medium">Score (0-100) *</label>
                        <input type="number" className="w-full border rounded-lg p-2 mt-1 text-sm" value={scoreInput} onChange={(e) => setScoreInput(e.target.value)} placeholder="85"/>

                        <div className="flex justify-between gap-2 mt-6">
                            <button onClick={() => submitReview("Needs Work")} className="border border-blue-400 text-blue-700 px-3 py-2 rounded-lg text-xs w-full flex items-center justify-center gap-1"><CircleAlert size={14}/> Revision</button>
                            <button onClick={() => submitReview("Rejected")} className="border border-red-400 text-red-700 px-3 py-2 rounded-lg text-xs w-full flex items-center justify-center gap-1"><XCircle size={14}/> Reject</button>
                            <button onClick={() => submitReview("Approved")} className="bg-green-500 text-white px-3 py-2 rounded-lg text-xs w-full">Approve</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PMSubmission;