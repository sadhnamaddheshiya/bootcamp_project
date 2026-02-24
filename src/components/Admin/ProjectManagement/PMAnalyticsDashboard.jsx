import React, { useState, useEffect, useCallback } from "react";
import { 
    PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, 
    CartesianGrid, LineChart, Line, ResponsiveContainer 
} from "recharts";
import { TrendingUp, BarChart3, Users, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import API from "../../../api"; 

// Session helper
const getSessData = () => {
    try {
        return JSON.parse(sessionStorage.userData || '{}');
    } catch (e) {
        console.error("Failed to parse sessionStorage.userData:", e);
        return {};
    }
};

const PMAnalyticsDashboard = () => {
    const sessData = getSessData();
    const PM_USER_ID = Number(sessData?.id); // Logged-in PM ID

    const [loading, setLoading] = useState(true);
    const [analyticsData, setAnalyticsData] = useState({
        pieData: [],
        submissionStatus: [],
        weeklyTrend: [],
        categoryData: [],
        topStudents: []
    });

    const fetchAnalytics = useCallback(async () => {
        if (!PM_USER_ID) return;
        setLoading(true);
        try {
            const [tasksRes, projectsRes] = await Promise.all([
                API.post("/project/getTasks", {}),
                API.post("/project/getProjects", {})
            ]);

            if (tasksRes.data.status && projectsRes.data.status) {
                const allTasks = tasksRes.data.data;
                const allProjects = projectsRes.data.data;

                const myProjectIds = new Set(
                    allProjects
                        .filter(p => Number(p.project_manager_id) === PM_USER_ID)
                        .map(p => p.id)
                );

                const tasks = allTasks.filter(t => myProjectIds.has(Number(t.project_id)));

                const total = tasks.length;
                const completedCount = tasks.filter(t => t.stage === 'Approved').length;
                const activeCount = tasks.filter(t => ['Pending', 'Submitted', 'Needs Work', 'In Progress'].includes(t.stage)).length;
                const draftCount = Math.max(0, total - (completedCount + activeCount));

                const pieData = [
                    { name: "Active", value: Math.round((activeCount / total) * 100) || 0, color: "#FF7A00" },
                    { name: "Draft", value: Math.round((draftCount / total) * 100) || 0, color: "#FFD54F" },
                    { name: "Completed", value: Math.round((completedCount / total) * 100) || 0, color: "#da1e1bff" },
                ];

                const submissionStatus = [
                    { name: "Approved", value: tasks.filter(t => t.stage === 'Completed' || t.stage === 'Approved').length },
                    { name: "Pending", value: tasks.filter(t => t.stage === 'Submitted' || t.stage === 'Pending').length },
                    { name: "Needs revision", value: tasks.filter(t => t.stage === 'Needs Work').length },
                ];

                const last7Days = [...Array(7)].map((_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() - (6 - i));
                    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
                });

                const weeklyTrend = last7Days.map(dateStr => {
                    const count = tasks.filter(t => {
                        const taskDate = new Date(t.timestamp).toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
                        return taskDate === dateStr && t.submission_date !== null;
                    }).length;
                    return { date: dateStr, submissions: count };
                });

                const projectCounts = {};
                tasks.forEach(t => {
                    const title = t.projects?.title || "Other";
                    projectCounts[title] = (projectCounts[title] || 0) + 1;
                });
                const categoryData = Object.keys(projectCounts).map(name => ({
                    name,
                    value: projectCounts[name]
                })).slice(0, 5);

                const studentMap = {};
                tasks.forEach(t => {
                    if (t.users && t.score) {
                        const uid = t.users.id;
                        if (!studentMap[uid]) {
                            studentMap[uid] = { 
                                name: t.users.fullname, 
                                email: t.users.email, 
                                totalScore: 0, 
                                count: 0 
                            };
                        }
                        studentMap[uid].totalScore += parseFloat(t.score);
                        studentMap[uid].count += 1;
                    }
                });

                const topStudents = Object.values(studentMap)
                    .map(s => ({
                        name: s.name,
                        email: s.email,
                        score: Math.round(s.totalScore / s.count),
                        submissions: s.count
                    }))
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 5)
                    .map((s, i) => ({ ...s, rank: i + 1 }));

                setAnalyticsData({ pieData, submissionStatus, weeklyTrend, categoryData, topStudents });
            }
        } catch (error) {
            console.error("Analytics Fetch Error:", error);
            toast.error("Failed to load analytics data.");
        } finally {
            setLoading(false);
        }
    }, [PM_USER_ID]);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen">
                <Loader2 className="animate-spin text-orange-500 mb-2" size={40} />
                <p className="text-gray-500 animate-pulse">Gathering insights...</p>
            </div>
        );
    }

    return (
        <div className="bg-[#fafafa] min-h-screen px-4 sm:px-6 pb-10">
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 text-sm sm:text-base mt-1">
                Track performance metrics and insights based on real-time task data
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">

                {/* PIE CHART SECTION */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">
                    <p className="font-semibold text-gray-800 flex items-center gap-2 text-base">
                        <TrendingUp className="w-5 text-orange-500" /> Project Status Distribution
                    </p>

                    {/* Container for Chart and Legend */}
                    <div className="mt-4">
                        <div className="w-full h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={analyticsData.pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        dataKey="value"
                                        paddingAngle={5}
                                        isAnimationActive={true}
                                        stroke="none"
                                    >
                                        {analyticsData.pieData.map((item, i) => (
                                            <Cell key={i} fill={item.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Updated Legend Layout: Horizontal Flex to prevent overlapping */}
                        <div className="flex justify-center gap-6 mt-2 flex-wrap">
                            {analyticsData.pieData.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                                    <p className="font-medium text-sm" style={{ color: item.color }}>
                                        {item.name} {item.value}%
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* BAR CHART */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border shadow-sm">
                    <p className="font-semibold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
                        <BarChart3 className="w-5 text-orange-500" /> Submission Status
                    </p>
                    <div className="mt-4 w-full h-60 sm:h-72">
                        <ResponsiveContainer>
                            <BarChart data={analyticsData.submissionStatus}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#FF7A00" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* WEEKLY TREND */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border shadow-sm">
                    <p className="font-semibold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
                        <TrendingUp className="w-5 text-orange-500" /> Weekly Submission Trend
                    </p>
                    <div className="mt-4 w-full h-60 sm:h-72">
                        <ResponsiveContainer>
                            <LineChart data={analyticsData.weeklyTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="submissions" stroke="#FF7A00" strokeWidth={3} dot={{ r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* CATEGORY CHART */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border shadow-sm">
                    <p className="font-semibold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
                        <BarChart3 className="w-5 text-orange-500" /> Projects by Volume
                    </p>
                    <div className="mt-4 w-full h-60 sm:h-72">
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={analyticsData.categoryData} margin={{ left: 30 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 12}} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#20B2AA" radius={[0, 6, 6, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* TOP PERFORMERS LIST */}
            <div className="bg-white rounded-2xl shadow-sm mt-8 sm:mt-10 overflow-hidden">
                <div className="bg-[#FFF7EC] px-4 sm:px-6 py-4 border-b border-gray-200">
                    <p className="font-semibold text-gray-800 flex items-center gap-2 text-base sm:text-lg">
                        <Users className="w-5 text-orange-500" /> Top Performing Students
                    </p>
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                    {analyticsData.topStudents.map((student) => (
                        <div
                            key={student.rank}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#F1E7D8] rounded-xl px-5 py-4 hover:shadow-sm hover:border-orange-300 transition"
                        >
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-semibold text-sm sm:text-md">
                                    #{student.rank}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800 text-sm sm:text-md">{student.name}</p>
                                    <p className="text-gray-500 text-xs">{student.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="text-orange-600 text-xl sm:text-2xl font-semibold leading-none">
                                        {student.score}
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">
                                        {student.submissions} tasks scored
                                    </p>
                                </div>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-medium">
                                    Top Performer
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PMAnalyticsDashboard;
