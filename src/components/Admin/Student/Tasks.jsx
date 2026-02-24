// import React, { useState, useMemo, useEffect } from 'react';
// import { FiCheckCircle } from "react-icons/fi";
// import {  FileText } from "lucide-react";
// import API from "../../../api";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";


// const UploadIcon = ({ className = "h-6 w-6 text-orange-500" }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
//   </svg>
// );



// const ClockIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//   </svg>
// );

// const WarningIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//   </svg>
// );

// const CalendarIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//     </svg>
// );

// const SearchIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//     </svg>
// );

// const FilterIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);


// // --- Helper Components ---
// const SummaryCard = ({ icon, count, label, bgColor }) => (
//   <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 flex-1 min-w-[150px]">
//     <div className={`p-3 rounded-full ${bgColor}`}>
//       {icon}
//     </div>
//     <div>
//       <p className="text-2xl font-bold text-gray-800">{count}</p>
//       <p className="text-sm text-gray-500">{label}</p>
//     </div>
//   </div>
// );



// const getSessData = () => {
//     try {
//         return JSON.parse(sessionStorage.userData || '{}');
//     } catch (e) {
//         console.error("Failed to parse sessionStorage.userData:", e);
//         return {};
//     }
// };
// const StageTag = ({ stage }) => {
//     const styleMap = {
//         Rejected: 'bg-red-100 text-red-700',
//         Pending: 'bg-yellow-100 text-yellow-700',
//         Submitted: 'bg-blue-100 text-blue-700',
//         Approved: 'bg-green-100 text-green-700',
//         'Needs Work': 'bg-orange-100 text-orange-700',
//     };
//     return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styleMap[stage]}`}>{stage}</span>;
// };

// const PriorityTag = ({ priority }) => {
//     const styleMap = {
//         high: 'bg-red-100 text-red-700',
//         medium: 'bg-yellow-100 text-yellow-700',
//     };
//     return <span className={`px-2.5 py-0.5   text-xs font-semibold rounded-full capitalize ${styleMap[priority]}`}>{priority}</span>;
// };



// export default function Tasks() {
//   const [tasks, setTasks] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [stageFilter, setStageFilter] = useState('All Stage');
//    const [courseFilter, setCourseFilter] = useState('All Courses');
//    const navigate = useNavigate();


//   let sessData;
//   if(sessionStorage.length > 0) {
//     sessData = JSON.parse(sessionStorage.userData);
//   }
  
  
//  useEffect(() => {
//     async function fetchData() {
//       try {
//         // Fetch all necessary data in parallel
//         const [tasksRes, projectsRes, teamsRes] = await Promise.all([
//           API.post("/project/getTasks", { student_id: sessData.id }),
//           API.post("/project//getProjects"), // Replace with your actual project list endpoint
//           API.post("/project/getTeams")     // Replace with your actual team list endpoint
//         ]);

//         const rawTasks = tasksRes.data.data;
//         const projects = projectsRes.data.data;
//         const teams = teamsRes.data.data;

//         // Merge the titles and names into the task objects
//         const enrichedTasks = rawTasks.map(task => ({
//           ...task,
//           project_name: projects.find(p => p.id === task.project_id)?.title || 'N/A',
//           team_name: teams.find(t => t.id === task.team_id)?.team_name || 'Individual'
//         }));

//         enrichedTasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
//         setTasks(enrichedTasks);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         toast.error("Failed to load task details");
//       }
//     }
//     fetchData();
//   }, []);

//    const handleSubmission = async (taskId) => {
//       if(confirm('Are you sure to submit?')) {
//         // --- START MODIFICATION ---
//         const currentSubmissionDate = new Date().toISOString(); // Get current date/time as ISO string
//         
//         const tasksData = await API.post("/project/task-update", {
//           id: taskId, 
//           stage: 'Submitted',
//           submission_date: currentSubmissionDate // Send the submission date
//         });
//         
//         setTasks(tasks.map(task => 
//             task.id === taskId 
//             ? { ...task, stage: 'Submitted', submission_date: currentSubmissionDate } // Update local state
//             : task
//         ));
//         // --- END MODIFICATION ---
//         toast.success('Task submitted successfully.');
//         navigate('/admin/student/task');
//       }
//   };
       
      
//   const summaryCounts = useMemo(() => {
//     return tasks.reduce((acc, task) => {
      
