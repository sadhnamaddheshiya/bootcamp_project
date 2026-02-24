import React, { useState, useEffect, useCallback, useContext } from "react";
import { FiClock } from "react-icons/fi";
import { BsCalendar, BsPeople } from "react-icons/bs";
import { HiOutlineDocumentText } from "react-icons/hi";
import { 
    ArrowRight, CircleAlert, ClipboardClock, TrendingUp, 
    Users, Loader2 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";
import { toast } from "react-toastify";

// Helper function to safely parse session data
const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        return {};
    }
};

const Badge = ({ children, variant = "orange" }) => {
    const base = "text-xs px-2 py-1 rounded-lg font-medium";
    const cls =
        variant === "green"
            ? `${base} bg-green-100 text-green-700`
            : variant === "blue"
            ? `${base} bg-blue-100 text-blue-700`
            : `${base} bg-orange-100 text-orange-700`;
    return <span className={cls}>{children}</span>;
};

const PMDashboard = () => {
    const navigate = useNavigate();
    const { sessUserData } = useContext(AuthContext);
    const sessData = getSessData();
    const userId = Number(sessUserData?.id || sessData?.id);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState([]);
    const [recentProjects, setRecentProjects] = useState([]);
    const [pendingSubmissions, setPendingSubmissions] = useState([]);
    const [activities, setActivities] = useState([]);

    const fetchDashboardData = useCallback(async () => {
        if (!userId) {
            console.error("No User ID found for Dashboard");
            return;
        }

        setLoading(true);
        try {
            const [projectsRes, teamsRes, tasksRes] = await Promise.allSettled([
                API.post("/project/getProjects", {status: 1}), 
                API.post("/project/getTeams", { created_by: userId }),
                API.post("/project/getTasks", {})
            ]);

            const allProjects = projectsRes.status === 'fulfilled' ? (projectsRes.value.data.data || []) : [];
            const myProjects = allProjects.filter(p => Number(p.project_manager_id) === userId || Number(p.created_by) === userId);
            const myProjectIds = new Set(myProjects.map(p => p.id));
            console.log(myProjects,"myprojects")
            const teams = teamsRes.status === 'fulfilled' ? (teamsRes.value.data.data || []) : [];

            const allTasksRaw = tasksRes.status === 'fulfilled' ? (tasksRes.value.data.data || []) : [];
            const myTasks = allTasksRaw.filter(t => myProjectIds.has(Number(t.project_id)));

            const pendingTasks = myTasks.filter(t => t.stage === 'Submitted');
            const activeProjects = myProjects.filter(p => p.status === 1 || p.status === "1");
            const uniqueStudents = new Set(myTasks.map(t => t.student_id)).size;

            setStats([
                { 
                    title: "My Active Projects", 
                    value: activeProjects.length, 
                    note: "Currently Active", 
                    color: "from-orange-50 to-transparent", 
                    iconBg: "bg-orange-100", 
                    icon: <TrendingUp size={26} className="text-orange-500" />,
                    iconNote: <TrendingUp size={18} className="text-green-600" />,
                  
                },
                { 
                    title: "Total Teams", 
                    value: teams.length, 
                    note: null, 
                    color: "from-blue-50 to-transparent", 
                    iconBg: "bg-blue-100", 
                    icon: <Users size={26} className="text-blue-500" />,
                   
                },
                { 
                    title: "Pending Reviews", 
                    value: pendingTasks.length, 
                    note: "Action required", 
                    noteColor: "text-red-500",
                    color: "from-violet-50 to-transparent", 
                    iconBg: "bg-violet-100", 
                    icon: <ClipboardClock size={26} className="text-violet-500" />,
                    iconNote: <CircleAlert size={18} className="text-red-500" />,
                 
                },
                { 
                    title: "My Students", 
                    value: uniqueStudents || 0, 
                    note: "Active Learners", 
                    color: "from-green-50 to-transparent", 
                    iconBg: "bg-green-100", 
                    icon: <TrendingUp size={26} className="text-green-500" />,
                  
                },
            ]);

            setRecentProjects(activeProjects.slice(0, 4));

            setPendingSubmissions(pendingTasks.slice(0, 5).map(task => ({
                name: task.users?.fullname || "Unknown Student",
                email: task.users?.email || "N/A",
                desc: task.title,
                date: task.submission_date ? new Date(task.submission_date).toLocaleDateString() : 'Recent',
                id: task.id
            })));

            setActivities(myTasks.slice(0, 6).map(task => ({
                text: `${task.users?.fullname || 'Student'} updated ${task.title}`,
                time: task.timestamp ? new Date(task.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Just now'
            })));

        } catch (error) {
            toast.error("Error loading dashboard data");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        if (userId) {
            fetchDashboardData();
        }
    }, [userId, fetchDashboardData]);

    if (loading) {
        return (
            <div className="flex flex-col h-[60vh] items-center justify-center gap-4">
                <Loader2 className="animate-spin text-orange-500" size={40} />
                <p className="text-gray-500 animate-pulse">Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 p-4">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-4xl font-semibold ">
                        Welcome Back! <span>👋</span>
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Monitoring activity for your assigned projects and students.
                    </p>
                </div>
            </div>
              
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                {stats.map((s, idx) => (
                    <div key={idx} className="relative bg-white rounded-xl p-5 shadow-lg border border-gray-100 overflow-hidden">
                        <div className={`absolute -right-6 -top-6 w-36 h-36 rounded-full opacity-30 bg-gradient-to-br ${s.color}`}></div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">{s.title}</p>
                                <h3 className="text-3xl font-bold mt-2">{s.value}</h3>
                                {s.note && (
                                    <p className={`text-sm mt-2 flex items-center gap-2 ${s.noteColor || "text-green-600"}`}>
                                        {s.iconNote} {s.note}
                                    </p>
                                )}
                            </div>
                            <div className={`p-3 rounded-xl ${s.iconBg} shadow-sm z-10`}>{s.icon}</div>
                        </div>
                    </div>
                ))}
            </div>

           
           
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
                <div className="lg:col-span-8 space-y-6">
                    {/* Active Projects Section */}
                    <div className="bg-white rounded-xl shadow-md border border-gray-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                            <h2 className="font-bold text-2xl">My Active Projects</h2>
                            <button onClick={() => navigate("/admin/pm/projects")} className="text-orange-500 flex items-center gap-2 hover:underline cursor-pointer">
                                View All <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            {recentProjects.length > 0 ? recentProjects.map((p, i)  => ( 
                                <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-orange-400 transition-colors cursor-pointer" onClick={() => navigate(`/admin/pm/projects/${p.id}`)}>
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="font-medium text-base capitalize">{p.title}</h3>
                                            <p className="text-sm text-gray-600 mt-1 line-clamp-1">{p.description}</p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
                                                <span className="flex items-center gap-1"><BsCalendar size={14}/> {new Date(p.created_at).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-1"><BsPeople size={14}/> Managed by You</span>
                                            </div>
                                        </div>
                                        <Badge variant="green">Active</Badge>
                                    </div>
                                </div>
                            )) : <p className="text-gray-400 text-center py-4">You don't have any active projects yet.</p>}
                        </div>
                    </div>

                    {/* Pending Submissions Section */}
                    <div className="bg-white rounded-xl shadow-md border border-gray-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                            <div className="flex items-center gap-3"><FiClock className="text-orange-500" /><h2 className="font-semibold text-lg">Pending My Review</h2></div>
                            <button onClick={() => navigate("/admin/pm/submission")} className="text-orange-500 flex items-center gap-2 hover:underline cursor-pointer">View All <ArrowRight size={18}/></button>
                        </div>
                        <div className="p-6 space-y-4">
                            {pendingSubmissions.length > 0 ? pendingSubmissions.map((s, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => navigate("/admin/pm/submission")}
                                    className="rounded-lg border border-gray-100 p-4 bg-gray-50 flex justify-between items-start cursor-pointer hover:bg-gray-100 transition-colors"
                                >
                                    <div>
                                        <h4 className="font-semibold">{s.name}</h4>
                                        <p className="text-xs text-gray-500">{s.email}</p>
                                        <p className="text-sm text-gray-700 mt-2 italic">"{s.desc}"</p>
                                        <p className="text-xs text-gray-400 mt-3">Submitted {s.date}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className="text-[10px] tracking-wider bg-orange-100 text-orange-700 px-2 py-1 rounded font-semibold uppercase">Review Needed</span>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-8">
                                    <p className="text-gray-400 font-medium text-lg">Clean slate! No pending reviews. 🎉</p>
                                    <p className="text-gray-400 text-sm mt-1">Check back later for new submissions.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar Activity */}
                <aside className="lg:col-span-4">
                    <div className="bg-white rounded-xl shadow-md border border-gray-200 sticky top-4">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="font-bold text-xl text-gray-800">My Students' Activity</h3>
                        </div>
                        <div className="p-4 space-y-4">
                            {activities.length > 0 ? activities.map((a, idx) => (
                                <div key={idx} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-default">
                                    <div className="min-w-[36px] h-9 rounded-full flex items-center justify-center bg-blue-50 text-blue-600 shadow-sm"><HiOutlineDocumentText size={18} /></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium leading-tight text-gray-700">{a.text}</p>
                                        <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1 font-medium italic"><FiClock size={10}/> {a.time}</p>
                                    </div>
                                </div>
                            )) : <p className="text-gray-400 text-sm p-2 text-center italic">No activity for your projects yet.</p>}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default PMDashboard;