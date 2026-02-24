
import React, { useState, useEffect } from "react";
import { FiUsers, FiTrendingUp } from "react-icons/fi";
import { LuCalendarDays } from "react-icons/lu";
import { FaClipboardList, FaRegBell } from "react-icons/fa6";
import { Clock, MessageSquareQuote, UserPlus, PhoneCall, CheckCircle, XCircle, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../../api"; 
import { toast } from "react-toastify";

import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const CoordinatorDashboard = () => {
  const [loading, setLoading] = useState(true);

  // State for Dashboard Data
  const [statsData, setStatsData] = useState({
    totalLeads: 0,
    enrolled: 0,
    Followups: 0,
  });

  const [pieChartData, setPieChartData] = useState([]);
  const [dailyActivityData, setDailyActivityData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]); // Will fetch from activity_logs
  const [latestEod, setLatestEod] = useState(null);
  const [reminders, setReminders] = useState([]);

  const navigate = useNavigate();
  const sessData = JSON.parse(sessionStorage.getItem("userData") || "{}");

  // --- Helper for Activity Icons (Based on your table types) ---
  const getActivityIcon = (type) => {
    switch (type) {
      case 'LEAD_GEN': return <UserPlus className="text-blue-500 text-lg" />;
      case 'LEAD_FOLLOWUP': return <PhoneCall className="text-orange-500 text-lg" />;
      case 'LEAD_CONVERT': return <FiTrendingUp className="text-green-500 text-lg" />;
      case 'LEAD_CANCEL': return <XCircle className="text-red-500 text-lg" />;
      case 'REGISTRATION': return <CheckCircle className="text-emerald-500 text-lg" />;
      default: return <Settings className="text-gray-500 text-lg" />;
    }
  };

  const normalizeDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).setHours(0, 0, 0, 0);
  };

  const formatDateChart = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const aggregateDailyActivity = (leads, followups, visits) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysData = {};
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateKey = date.getTime();
      daysData[dateKey] = {
        date: formatDateChart(date),
        leads: 0,
        followups: 0,
        visits: 0,
        rawDate: date,
      };
    }

    const isInLast7Days = (dateKey) => daysData.hasOwnProperty(dateKey);

    leads.forEach(l => {
      const leadDateKey = normalizeDate(l.created_at);
      if (isInLast7Days(leadDateKey)) daysData[leadDateKey].leads += 1;
    });

    followups.forEach(f => {
      const followupDateKey = normalizeDate(f.followup_date);
      if (isInLast7Days(followupDateKey)) daysData[followupDateKey].followups += 1;
    });

    visits.forEach(v => {
      const visitDateKey = normalizeDate(v.visit_date);
      if (isInLast7Days(visitDateKey)) daysData[visitDateKey].visits += 1;
    });

    return Object.values(daysData)
      .sort((a, b) => a.rawDate - b.rawDate)
      .map(({ rawDate, ...rest }) => rest);
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const userId = sessData.id;

      // Parallel API calls including the new Activity Logs API
      const [leadsRes, eodRes, followupsRes, visitsRes, logsRes] = await Promise.all([
        API.post("/auth/getLeads", { user_id: userId }),
        API.post("/auth/getEodReport", { user_id: userId }),
        API.post("/auth/getFollowups", { user_id: userId }),
        API.post("/auth/getVisits", { user_id: userId }),
        API.post("/auth/get-coordinator-activities", { coordinator_id: userId }) // New Log API
      ]);

      const leads = leadsRes.data.status ? leadsRes.data.data : [];
      const eodReports = eodRes.data.status ? eodRes.data.data : [];
      const allFollowups = followupsRes.data.status ? followupsRes.data.data : [];
      const allVisits = visitsRes.data.status ? visitsRes.data.data : [];
      
      const activeleads = leads.filter(lead => lead.status === 1); 

      // Stats
      const enrolledCount = activeleads.filter(lead => lead.users && lead.users.step === 6).length;
      const followupLeads = activeleads.filter((l) => l.lead_type === "Follow-up");
      const interestedLeads = activeleads.filter((l) => l.lead_type === "Interested");
    
      setStatsData({
        totalLeads: activeleads.length,
        enrolled: enrolledCount,
        Followups: followupLeads.length,
      });

      // Pie Chart
      setPieChartData([
        { name: "Interested", value: interestedLeads.length, color: "#3B82F6" }, 
        { name: "Follow-up", value: followupLeads.length, color: "#F59E0B" }, 
        { name: "Enrolled", value: enrolledCount, color: "#10B981" }, 
      ].filter(d => d.value > 0));
      
      // Daily Activity Chart
      setDailyActivityData(aggregateDailyActivity(leads, allFollowups, allVisits));

      // EOD Process
      const latestReport = eodReports.length > 0 ? eodReports[0] : null;
      if (latestReport) {
        const reportDate = normalizeDate(latestReport.report_date);
        setLatestEod({
          ...latestReport,
          leads: leads.filter((l) => normalizeDate(l.lead_date) === reportDate).length,
          followups: allFollowups.filter((af) => normalizeDate(af.followup_date) === reportDate).length,
          visits: allVisits.filter((cv) => normalizeDate(cv.visit_date) === reportDate).length,
        });
      }

      // --- LOGIC CHANGE: Recent Activity from Activity Logs Table ---
      if (logsRes.data.status) {
        setRecentActivities(logsRes.data.data); // Use specific API data
      }

    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const fetchReminders = async () => {
    const res = await API.post("/auth/get-today-reminders", { user_id: sessData.id });
    if (res.data.status) setReminders(res.data.data);
  };

  useEffect(() => {
    if (sessData.id) {
      fetchDashboardData();
      fetchReminders();
    }
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString("en-US", {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };

  const stats = [
    { title: "Total Leads", value: statsData.totalLeads, note: "Total assigned", color: "bg-white", iconBg: "bg-orange-500", icon: <FiUsers className="text-white text-xl" /> },
    { title: "Enrolled Students", value: statsData.enrolled, note: "Total converted", color: "bg-white", iconBg: "bg-green-500", icon: <FiTrendingUp className="text-white text-xl" /> },
    { title: "Follow-ups", value: statsData.Followups, note: "Action required", color: "bg-white", iconBg: "bg-blue-500", icon: <LuCalendarDays className="text-white text-xl" /> },
  ];

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          Welcome Back, {sessData.fullname || "Coordinator"}! 
        </h1>
        <p className="text-gray-600 text-sm">Here's what's happening with your students today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((item, i) => (
          <div key={i} className={`relative ${item.color} p-5 rounded-2xl shadow-sm border border-gray-100`}>
            <div className={`absolute right-4 w-10 h-10 flex items-center justify-center rounded-full shadow ${item.iconBg}`}>{item.icon}</div>
            <h3 className="text-gray-700 font-medium">{item.title}</h3>
            <p className="text-3xl font-bold text-gray-900">{loading ? "..." : item.value}</p>
            <span className="text-gray-500 text-sm">{item.note}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders Section (Unchanged) */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Clock className="text-orange-500" size={20} /> Today's Follow-up Reminders
              <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">{reminders.length}</span>
            </h3>
          </div>
          <div className="space-y-3">
            {reminders.length > 0 ? (
              reminders.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-orange-200 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600 font-bold text-xs">{item.leads?.users?.fullname?.charAt(0)}</div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{item.leads?.users?.fullname}</p>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1">
                        <MessageSquareQuote size={10} /> {item.next_action_note || "No specific action note"}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => navigate("/admin/coordinator/followups", { state: { studentLeadId: item.lead_id, studentFullname: item.leads?.users?.fullname } })}
                    className="text-xs bg-white border border-orange-500 text-orange-500 px-3 py-1.5 rounded-lg hover:bg-orange-500 hover:text-white transition-all font-medium">
                    Take Action
                  </button>
                </div>
              ))
            ) : <p className="text-sm text-gray-400 italic text-center py-4">No reminders for today!</p>}
          </div>
        </div>

        {/* RECENT ACTIVITY SECTION - UPDATED TO FETCH FROM LOGS */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
            <span className="text-orange-500 text-xl">🕓</span> Recent Activity
          </h2>
          <div className="space-y-3">
            {loading ? (
              <p className="text-gray-500 text-xs">Loading activities...</p>
            ) : recentActivities.length > 0 ? (
              recentActivities.map((log) => (
                <div key={log.id} className="flex items-start gap-3 border-b pb-2 last:border-none hover:bg-orange-50/40 p-2 rounded-lg transition">
                  <span className="p-2 rounded-full bg-orange-50 flex items-center justify-center">
                    {getActivityIcon(log.activity_type)}
                  </span>
                  <div>
                    <p className="text-gray-800 font-medium text-sm">
                      {log.description}
                    </p>
                    <p className="text-gray-500 text-xs">{formatDate(log.created_at)}</p>
                  </div>
                </div>
              ))
            ) : <p className="text-gray-500 text-sm">No recent activity.</p>}
          </div>
        </div>
      </div>

      {/* EOD Reports (Unchanged) */}
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
          <FaClipboardList className="text-orange-500" /> Recent EOD Reports
        </h2>
        {latestEod ? (
          <div className="border rounded-xl p-4 bg-orange-50/50">
            <p className="font-medium text-gray-700 mb-1">{new Date(latestEod.report_date).toDateString()}</p>
            <p className="text-gray-600 text-sm">{latestEod.summary}</p>
            <div className="grid grid-cols-3 text-center mt-4">
              <div><p className="text-sm text-gray-600">Leads</p><p className="text-blue-600 font-bold">{latestEod.leads}</p></div>
              <div><p className="text-sm text-gray-600">Follow-ups</p><p className="text-green-600 font-bold">{latestEod.followups}</p></div>
              <div><p className="text-sm text-gray-600">Visits</p><p className="text-purple-600 font-bold">{latestEod.visits}</p></div>
            </div>
          </div>
        ) : <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-500 text-sm">No EOD Reports found.</div>}
      </div>

      {/* Charts Section (Unchanged) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">Lead Status Distribution</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieChartData} dataKey="value" nameKey="name" outerRadius={90} label={({ name, value }) => `${name}: ${value}`}>
                {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">Daily Activities (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dailyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip /><Legend />
              <Line type="monotone" dataKey="leads" stroke="#3B82F6" name="Leads Handled" strokeWidth={2} />
              <Line type="monotone" dataKey="followups" stroke="#10B981" name="Follow-ups" strokeWidth={2} />
              <Line type="monotone" dataKey="visits" stroke="#F59E0B" name="College Visits" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Progress Bars (Unchanged) */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Lead Status Overview</h2>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1 text-center">Active Leads</p>
            <div className="w-full bg-blue-100 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full" style={{ width: `${statsData.totalLeads > 0 ? "70%" : "0%"}` }}></div></div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1 text-center">Follow-ups</p>
            <div className="w-full bg-orange-100 rounded-full h-2"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${statsData.Followups > 0 ? "50%" : "0%"}` }}></div></div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1 text-center">Converted</p>
            <div className="w-full bg-green-100 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full" style={{ width: `${statsData.enrolled > 0 ? "30%" : "0%"}` }}></div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoordinatorDashboard;