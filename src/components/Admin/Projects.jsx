import { FaSearch, FaUsers, FaUserTie } from "react-icons/fa"; 
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { GoTasklist } from "react-icons/go";
import { FiCheckSquare, FiCalendar } from "react-icons/fi";
import API from "../../api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// Icons
const ProjectsIcon = ({ className = "h-6 w-6" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>);
const ClockIcon = ({ className = "h-6 w-6" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const FilterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);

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

const StatCard = ({ title, count, icon, color }) => {
    const colors = { green: 'bg-green-500 text-white', blue: 'bg-blue-500 text-white', purple: 'bg-purple-500 text-white', orange: 'bg-orange-500 text-white' };
    return (
        <motion.div whileHover={{ scale: 1.02 }} className="bg-white shadow-sm rounded-xl p-6 flex items-center justify-between border border-gray-100 ">
            <div><p className="text-gray-500 text-sm">{title}</p><p className="text-3xl font-bold text-gray-800">{count}</p></div>
            <div className={`p-3 rounded-full ${colors[color]}`}>{icon}</div>
        </motion.div>
    )
};

// Updated ProjectCard: Removed Edit/Delete, Added PM Name
const ProjectCard = ({ id, title, stage, description, due_date, teamsCount, pmName }) => {
    const navigate = useNavigate();
    const userData = JSON.parse(sessionStorage.getItem("userData") || "{}");
    const roleId = userData.role_id;

    const stageColors = { 
        'Planning': 'bg-blue-100 text-blue-700', 
        'In_Progress': 'bg-amber-100 text-amber-700', 
        'Review': 'bg-purple-100 text-purple-700', 
        'Completed': 'bg-emerald-100 text-emerald-700' 
    };


 const handleViewBoard = () => {
    if (roleId === 1) {
        // Admin: /admin/projects/123
        navigate(`/admin/projects/${id}`);
    } else if (roleId === 8) {
        // PM: /admin/pm/projects/123
        navigate(`/admin/pm/projects/${id}`);
    } else {
        toast.error("Unauthorized access");
    }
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
                </div>
                <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-orange-600 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2 leading-relaxed">{description || "No description provided."}</p>
                
                {/* Managed By: Project Manager Name */}
                <div className="mt-4 flex items-center text-xs text-orange-600 font-semibold">
                    <FaUserTie className="mr-1.5" /> 
                    <span className="text-gray-400 font-medium mr-1">Managed by:</span> 
                    {pmName || "Unassigned"}
                </div>

                <div className="mt-2 flex items-center text-xs text-gray-400 font-medium">
                    <FiCalendar className="mr-1" /> {formatDate(due_date)}
                </div>
            </div>

            <div className="px-5 py-4 bg-gray-50/50 border-t border-gray-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <FaUsers className="text-orange-500" />
                    <span className="text-sm font-bold text-gray-700">{teamsCount} {teamsCount === 1 ? 'Team' : 'Teams'}</span>
                </div>
                <button 
                onClick={handleViewBoard}
                    className="text-xs font-bold text-orange-600 hover:bg-orange-600 hover:text-white px-4 py-2 rounded-lg border border-orange-200 transition-all"
                >
                    VIEW BOARD
                </button>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]); 
    const [pmList, setPmList] = useState([]); // Added to store PM names
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStage, setFilterStage] = useState('');

    const fetchData = async () => {
        try {
            // Fetch Projects
            const res = await API.post("/project/getProjects", {});
            const allProjects = res.data.data || [];
            
            // Fetch Teams
            const resTeams = await API.post("/project/getTeams");
            setTeams(resTeams.data.data || []);

            // Fetch Project Managers to map IDs to Names
            const pmData = await API.post("/auth/users", {role_id: 8});
            setPmList(pmData.data.data || []);
            
            setProjects(allProjects);
        } catch (error) {
            toast.error("Could not fetch data.");
        }
    };

    useEffect(() => {
         fetchData();
    }, []);

    // Helper to get PM Name from ID
    const getPMName = (id) => {
        const pm = pmList.find(p => p.id === parseInt(id));
        return pm ? pm.fullname : "Unknown Manager";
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
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Project Management</h1>
                    <p className="text-gray-600">Overview of all active and past projects</p>
                </div>
                {/* Note: New Project Button Removed for View-Only Admin Mode */}
            </header>
                
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 p-2">
                {stats.map(stat => <StatCard key={stat.title} {...stat} />)}
            </section>
            
            <main className="bg-white p-4 rounded-xl shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full">
                    <input type="text" placeholder="Search projects by title..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full border py-2 pl-10 rounded-lg focus:ring-2 focus:ring-orange-400" />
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

                        return (
                            <ProjectCard 
                                key={project.id} 
                                {...project} 
                                teamsCount={projectTeamsCount} 
                                pmName={getPMName(project.project_manager_id)} // Passing PM Name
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

export default Projects;
