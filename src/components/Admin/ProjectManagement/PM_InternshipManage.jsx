import { UserCheck, Users, Calendar, UserPlus, Search, MessageSquare, X, Plus, ArrowLeft, BookOpen, Tag, Pencil, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import API from '../../../api';
import { AuthContext } from "../../../context/AuthContext";
import { toast } from "react-toastify";
import { useState, useContext, useEffect } from 'react';

const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        console.error("Failed to parse sessionStorage.userData:", e);
        return {};
    }
};

const PM_InternshipManage = () => {
    const [activeTab, setActiveTab] = useState('Ready for Assignment');
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProjectId, setCurrentProjectId] = useState(null);
    
    // Data States
    const [users, setUsers] = useState([]);
    const [managePM, setManagePM] = useState([]);
    const [projects, setProjects] = useState([]);
    const [courses, setCourses] = useState([]);
    const [activeInterns, setActiveInterns] = useState([]); // <--- New state for Active Interns API
    const [loading, setLoading] = useState(true);

    // Form States
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [stage, setStage] = useState('Planning');
    const [priority, setPriority] = useState('Medium');
    const [due_date, setDueDate] = useState('');
    const [course_id, setCourseId] = useState('');
    const [course_category, setCourseCategory] = useState('');
    const [availableCategories, setAvailableCategories] = useState([]);
    const [selectedProjectId, setSelectedProjectId] = useState('');
    const [tech_stack, setTechStack] = useState([]);
    const [techInput, setTechInput] = useState('');

    const sessData = getSessData();
    const { sessUserData } = useContext(AuthContext);
    const loggedInUser = sessUserData?.id || sessData?.id;

    useEffect(() => {
        if (loggedInUser) loadData();
    }, [loggedInUser]);

    const loadData = async () => {
        try {
            setLoading(true);
            const [usersRes, pmRes, projectsRes, coursesRes, activeRes] = await Promise.all([
                API.post("/auth/users", { id: loggedInUser }),
                API.post("/auth/manage-pm"),
                API.post("/project/getinternshipProjects", {}),
                API.post("/content/courses", { course_status: "Internship" }),
                API.post("/project/active-interns", { pm_id: loggedInUser }) // <--- Your new API
            ]);

            setUsers(usersRes.data.data || []);
            setManagePM(pmRes.data.data || []);
            setCourses((coursesRes.data.data || []).filter(c => c.course_status === "Internship"));
            setProjects((projectsRes.data.data || []).filter(p => p.project_manager_id === loggedInUser));
            setActiveInterns(activeRes.data.data || []); // <--- Setting active interns

        } catch (error) {
            toast.error("Error fetching data");
        } finally {
            setLoading(false);
        }
    };

    // Filter students for "Ready" tab (Who are assigned to PM but NOT yet in activeInterns list)
    const readyStudents = users.filter(user =>
        user.role_id === 10 &&
        managePM.some(m => m.student_id === user.id && Number(m.pm_id) === Number(loggedInUser)) &&
        !activeInterns.some(active => active.student_id === user.id)
    );

    const filteredProjects = projects.filter(p => 
        Number(p.course_id) === Number(selectedStudent?.course_id) &&
        p.course_category === selectedStudent?.course_category
    );

    const handleAssignSubmit = async () => {
        if (!selectedProjectId) {
            toast.warn("Please select a project first");
            return;
        }
        try {
            const res = await API.post("/project/assign-project", {
                student_id: Number(selectedStudent.id),
                project_id: Number(selectedProjectId),
                assigned_by: Number(loggedInUser),
                status: 'assigned'
            });
            if (res.data.status) {
                toast.success("Project assigned successfully!");
                setShowAssignModal(false);
                setSelectedProjectId('');
                loadData(); // Re-fetch to move student from Ready to Active
            } else {
                toast.error(res.data.message || "Assignment failed");
            }
        } catch (error) {
            toast.error("Server error during assignment");
        }
    };

    const handleCourseSelect = (selectedId) => {
        setCourseId(selectedId);
        setCourseCategory('');
        const selectedCourse = courses.find(c => String(c.id) === String(selectedId));
        if (selectedCourse && selectedCourse.category) {
            const cats = selectedCourse.category.split(',').map(cat => cat.trim()).filter(cat => cat !== "");
            setAvailableCategories(cats);
        } else {
            setAvailableCategories([]);
        }
    };

    const addTechTag = () => {
        if (techInput.trim() && !tech_stack.includes(techInput.trim())) {
            setTechStack([...tech_stack, techInput.trim()]);
        }
        setTechInput('');
    };

    const removeTechTag = (indexToRemove) => {
        setTechStack(tech_stack.filter((_, index) => index !== indexToRemove));
    };

    const handleEditClick = (proj) => {
        setIsEditing(true);
        setCurrentProjectId(proj.id);
        setTitle(proj.title || '');
        setDescription(proj.description || '');
        setStage(proj.stage || 'Planning');
        setPriority(proj.priority || 'Medium');
        setDueDate(proj.due_date ? new Date(proj.due_date).toISOString().split('T')[0] : '');
        setCourseId(proj.course_id || '');
        try {
            setTechStack(proj.tech_stack ? JSON.parse(proj.tech_stack) : []);
        } catch (e) { setTechStack([]); }
        
        const selectedCourse = courses.find(c => String(c.id) === String(proj.course_id));
        if (selectedCourse && selectedCourse.category) {
            setAvailableCategories(selectedCourse.category.split(',').map(cat => cat.trim()));
        }
        setCourseCategory(proj.course_category || '');
        setIsProjectModalOpen(true);
    };

    const handleDeleteProject = async (id) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            try {
                const res = await API.post("/project/update-internship-projects", { id, status: 0 }); 
                if (res.data.status) {
                    toast.success("Project Deleted");
                    setProjects(projects.filter(p => p.id !== id));
                }
            } catch (error) { toast.error("Failed to delete project"); }
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) { toast.error("Title is required"); return; }
        const projectPayload = {
            id: currentProjectId,
            title, description, stage, priority,
            due_date: due_date ? new Date(due_date).toISOString() : null,
            project_manager_id: parseInt(loggedInUser),
            course_id: course_id ? parseInt(course_id) : null,
            course_category: course_category,
            tech_stack: JSON.stringify(tech_stack)
        };
        try {
            const endpoint = isEditing ? "/project/update-internship-projects" : "/project/internship-projects";
            const res = await API.post(endpoint, projectPayload);
            if (res.data.status) {
                toast.success(isEditing ? "Project Updated" : "Project Created");
                loadData();
                setIsProjectModalOpen(false);
                resetForm();
            }
        } catch (error) { toast.error("Operation failed"); }
    };

    const resetForm = () => {
        setIsEditing(false); setCurrentProjectId(null);
        setTitle(''); setDescription(''); setStage('Planning'); setPriority('Medium');
        setDueDate(''); setCourseId(''); setCourseCategory(''); setAvailableCategories([]);
        setTechStack([]); setTechInput('');
    };

    const stats = [
        { label: 'Ready for Assignment', value: readyStudents.length, icon: UserCheck, bg: 'bg-green-500' },
        { label: 'Active Interns', value: activeInterns.length, icon: Users, bg: 'bg-blue-500' },
        { label: 'My Projects', value: projects.length, icon: UserPlus, bg: 'bg-orange-500' },
        { label: 'Courses Available', value: courses.length, icon: BookOpen, bg: 'bg-purple-500' },
    ];

    if (loading) return <div className="p-8 text-center font-bold text-orange-600">Loading Dashboard...</div>;

    return (
        <div className="p-8 bg-[#F9FAFB] min-h-screen font-sans text-gray-900">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-[28px] font-bold text-slate-800">Internship Management</h1>
                    <p className="text-gray-500 text-sm mt-1">Assign projects and manage your assigned interns</p>
                </div>
                <button 
                    onClick={() => { resetForm(); setIsProjectModalOpen(true); }}
                    className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-700 transition shadow-md shadow-orange-600/10"
                >
                    <Plus size={20} /> Create New Project
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-5">
                        <div className={`${stat.bg} p-4 rounded-xl shadow-sm`}>
                            <stat.icon className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-8 mb-8 border-b border-gray-100">
                {['Ready for Assignment', 'Active Interns', 'Project Catalog'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 px-2 text-sm font-semibold transition-all relative ${
                            activeTab === tab ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
                        }`}
                    >
                        {tab}
                        {activeTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 rounded-full" />}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                <div className="p-8">
                    {/* TAB: READY FOR ASSIGNMENT */}
                    {activeTab === 'Ready for Assignment' && (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-gray-400 text-xs text-left uppercase tracking-wider border-b border-gray-50">
                                        <th className="pb-4 font-semibold">Student Name</th>
                                        <th className="pb-4 font-semibold">Course Title</th>
                                        <th className="pb-4 font-semibold">Category</th>
                                        <th className="pb-4 font-semibold">Status</th>
                                        <th className="pb-4 font-semibold text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {readyStudents.length > 0 ? readyStudents.map((s) => (
                                        <tr key={s.id} className="group hover:bg-gray-50/50">
                                            <td className="py-5 font-semibold text-slate-700">
                                                {s.fullname}<br/>
                                                <span className="text-xs font-normal text-gray-400">{s.email}</span>
                                            </td>
                                            <td className="py-5">
                                                <div className="flex items-center gap-1 text-sm text-slate-600">
                                                    <BookOpen size={14} className="text-orange-500" />
                                                    {courses.find(c => String(c.id) === String(s.course_id))?.title || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="py-5">
                                                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[11px] font-medium border border-blue-100">
                                                    {s.course_category || 'General'}
                                                </span>
                                            </td>
                                            <td className="py-5">
                                                <span className="text-emerald-500 text-[10px] uppercase font-bold bg-emerald-50 px-2 py-1 rounded">Ready</span>
                                            </td>
                                            <td className="py-5 text-right">
                                                <button 
                                                    onClick={() => { setSelectedStudent(s); setShowAssignModal(true); }}
                                                    className="bg-orange-600 text-white px-5 py-2 rounded-lg text-xs font-bold hover:bg-orange-700 transition"
                                                >
                                                    Assign Project
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="5" className="py-20 text-center text-gray-400">No students waiting for assignment.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* TAB: ACTIVE INTERNS */}
                    {activeTab === 'Active Interns' && (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-gray-400 text-xs text-left uppercase tracking-wider border-b border-gray-50">
                                        <th className="pb-4 font-semibold">Intern Name</th>
                                        <th className="pb-4 font-semibold">Assigned Project</th>
                                        <th className="pb-4 font-semibold">Assigned Date</th>
                                        <th className="pb-4 font-semibold">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {activeInterns.length > 0 ? activeInterns.map((intern) => (
                                        <tr key={intern.id} className="hover:bg-gray-50/50">
                                            <td className="py-5 font-semibold text-slate-700">
                                                {intern.fullname}<br/>
                                                <span className="text-xs font-normal text-gray-400">{intern.email}</span>
                                            </td>
                                            <td className="py-5">
                                                <div className="text-sm font-medium text-orange-600">
                                                    {intern.project_title}
                                                </div>
                                            </td>
                                            <td className="py-5 text-gray-500 text-xs font-medium">
                                                {new Date(intern.assigned_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td className="py-5">
                                                <span className="text-blue-500 text-[10px] uppercase font-bold bg-blue-50 px-2 py-1 rounded">Assigned</span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="4" className="py-20 text-center text-gray-400">No active interns with assigned projects.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* TAB: PROJECT CATALOG */}
                    {activeTab === 'Project Catalog' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.map((proj) => {
                                const course = courses.find(c => String(c.id) === String(proj.course_id));
                                let techTags = [];
                                try { techTags = proj.tech_stack ? JSON.parse(proj.tech_stack) : []; } catch(e) { techTags = []; }
                                return (
                                    <div key={proj.id} className="relative group border border-gray-100 p-6 rounded-2xl bg-gray-50/50 hover:border-orange-200 transition flex flex-col justify-between">
                                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleEditClick(proj)} className="p-1.5 bg-white border border-gray-100 rounded-lg text-blue-600 hover:bg-blue-50">
                                                <Pencil size={14} />
                                            </button>
                                            <button onClick={() => handleDeleteProject(proj.id)} className="p-1.5 bg-white border border-gray-100 rounded-lg text-red-600 hover:bg-red-50">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-start mb-4 pr-16">
                                                <h3 className="font-bold text-slate-800 line-clamp-1">{proj.title}</h3>
                                                <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-orange-100 text-orange-600">{proj.priority}</span>
                                            </div>
                                            {course && (
                                                <div className="flex items-center text-[11px] font-semibold text-gray-500 mb-2">
                                                    <BookOpen size={14} className="mr-1 text-orange-500" /> {course.title}
                                                </div>
                                            )}
                                            {proj.course_category && (
                                                <div className="flex items-center text-[11px] font-medium text-gray-400 mb-4">
                                                    <Tag size={14} className="mr-1" /> {proj.course_category}
                                                </div>
                                            )}
                                            <p className="text-sm text-gray-500 mb-4 line-clamp-2">{proj.description || "No description provided."}</p>
                                            <div className="flex flex-wrap gap-1 mb-4">
                                                {techTags.map((tag, i) => (
                                                    <span key={i} className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-md font-bold uppercase">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-gray-400 uppercase">{proj.stage?.replace('_', ' ')}</span>
                                            <span className="text-[10px] text-gray-400 italic">ID: {proj.id}</span>
                                        </div>
                                    </div>
                                );
                            })}
                            {projects.length === 0 && <div className="col-span-full py-20 text-center text-gray-400">No projects found in your catalog.</div>}
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL: CREATE/EDIT PROJECT */}
            <AnimatePresence>
                {isProjectModalOpen && (
                    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-y-auto"
                        >
                            <div className="p-6 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-800">{isEditing ? 'Edit Internship Project' : 'Create New Internship Project'}</h2>
                                <button onClick={() => setIsProjectModalOpen(false)} className="text-gray-500 hover:text-gray-800"><X /></button>
                            </div>
                            <form onSubmit={handleFormSubmit} className="p-6 space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
                                    <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500" placeholder="e.g. Advanced AI Chatbot" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                                        <select value={course_id} onChange={(e) => handleCourseSelect(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500">
                                            <option value="">Select Course</option>
                                            {courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Course Category</label>
                                        <select value={course_category} onChange={(e) => setCourseCategory(e.target.value)} disabled={availableCategories.length === 0}
                                            className={`w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500 ${availableCategories.length === 0 ? 'bg-gray-100' : 'bg-white'}`}
                                        >
                                            <option value="">Select Category</option>
                                            {availableCategories.map((cat, index) => <option key={index} value={cat}>{cat}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tech Stack</label>
                                    <div className="flex gap-2 mb-2">
                                        <input type="text" value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechTag())}
                                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500" placeholder="E.g., React, Node.js" 
                                        />
                                        <button type="button" onClick={addTechTag} className="bg-emerald-500 text-white p-2 rounded-lg hover:bg-emerald-600"><Plus size={20} /></button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {tech_stack.map((tag, index) => (
                                            <span key={index} className="flex items-center gap-1 bg-slate-800 text-white text-xs px-3 py-1.5 rounded-full">
                                                {tag} <X size={12} className="cursor-pointer hover:text-red-400" onClick={() => removeTechTag(index)} />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500" placeholder="What will the intern build?"></textarea>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                                        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500">
                                            <option value="Low">Low</option><option value="Medium">Medium</option><option value="High">High</option><option value="Urgent">Urgent</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                                        <input type="date" value={due_date} onChange={(e) => setDueDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500" />
                                    </div>
                                </div>
                                <div className="p-6 bg-gray-50 -mx-6 -mb-6 border-t flex justify-end gap-4">
                                    <button type="button" onClick={() => setIsProjectModalOpen(false)} className="px-5 py-2 border border-gray-300 rounded-lg bg-white">Cancel</button>
                                    <button type="submit" className="px-5 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-bold shadow-lg shadow-orange-600/20">
                                        {isEditing ? 'Save Changes' : 'Create Project'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* MODAL: ASSIGN PROJECT */}
            <AnimatePresence>
                {showAssignModal && (
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-xl text-slate-800">Assign Project to {selectedStudent?.fullname}</h3>
                                <X className="cursor-pointer text-gray-400" onClick={() => { setShowAssignModal(false); setSelectedProjectId(''); }} />
                            </div>
                            <div className="mb-6 p-4 bg-orange-50 border border-orange-100 rounded-xl">
                                <p className="text-[10px] text-orange-600 font-bold uppercase tracking-wider mb-2">Required Context</p>
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                                    <BookOpen size={14} className="text-orange-500" />
                                    {courses.find(c => Number(c.id) === Number(selectedStudent?.course_id))?.title || 'Unknown Course'}
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <Tag size={14} className="text-orange-400" />
                                    Category: <span className="text-orange-700 font-bold">{selectedStudent?.course_category || 'General'}</span>
                                </div>
                            </div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Select Matching Project</label>
                            <select value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)}
                                className="w-full border border-gray-200 p-3 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50 font-medium text-slate-700" 
                            >
                                <option value="">Select a Project</option>
                                {filteredProjects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                            </select>
                            {filteredProjects.length === 0 && (
                                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-medium border border-red-100 mb-6">
                                    ⚠️ No projects match this student's course and category.
                                </div>
                            )}
                            <div className="flex gap-3">
                                <button onClick={() => { setShowAssignModal(false); setSelectedProjectId(''); }} className="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-50">Cancel</button>
                                <button onClick={handleAssignSubmit} className="flex-1 px-4 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-600/20">Assign Now</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PM_InternshipManage;