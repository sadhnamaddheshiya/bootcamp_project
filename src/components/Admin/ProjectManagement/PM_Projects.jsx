
import { FaSearch, FaUsers } from "react-icons/fa"; 
import React, { useState, useEffect, useMemo, useContext } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { GoTasklist } from "react-icons/go";
import { FiCheckSquare, FiEdit2, FiTrash2, FiCalendar, FiBookOpen, FiTag } from "react-icons/fi";
import API from "../../../api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";

// Icons
const PlusIcon = ({ className = "h-5 w-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>);
const CloseIcon = ({ className = "h-6 w-6" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);
const ProjectsIcon = ({ className = "h-6 w-6" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>);
const ClockIcon = ({ className = "h-6 w-6" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const FilterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);

const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        console.error("Failed to parse sessionStorage.userData:", e);
        return {};
    }
};

const FilterDropdown = ({ options, defaultValue, value, onChange }) => (
    <div className="relative">
        <select
            className="border border-white rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 cursor-pointer"
            value={value}
            onChange={onChange}
        >
            <option value="">{defaultValue}</option>
            {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
    </div>
);

const formatDate = (dateString) => {
    if (!dateString) return "No date set";
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    });
};

const ProjectFormModal = ({ isOpen, onClose, onCreateProject, onUpdateProject, projectData, loggedInUser, courses }) => {
    const isEditMode = Boolean(projectData);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [stage, setStage] = useState('Planning');
    const [priority, setPriority] = useState('Medium');
    const [due_date, setDueDate] = useState('');
    const [course_id, setCourseId] = useState('');
    const [course_category, setCourseCategory] = useState('');
    const [id, setId] = useState('');
    
    // For storing the split categories list
    const [availableCategories, setAvailableCategories] = useState([]);

    useEffect(() => {
        if (isEditMode && projectData) {
            setId(projectData.id || '');
            setTitle(projectData.title || '');
            setDescription(projectData.description || '');
            setStage(projectData.stage || 'Planning');
            setPriority(projectData.priority || 'Medium');
            setDueDate(projectData.due_date ? new Date(projectData.due_date).toISOString().split('T')[0] : '');
            setCourseId(projectData.course_id || '');
            setCourseCategory(projectData.course_category || '');

            // Handle splitting categories during Edit Mode
            const selected = courses.find(c => String(c.id) === String(projectData.course_id));
            if (selected && selected.category) {
                setAvailableCategories(selected.category.split(',').map(item => item.trim()));
            }
        } else {
            setId(''); setTitle(''); setDescription(''); setStage('Planning'); setPriority('Medium'); setDueDate('');
            setCourseId(''); setCourseCategory(''); setAvailableCategories([]);
        }
    }, [projectData, isOpen, isEditMode, courses]);

    // Handle course selection and split categories
    const handleCourseSelect = (selectedId) => {
        setCourseId(selectedId);
        setCourseCategory(''); // Reset category choice
        
        const selectedCourse = courses.find(c => String(c.id) === String(selectedId));
        if (selectedCourse && selectedCourse.category) {
            // Split by comma and clean up spaces
            const cats = selectedCourse.category.split(',').map(cat => cat.trim()).filter(cat => cat !== "");
            setAvailableCategories(cats);
        } else {
            setAvailableCategories([]);
        }
    };

    const handleSubmit = async () => {
        if (!title.trim()) { toast.error("Project Title is required"); return; }
        const projectPayload = {
            id, title, description, stage, priority,
            due_date: due_date ? new Date(due_date).toISOString() : null,
            project_manager_id: parseInt(loggedInUser),
            course_id: course_id ? parseInt(course_id) : null,
            course_category: course_category
        };

        try {
            let res;
            if (isEditMode) {
                res = await API.post("/project/update-project", projectPayload);
                if (res.data.status) onUpdateProject(projectPayload);
            } else {
                res = await API.post("/project/create", projectPayload);
                if (res.data.status) onCreateProject(res.data.data);
            }
            if (res.data.status) {
                toast.success(res.data.message);
                onClose();
                setTimeout(() => { window.location = '/admin/pm/projects'; }, 1000);
            }
        } catch (error) { toast.error("An error occurred."); }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <motion.div initial={{ scale: 0.95, y: -30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 30 }} className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-y-auto">
                        <div className="p-6 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">{isEditMode ? 'Edit Project' : 'Create New Project'}</h2>
                            <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon /></button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
                                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                                    <select 
                                        value={course_id} 
                                        onChange={(e) => handleCourseSelect(e.target.value)} 
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                    >
                                        <option value="">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.id} value={course.id}>{course.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Course Category</label>
                                    <select 
                                        value={course_category} 
                                        onChange={(e) => setCourseCategory(e.target.value)}
                                        disabled={availableCategories.length === 0}
                                        className={`w-full border border-gray-300 rounded-lg px-3 py-2 ${availableCategories.length === 0 ? 'bg-gray-100' : 'bg-white'}`}
                                    >
                                        <option value="">Select Category</option>
                                        {availableCategories.map((cat, index) => (
                                            <option key={index} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full border border-gray-300 rounded-lg px-3 py-2"></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
                                    <select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2">
                                        <option value="Planning">Planning</option>
                                        <option value="In_Progress">In Progress</option>
                                        <option value="Review">Review</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                                    <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2">
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                        <option value="Urgent">Urgent</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                                    <input type="date" value={due_date} onChange={(e) => setDueDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                                </div>
                                <div className="flex items-end pb-2">
                                    <p className="text-xs text-gray-500 italic">Project will be assigned to you automatically.</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 bg-gray-50 border-t flex justify-end gap-4">
                            <button onClick={onClose} className="px-5 py-2 border border-gray-300 rounded-lg bg-white">Cancel</button>
                            <button onClick={handleSubmit} className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">{isEditMode ? 'Save Changes' : 'Create Project'}</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const StatCard = ({ title, count, icon, color }) => {
    const colors = { green: 'bg-green-500 text-white', blue: 'bg-blue-500 text-white', purple: 'bg-purple-500 text-white', orange: 'bg-orange-500 text-white' };
    return (
        <motion.div whileHover={{ scale: 1.02 }} className="bg-white shadow-sm rounded-xl p-6 flex items-center justify-between border border-gray-100 ">
            <div><p className="text-gray-500 text-sm">{title}</p><p className="text-3xl font-bold text-gray-800">{count}</p></div>
            <div className={`p-3 rounded-full ${colors[color]}`}>{icon}</div>
        </motion.div>
    )
};

const ProjectCard = ({ id, title, stage, description, due_date, onEdit, teamsCount, onDelete, courseName, courseCategory }) => {
    const navigate = useNavigate();
    const stageColors = { 
        'Planning': 'bg-blue-100 text-blue-700', 
        'In_Progress': 'bg-amber-100 text-amber-700', 
        'Review': 'bg-purple-100 text-purple-700', 
        'Completed': 'bg-emerald-100 text-emerald-700' 
    };

    return (
        <motion.div 
            layout
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full group"
        >
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-lg ${stageColors[stage] || 'bg-gray-100'}`}>
                        {stage?.replace('_', ' ')}
                    </span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={onEdit} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FiEdit2 /></button>
                        <button onClick={() => onDelete(id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><FiTrash2 /></button>
                    </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-orange-600 transition-colors">{title}</h3>
                
                {/* NEW: Course Info Section */}
                <div className="mt-2 space-y-1">
                    {courseName && (
                        <div className="flex items-center text-[11px] font-semibold text-gray-600">
                            <FiBookOpen className="mr-1 text-orange-500" /> {courseName}
                        </div>
                    )}
                    {courseCategory && (
                        <div className="flex items-center text-[11px] font-medium text-gray-400">
                            <FiTag className="mr-1" /> {courseCategory}
                        </div>
                    )}
                </div>

                <p className="text-gray-500 text-sm mt-3 line-clamp-2 leading-relaxed">{description || "No description provided."}</p>
                
                <div className="mt-4 flex items-center text-xs text-gray-400 font-medium">
                    <FiCalendar className="mr-1" /> {formatDate(due_date)}
                </div>
            </div>

            <div className="px-5 py-4 bg-gray-50/50 border-t border-gray-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <FaUsers className="text-orange-500" />
                    <span className="text-sm font-bold text-gray-700">{teamsCount} {teamsCount === 1 ? 'Team' : 'Teams'}</span>
                </div>
                <button 
                    onClick={() => navigate(`/admin/pm/projects/${id}`)}
                    className="text-xs font-bold text-orange-600 hover:bg-orange-600 hover:text-white px-3 py-1.5 rounded-lg border border-orange-200 transition-all"
                >
                    VIEW BOARD
                </button>
            </div>
        </motion.div>
    );
};

const PM_Projects = () => {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]); 
    const [courses, setCourses] = useState([]);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStage, setFilterStage] = useState('');
    
    const sessData = getSessData();
   
    const { sessUserData } = useContext(AuthContext);

    const loggedInUser = sessUserData?.id || sessData?.id;
    const userName = sessUserData?.fullname || sessData?.fullname || 'Project Manager';

    const fetchData = async () => {
        try {
            const res = await API.post("/project/getProjects", {});
            const allProjects = res.data.data || [];
            
            const resTeams = await API.post("/project/getTeams");
            setTeams(resTeams.data.data || []);

            const resCourses = await API.post("/content/courses", {}); 
            setCourses(resCourses.data.data || []);
            
            const myProjects = allProjects.filter(p => p.project_manager_id === loggedInUser);
            setProjects(myProjects);
        } catch (error) {
            toast.error("Could not fetch data.");
        }
    };

    useEffect(() => {
        if (loggedInUser) fetchData();
    }, [loggedInUser]);

    const handleUpdateProjectList = (updated) => setProjects(prev => prev.map(p => p.id === updated.id ? { ...p, ...updated } : p));
    const handleCreateProjectList = (newP) => setProjects(prev => [newP, ...prev]);
    
    const handleDeleteProject = async (projectId) => {
        if (window.confirm("Delete this project?")) {
            try {
                const response = await API.post("/project/update-project", { id: projectId, status: 2 });
                if (response.data.status) {
                    setProjects(prev => prev.filter(p => p.id !== projectId));
                    toast.success("Deleted!");
                }
            } catch (error) { toast.error("Error deleting."); }
        }
    };

    const total_task = projects.reduce((acc, p) => acc + (p.tasks ? p.tasks.length : 0), 0);
    const stats = [
        { title: 'My Projects', count: projects.length, icon: <ProjectsIcon />, color: 'green' },
        { title: 'In Progress', count: projects.filter(p => p.stage === 'In_Progress').length, icon: <ClockIcon />, color: 'blue' },
        { title: 'Completed', count: projects.filter(p => p.stage === 'Completed').length, icon: <FiCheckSquare className="text-2xl" />, color: 'purple' },
        { title: 'Total Tasks', count: total_task, icon: <GoTasklist className="text-2xl" />, color: 'orange' },
    ];

    const displayProjects = projects.filter(project => {
        const matchSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStage = filterStage === '' || project.stage === filterStage;
        return matchSearch && matchesStage;
    });

    return (
        <div className="bg-slate-50 min-h-screen p-4 sm:p-8">
            <ProjectFormModal 
                isOpen={isProjectModalOpen} 
                onClose={() => setIsProjectModalOpen(false)} 
                projectData={editingProject}
                onCreateProject={handleCreateProjectList}
                onUpdateProject={handleUpdateProjectList}
                loggedInUser={loggedInUser}
                courses={courses}
            />
            
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Project Management</h1>
                    <p className="text-gray-600">Viewing projects for <strong>{userName}</strong></p>
                </div>
                <button onClick={() => { setEditingProject(null); setIsProjectModalOpen(true); }} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-5 rounded-lg flex items-center gap-2 mt-4 md:mt-0">
                    <PlusIcon />New Project
                </button>
            </header>
                
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 p-2">
                {stats.map(stat => <StatCard key={stat.title} {...stat} />)}
            </section>
            
            <main className="bg-white p-4 rounded-xl shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full">
                    <input type="text" placeholder="Search my projects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full border py-2 pl-10 rounded-lg focus:ring-2 focus:ring-orange-400" />
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                </div>
                <div className="flex items-center gap-2 border px-3 py-1 rounded-lg w-full md:w-auto">
                    <FilterIcon />
                    <FilterDropdown defaultValue="All Stages" options={['Planning', 'In_Progress', 'Review', 'Completed']} value={filterStage} onChange={(e) => setFilterStage(e.target.value)} />
                </div>
            </main>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {displayProjects.map((project) => {
                        const projectTeamsCount = teams.filter(t => t.project_id === project.id).length;
                        
                        // NEW: Find course name based on course_id
                        const course = courses.find(c => String(c.id) === String(project.course_id));

                        return (
                            <ProjectCard 
                                key={project.id} 
                                {...project} 
                                teamsCount={projectTeamsCount} 
                                courseName={course?.title}
                                courseCategory={project.course_category}
                                onEdit={() => { setEditingProject(project); setIsProjectModalOpen(true); }} 
                                onDelete={handleDeleteProject}
                            />
                        );
                    })}
                </AnimatePresence>
            </motion.div>
            
            {displayProjects.length === 0 && (
                <div className="text-center py-20 text-gray-500">No projects found matching your criteria.</div>
            )}
        </div>
    ); 
};

export default PM_Projects;