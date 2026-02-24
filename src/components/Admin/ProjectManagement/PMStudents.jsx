import React, { useState, useEffect, useCallback, useContext } from "react";
import { Search, Users, Crown, TrendingUp, Mail, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";

// Helper function to get session data
const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        console.error("Failed to parse sessionStorage.userData:", e);
        return {};
    }
};

const initialStats = [
    { title: "My Students", value: 0, icon: Users, bg: "bg-orange-50", iconBg: "bg-orange-500" },
    { title: "Group Leaders", value: 0, icon: Crown, bg: "bg-yellow-50", iconBg: "bg-yellow-500" },
    { title: "Approved Tasks", value: 0, icon: TrendingUp, bg: "bg-green-50", iconBg: "bg-green-500" },
];

const PMStudents = () => {
    // 1. Get logged-in PM ID
    const { sessUserData } = useContext(AuthContext);
    const sessData = getSessData();
    const PM_USER_ID = Number(sessUserData?.id || sessData?.id);

    const [search, setSearch] = useState("");
    const [stats, setStats] = useState(initialStats);
    const [studentsData, setStudentsData] = useState([]);
    const [loading, setLoading] = useState(true);

    const aggregateStudentData = useCallback(async (users, teams, tasks, projects) => {
        // 2. Filter only projects assigned to THIS Project Manager
        const myProjects = projects.filter(p => Number(p.project_manager_id) === PM_USER_ID);
        const myProjectIds = new Set(myProjects.map(p => p.id));
        const projectMap = new Map(myProjects.map(p => [p.id, p.title]));
        
        // 3. Initialize Student Map
        const studentMap = new Map(users.map(user => [user.id, {
            id: user.id,
            name: user.fullname,
            email: user.email,
            leader: false,
            projects: 0,
            approved: 0,
            submissions: 0,
            avg: 0,
            totalScore: 0,
            leadingProjects: [],
            teamIds: new Set(),
            relevantTasksCount: 0 // Only count tasks belonging to this PM's projects
        }]));

        // 4. Process Teams (Filter teams belonging to my projects)
        const leaderIds = new Set();
        const myTeams = teams.filter(team => myProjectIds.has(team.project_id));

        myTeams.forEach(team => {
            const leaderId = Number(team.leader_id || team.leaderId);
            if (leaderId && studentMap.has(leaderId)) {
                studentMap.get(leaderId).leader = true;
                leaderIds.add(leaderId);
            }

            let memberIdsArray = [];
            if (Array.isArray(team.member_ids)) {
                memberIdsArray = team.member_ids;
            } else if (typeof team.member_ids === 'string') {
                memberIdsArray = team.member_ids.split(',').map(id => id.trim());
            }

            memberIdsArray.forEach(memberId => {
                const mId = Number(memberId);
                if (studentMap.has(mId)) {
                    studentMap.get(mId).teamIds.add(team.id);
                }
            });
        });
        
        // 5. Process Tasks (Filter tasks belonging to my projects)
        let totalApprovedTasksCount = 0;
        const studentTaskStats = new Map(); 

        tasks.forEach(task => {
            const studentId = Number(task.student_id);
            const projectId = Number(task.project_id);

            // Sirf wahi tasks count karein jo is PM ke projects ke hain
            if (myProjectIds.has(projectId) && studentMap.has(studentId)) {
                if (!studentTaskStats.has(studentId)) {
                    studentTaskStats.set(studentId, { 
                        projectIds: new Set(), 
                        submissions: 0, 
                        approved: 0, 
                        totalScore: 0,
                        tasksScored: 0,
                        leadingProjectIds: new Set(),
                    });
                }
                const counts = studentTaskStats.get(studentId);

                counts.projectIds.add(projectId);
                counts.submissions += 1;

                if (task.stage === 'Approved' || task.stage === 'Completed') {
                    counts.approved += 1;
                    totalApprovedTasksCount += 1;
                    
                    const score = parseInt(task.score, 10);
                    if (!isNaN(score)) {
                        counts.totalScore += score;
                        counts.tasksScored += 1;
                    }
                }
                
                if (leaderIds.has(studentId)) {
                    counts.leadingProjectIds.add(projectId);
                }
            }
        });

        // 6. Final Aggregation (Filter out students who are not in my projects)
        const finalStudents = Array.from(studentMap.values())
            .filter(student => studentTaskStats.has(student.id)) 
            .map(student => {
                const counts = studentTaskStats.get(student.id);
                return {
                    ...student,
                    projects: counts.projectIds.size,
                    submissions: counts.submissions,
                    approved: counts.approved,
                    teams: student.teamIds.size,
                    avg: counts.tasksScored > 0 ? Math.round(counts.totalScore / counts.tasksScored) : 0,
                    leadingProjects: Array.from(counts.leadingProjectIds).map(pid => projectMap.get(pid)).filter(Boolean),
                };
            });

        // 7. Update Stats based on filtered data
        setStats([
            { ...initialStats[0], value: finalStudents.length }, 
            { ...initialStats[1], value: Array.from(leaderIds).filter(id => studentTaskStats.has(id)).length },
            { ...initialStats[2], value: totalApprovedTasksCount },
        ]);

        setStudentsData(finalStudents);
        
    }, [PM_USER_ID]);

    const fetchData = useCallback(async () => {
        if (!PM_USER_ID) return;
        setLoading(true);
        try {
            const [usersRes, teamsRes, tasksRes, projectsRes] = await Promise.all([
                API.post("/auth/users", {}), 
                API.post("/project/getTeams", { status: 1 }),
                API.post("/project/getTasks", {}),
                API.post("/project/getProjects", {}), 
            ]);

            const users = usersRes.data.status ? usersRes.data.data : [];
            const teams = teamsRes.data.status ? teamsRes.data.data : [];
            const tasks = tasksRes.data.status ? tasksRes.data.data : [];
            const projects = projectsRes.data.status ? projectsRes.data.data : [];

            await aggregateStudentData(users, teams, tasks, projects);

        } catch (error) {
            console.error("API Fetch Error:", error);
            toast.error("Failed to load student dashboard.");
        } finally {
            setLoading(false);
        }
    }, [aggregateStudentData, PM_USER_ID]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const filteredStudents = studentsData.filter((s) =>
        (s.name + s.email).toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="bg-[#fafafa] min-h-screen p-4 sm:p-6 lg:p-8">
            <h1 className="text-4xl font-semibold text-gray-900">My Students</h1>
            <p className="text-gray-600 mt-1 text-sm">Tracking progress of students in your assigned projects</p>

            <div className="mt-6 relative">
                <Search className="absolute left-4 top-4 w-5 text-gray-500 " />
                <input
                    type="text"
                    placeholder="Search your students by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 py-4 border rounded-xl outline-none bg-white shadow-sm focus:ring-2 focus:ring-orange-200 transition-all"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                {stats.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <div key={index} className={`p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 ${item.bg}`}>
                            <div className="flex items-center gap-3">
                                <div className={`rounded-xl p-3 shadow-sm flex items-center justify-center ${item.iconBg}`}>
                                    <Icon size={24} className="text-white" />
                                </div>
                                <p className="font-medium text-gray-700">{item.title}</p>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900">{item.value}</h2>
                        </div>
                    );
                })}
            </div>

            <div className="mt-10">
                {loading ? (
                    <div className="flex flex-col justify-center items-center py-20">
                        <Loader2 className="animate-spin text-orange-500 mb-4" size={40} />
                        <p className="text-gray-500 font-medium">Analyzing student performance...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredStudents.length === 0 && (
                            <div className="col-span-full bg-white p-12 rounded-3xl border border-dashed border-gray-300 text-center">
                                <p className="text-gray-500 text-lg">No students found for your projects.</p>
                            </div>
                        )}

                        {filteredStudents.map((s) => (
                            <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-xl font-bold text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        {s.name ? s.name[0].toUpperCase() : 'U'}
                                    </div>
                                    <div className="overflow-hidden">
                                        <div className="flex items-center gap-2">
                                            <h2 className="font-bold text-gray-800 text-lg truncate">{s.name}</h2>
                                            {s.leader && <Crown className="w-4 h-4 text-yellow-500 flex-shrink-0" />}
                                        </div>
                                        <p className="flex items-center gap-1 text-gray-500 text-sm truncate">
                                            <Mail className="w-3.5" /> {s.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-b border-gray-100 w-full my-4"></div>

                                {s.leader && (
                                    <div className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold mb-4 inline-flex items-center gap-1">
                                        <Crown className="w-3 h-3" /> Team Leader
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-3 mt-2">
                                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                                        <h4 className="text-xl font-bold text-gray-800">{s.projects}</h4>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Projects</p>
                                    </div>
                                    <div className="bg-green-50 rounded-xl p-3 text-center">
                                        <h4 className="text-xl font-bold text-green-700">{s.approved}</h4>
                                        <p className="text-[10px] uppercase tracking-wider text-green-600 font-bold">Approved</p>
                                    </div>
                                </div>

                                <div className="mt-5 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Avg. Task Score</span>
                                        <span className="font-bold text-gray-800">{s.avg}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                        <div 
                                            className="bg-orange-500 h-full rounded-full" 
                                            style={{ width: `${s.avg}%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs pt-1">
                                        <span className="text-gray-500">{s.submissions} Submissions</span>
                                        <span className="text-gray-500">{s.teams} Teams</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PMStudents;