//         if (task.stage === 'Submitted') acc.submitted++;
//         if (task.stage === 'Approved') acc.approved++;
//         if (task.stage === 'Pending') acc.pending++;
//          if (task.stage === 'Rejected') acc.rejected++;
//         if (task.stage === 'Needs Work') acc.needswork++;
//         return acc;
//     }, {  submitted: 0, approved: 0, pending: 0, needswork: 0  ,rejected: 0});
//   }, [tasks]);

//   const filteredTasks = useMemo(() => {
//     return tasks.filter(task => {
//         const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || task.description.toLowerCase().includes(searchTerm.toLowerCase());
//         const matchesStage = stageFilter === 'All Stage' || task.stage === stageFilter;
//         const matchesCourse = courseFilter === 'All Courses' || task.priority === courseFilter;

//         return matchesSearch && matchesStage && matchesCourse;
//     });
//   }, [tasks, searchTerm, stageFilter, courseFilter]);

//   return (
//     <div className="bg-slate-50 min-h-screen ">
//       <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        
//         {/* Header */}
//         <header className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Tasks</h1>
//           <p className="text-gray-600 mt-1">Manage your assignments, track deadlines, and submit your work</p>
//         </header>

//         {/* Summary Cards */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
//           <SummaryCard icon={<FileText className="text-blue-500 h-6 w-5 "  />} count={summaryCounts.needswork} label="NeedsWork" bgColor="bg-blue-100" />
//           <SummaryCard icon={<UploadIcon />} count={summaryCounts.submitted} label="Submitted" bgColor="bg-orange-100" />
//           <SummaryCard icon={<FiCheckCircle className='text-green-500 w-6 h-6 '/>} count={summaryCounts.approved} label="Approved" bgColor="bg-green-100" />
//           <SummaryCard icon={<ClockIcon />} count={summaryCounts.pending} label="Pending" bgColor="bg-yellow-100" />
//           <SummaryCard icon={<WarningIcon />} count={summaryCounts.rejected} label="Rejected" bgColor="bg-red-100" />
//         </div>

//         {/* Filters and Actions */}
//         <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
//             <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//                 <div className="relative  w-full md:w-auto lg:w-1/2">
                   
//                     <input 
//                         type="text" 
//                         placeholder="Search assignments and tasks..."
//                         className="w-full  pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none focus:ring-orange-500 "
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <SearchIcon />
//                     </div>
//                 </div>
//                 <div className='border-gray-300 border rounded-lg  '>
//                 <div className='flex items-center justify-center md:justify-end gap-2 m p-2'>
                  
//                      <FilterIcon />
//                 <select className=" md:w-30 border text-gray-600 border-white  rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
//                 value={courseFilter} 
                
//                 onChange={(e) => setCourseFilter(e.target.value)}>
//                     <option>All Courses</option>
//                     <option>High</option>
//                     <option>Medium</option>
//                     <option>Low</option>
    
//                 </select>
//                 <select 
//                     className="md:w-30 border border-white text-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
//                     value={stageFilter}
//                     onChange={(e) => setStageFilter(e.target.value)}
//                 >
//                     <option>All Stage</option>
//                     <option>Rejected</option>
//                     <option>Pending</option>
//                     <option>NeedsWork</option>
//                     <option>Submitted</option>
//                     <option>Approved</option>
//                 </select>
//                 </div>
//                 </div>
//             </div>
             
//         </div>

      

//            <div className="mb-4">
//                 <button className="flex items-center gap-2 px-4 py-2 text-base font-medium text-orange-500 bg-white border border-orange-500 rounded-lg shadow-sm hover:bg-orange-50 transition">
//                    <FileText/>
//                     <span>My Tasks ({filteredTasks.length})</span>
//                 </button>
//             </div>
       
     
//         {/* Task List */}
//                {/* Task List */}
// <div className="space-y-4">
//     {filteredTasks.length > 0 ? (
//         filteredTasks.map(task => (
//             <div key={task.id} className="bg-white p-6 rounded-lg shadow-sm transition hover:shadow-md">
//                 <div className="flex flex-col sm:flex-row justify-between sm:items-start mb-2">
//                   <div >
//                     <h3 className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">{task.title}</h3>
//                     <div className="flex gap-3 mt-1 text-xs font-medium uppercase tracking-wider">
//                       <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
//                         Project: {task.project_name}
//                       </span>
//                       <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
//                         Team: {task.team_name}
//                       </span>
//                     </div>
//                     </div>
//                     <div className="flex items-center space-x-2 mt-3 sm:mt-0 flex-shrink-0 ">
//                         <PriorityTag priority={task.priority} />
//                         <StageTag stage={task.stage} />  
//                     </div>
//                 </div>
//                 <p className="text-gray-600 text-sm mb-4 max-w-xl">{task.description}</p>
                
//                 <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
//                     <div className="flex items-center text-sm text-gray-500">
//                         <CalendarIcon />
//                         <span>Due: {new Date(task.due_date).toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: '2-digit'})}</span>
//                     </div>

//                     {/* --- FIXED FEEDBACK & SCORE SECTION --- */}
//                     {/* Added 'Needs Work' to the inclusion check to match database spacing */}
//                     {['Approved', 'Rejected', 'NeedsWork', 'Needs Work'].includes(task.stage) && (task.feedback || task.score !== null) && (
//                         <div className="bg-gray-50 border-l-4 border-orange-400 p-3 rounded-r-lg flex-1 md:mx-4">
//                             {task.feedback && (
//                                 <>
//                                     <p className="font-semibold text-sm text-gray-700">Feedback:</p>
//                                     <p className="text-sm text-gray-600 italic mb-1">"{task.feedback}"</p>
//                                 </>
//                             )}
//                             {task.score !== null && task.score !== undefined && (
//                                 <p className="text-sm font-bold text-orange-600">
//                                     Score: <span className="text-gray-800">{task.score}</span>
//                                 </p>
//                             )}
//                         </div>
//                     )}
//                     {/* --- END FIXED SECTION --- */}

//                     <div className="sm:ml-6 flex-shrink-0">
//                         {(task.stage === 'Pending' || task.stage === 'Rejected' || task.stage === 'NeedsWork' || task.stage === 'Needs Work' || task.stage === 'In_Progress') && (
//                             <button 
//                                 onClick={() => handleSubmission(task.id)}
//                                 className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-orange-500 text-white font-semibold rounded-lg shadow-sm hover:bg-orange-600 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
//                             >
//                                 <UploadIcon className="h-5 w-5" />
//                                 {(['Rejected',  'Needs Work'].includes(task.stage)) ? 'Resubmit' : 'Submit Now'}
//                             </button>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         ))
//     ) : (
//         <div className="text-center py-12 bg-white rounded-lg shadow-sm">
//             <h3 className="text-xl font-semibold text-gray-700">No tasks found</h3>
//             <p className="text-gray-500 mt-2">Try adjusting your search or filter settings.</p>
//         </div>
//     )}
// </div>
//      </div>
//     </div>
//   );
// }
import React, { useState, useMemo, useEffect } from 'react';
import { FiCheckCircle, FiX, FiGithub, FiExternalLink } from "react-icons/fi";
import { FileText } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// --- Helper Components ---
const UploadIcon = ({ className = "h-6 w-6 text-orange-500" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const FilterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);

const SummaryCard = ({ icon, count, label, bgColor }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 flex-1 min-w-[150px]">
        <div className={`p-3 rounded-full ${bgColor}`}>
            {icon}
        </div>
        <div>
            <p className="text-2xl font-bold text-gray-800">{count}</p>
            <p className="text-sm text-gray-500">{label}</p>
        </div>
    </div>
);

const StageTag = ({ stage }) => {
    const styleMap = {
        Rejected: 'bg-red-100 text-red-700',
        Pending: 'bg-yellow-100 text-yellow-700',
        Submitted: 'bg-blue-100 text-blue-700',
        Approved: 'bg-green-100 text-green-700',
        'Needs Work': 'bg-orange-100 text-orange-700',
        'NeedsWork': 'bg-orange-100 text-orange-700',
    };
    return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styleMap[stage]}`}>{stage}</span>;
};

const PriorityTag = ({ priority }) => {
    const styleMap = {
        high: 'bg-red-100 text-red-700',
        medium: 'bg-yellow-100 text-yellow-700',
    };
    return <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${styleMap[priority]}`}>{priority}</span>;
};

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [stageFilter, setStageFilter] = useState('All Stage');
    const [courseFilter, setCourseFilter] = useState('All Courses');
    const navigate = useNavigate();

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [submissionData, setSubmissionData] = useState({ github_link: '', live_link: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    let sessData = sessionStorage.userData ? JSON.parse(sessionStorage.userData) : {};

    useEffect(() => {
        async function fetchData() {
            try {
                const [tasksRes, projectsRes, teamsRes] = await Promise.all([
                    API.post("/project/getTasks", { student_id: sessData.id }),
                    API.post("/project/getProjects"),
                    API.post("/project/getTeams")
                ]);

                const rawTasks = tasksRes.data.data || [];
                const projects = projectsRes.data.data || [];
                const teams = teamsRes.data.data || [];

                const enrichedTasks = rawTasks.map(task => ({
                    ...task,
                    project_name: projects.find(p => p.id === task.project_id)?.title || 'N/A',
                    team_name: teams.find(t => t.id === task.team_id)?.team_name || 'Individual'
                }));

                enrichedTasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
                setTasks(enrichedTasks);
            } catch (error) {
                console.error("Error fetching data:", error);
                toast.error("Failed to load task details");
            }
        }
        fetchData();
    }, []);

    const openSubmitModal = (task) => {
        setSelectedTask(task);
        setSubmissionData({ 
            github_link: task.github_link || '', 
            live_link: task.live_link || '' 
        });
        setIsModalOpen(true);
    };

    const handleFinalSubmission = async (e) => {
        e.preventDefault();
        if (!submissionData.github_link) {
            return toast.warn("Github Link is required");
        }

        setIsSubmitting(true);
        try {
            const currentSubmissionDate = new Date().toISOString();
            const payload = {
                id: selectedTask.id,
                stage: 'Submitted',
                submission_date: currentSubmissionDate,
                github_link: submissionData.github_link,
                live_link: submissionData.live_link
            };

            const response = await API.post("/project/task-update", payload);

            if (response.data.status) {
                setTasks(tasks.map(task =>
                    task.id === selectedTask.id
                        ? { ...task, ...payload }
                        : task
                ));
                toast.success('Task submitted successfully.');
                setIsModalOpen(false);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Submission failed");
        } finally {
            setIsSubmitting(false);
        }
    };

    const summaryCounts = useMemo(() => {
        return tasks.reduce((acc, task) => {
            if (task.stage === 'Submitted') acc.submitted++;
            if (task.stage === 'Approved') acc.approved++;
            if (task.stage === 'Pending') acc.pending++;
            if (task.stage === 'Rejected') acc.rejected++;
            if (task.stage === 'Needs Work' || task.stage === 'NeedsWork') acc.needswork++;
            return acc;
        }, { submitted: 0, approved: 0, pending: 0, needswork: 0, rejected: 0 });
    }, [tasks]);

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                 task.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStage = stageFilter === 'All Stage' || task.stage === stageFilter;
            const matchesCourse = courseFilter === 'All Courses' || task.priority === courseFilter;
            return matchesSearch && matchesStage && matchesCourse;
        });
    }, [tasks, searchTerm, stageFilter, courseFilter]);

    return (
        <div className="bg-slate-50 min-h-screen ">
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">

                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Tasks</h1>
                    <p className="text-gray-600 mt-1">Manage your assignments, track deadlines, and submit your work</p>
                </header>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
                    <SummaryCard icon={<FileText className="text-blue-500 h-6 w-5 " />} count={summaryCounts.needswork} label="NeedsWork" bgColor="bg-blue-100" />
                    <SummaryCard icon={<UploadIcon />} count={summaryCounts.submitted} label="Submitted" bgColor="bg-orange-100" />
                    <SummaryCard icon={<FiCheckCircle className='text-green-500 w-6 h-6 ' />} count={summaryCounts.approved} label="Approved" bgColor="bg-green-100" />
                    <SummaryCard icon={<ClockIcon />} count={summaryCounts.pending} label="Pending" bgColor="bg-yellow-100" />
                    <SummaryCard icon={<WarningIcon />} count={summaryCounts.rejected} label="Rejected" bgColor="bg-red-100" />
                </div>

                {/* Filters */}
                <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="relative w-full md:w-auto lg:w-1/2">
                            <input
                                type="text"
                                placeholder="Search assignments and tasks..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none focus:ring-orange-500 "
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                        </div>
                        <div className='border-gray-300 border rounded-lg'>
                            <div className='flex items-center justify-center md:justify-end gap-2 p-2'>
                                <FilterIcon />
                                <select className="md:w-30 border text-gray-600 border-white rounded-lg focus:ring-2 focus:ring-orange-500 transition"
                                    value={courseFilter}
                                    onChange={(e) => setCourseFilter(e.target.value)}>
                                    <option>All Courses</option>
                                    <option>High</option>
                                    <option>Medium</option>
                                    <option>Low</option>
                                </select>
                                <select className="md:w-30 border border-white text-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 transition"
                                    value={stageFilter}
                                    onChange={(e) => setStageFilter(e.target.value)}>
                                    <option>All Stage</option>
                                    <option>Rejected</option>
                                    <option>Pending</option>
                                    <option>NeedsWork</option>
                                    <option>Submitted</option>
                                    <option>Approved</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <button className="flex items-center gap-2 px-4 py-2 text-base font-medium text-orange-500 bg-white border border-orange-500 rounded-lg shadow-sm hover:bg-orange-50 transition">
                        <FileText />
                        <span>My Tasks ({filteredTasks.length})</span>
                    </button>
                </div>

                {/* Task List */}
                <div className="space-y-4">
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map(task => (
                            <div key={task.id} className="bg-white p-6 rounded-lg shadow-sm transition hover:shadow-md">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-start mb-2">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">{task.title}</h3>
                                        <div className="flex gap-3 mt-1 text-xs font-medium uppercase tracking-wider">
                                            <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded">Project: {task.project_name}</span>
                                            <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Team: {task.team_name}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2 mt-3 sm:mt-0 flex-shrink-0 ">
                                        <PriorityTag priority={task.priority} />
                                        <StageTag stage={task.stage} />
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm mb-4 max-w-xl">{task.description}</p>

                                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <CalendarIcon />
                                            <span>Due: {new Date(task.due_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' })}</span>
                                        </div>
                                        {task.github_link && (
                                            <div className="flex gap-4">
                                                <a href={task.github_link} target="_blank" rel="noreferrer" className="flex items-center text-xs text-blue-600 hover:underline"><FiGithub className="mr-1"/> Github</a>
                                                {task.live_link && <a href={task.live_link} target="_blank" rel="noreferrer" className="flex items-center text-xs text-green-600 hover:underline"><FiExternalLink className="mr-1"/> Live Link</a>}
                                            </div>
                                        )}
                                    </div>

                                    {['Approved', 'Rejected', 'NeedsWork', 'Needs Work'].includes(task.stage) && (task.feedback || task.score !== null) && (
                                        <div className="bg-gray-50 border-l-4 border-orange-400 p-3 rounded-r-lg flex-1 md:mx-4">
                                            {task.feedback && (
                                                <>
                                                    <p className="font-semibold text-sm text-gray-700">Feedback:</p>
                                                    <p className="text-sm text-gray-600 italic mb-1">"{task.feedback}"</p>
                                                </>
                                            )}
                                            {task.score !== null && task.score !== undefined && (
                                                <p className="text-sm font-bold text-orange-600">
                                                    Score: <span className="text-gray-800">{task.score}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="sm:ml-6 flex-shrink-0">
                                        {['Pending', 'Rejected', 'NeedsWork', 'Needs Work', 'In_Progress'].includes(task.stage) && (
                                            <button
                                                onClick={() => openSubmitModal(task)}
                                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-orange-500 text-white font-semibold rounded-lg shadow-sm hover:bg-orange-600 transition-colors"
                                            >
                                                <UploadIcon className="h-5 w-5" />
                                                {(['Rejected', 'Needs Work', 'NeedsWork'].includes(task.stage)) ? 'Resubmit' : 'Submit Now'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                            <h3 className="text-xl font-semibold text-gray-700">No tasks found</h3>
                            <p className="text-gray-500 mt-2">Try adjusting your search or filter settings.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Submission Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-800">Submit Task</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <FiX size={24} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleFinalSubmission} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Github Repository Link <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <FiGithub className="absolute left-3 top-3 text-gray-400" />
                                    <input 
                                        type="url" 
                                        required
                                        placeholder="https://github.com/your-username/repo"
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={submissionData.github_link}
                                        onChange={(e) => setSubmissionData({...submissionData, github_link: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Live Project Link (Optional)</label>
                                <div className="relative">
                                    <FiExternalLink className="absolute left-3 top-3 text-gray-400" />
                                    <input 
                                        type="url" 
                                        placeholder="https://your-project.vercel.app"
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={submissionData.live_link}
                                        onChange={(e) => setSubmissionData({...submissionData, live_link: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button 
                                    type="button" 
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="flex-1 px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 disabled:bg-orange-300"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Confirm Submit'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}