import React, { useState, useEffect } from "react";
import {
  User,
  LayoutDashboard,
  CreditCard,
  DollarSign,
  BookOpen,
  FolderOpen,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { motion } from "framer-motion";
import API from "../../api";

// ---------- Sub Components ----------
const StatCard = ({ title, value, icon: Icon, color, bg, trend, trendColor }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260 }}
      className="bg-white shadow-sm rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between border border-gray-100 hover:shadow-md"
      aria-label={title}
    >
      <div className="flex-1 min-w-0">
        <p className="text-gray-500 text-xs md:text-sm mb-1 truncate">{title}</p>
        <p className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-1 truncate">
          {value ?? 0}
        </p>
        <p className={`text-xs ${trendColor} font-medium flex items-center`} aria-hidden>
          <span className={trend && trend.toString().includes("+") ? "text-orange-500 mr-1" : "mr-1"}>
            {trend && trend.toString().includes("+") ? "📈" : ""}
          </span>
          {trend ?? ""}
        </p>
      </div>

      <motion.div
        whileHover={{ rotate: 10 }}
        className={`mt-4 md:mt-0 ml-0 md:ml-4 p-3 rounded-xl ${bg} ${color} flex items-center justify-center`}
        style={{ minWidth: 52, minHeight: 52 }}
        aria-hidden
      >
        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
      </motion.div>
    </motion.div>
  );
};

const QuickActionCard = ({ name, description, icon: Icon, color }) => (
  <motion.button
    whileHover={{ scale: 1.02, x: 4 }}
    transition={{ type: "spring", stiffness: 240 }}
    className="w-full flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-50 rounded-lg transition text-left focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200"
    aria-label={name}
    onClick={() => {
      /* keep as-is — wire up action handlers where needed */
    }}
  >
    <div className={`p-3 rounded-lg ${color} bg-opacity-10 flex items-center justify-center`} style={{ minWidth: 44, minHeight: 44 }}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-800 truncate">{name}</p>
      <p className="text-xs text-gray-500 truncate">{description}</p>
    </div>
  </motion.button>
);

const ActivityItem = ({ type, detail, time, icon: Icon, color }) => (
  <motion.div
    whileHover={{ scale: 1.01, x: 3 }}
    className="flex items-start gap-3 py-3 border-b last:border-b-0 border-gray-100"
  >
    <div className={`shrink-0 p-2 rounded-md ${color} bg-opacity-10 flex items-center justify-center`} style={{ minWidth: 38, minHeight: 38 }}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="min-w-0">
      <p className="text-sm text-gray-800 font-medium leading-tight truncate">{type}</p>
      <p className="text-xs text-gray-600 leading-tight truncate">{detail}</p>
      <p className="text-xs text-gray-400 mt-1">{time}</p>
    </div>
  </motion.div>
);

// ---------- Main Dashboard ----------
function Dashboard() {
  let sessUserData = {};
  if (sessionStorage.length > 0 && sessionStorage.userData) {
    try {
      sessUserData = JSON.parse(sessionStorage.userData);
    } catch (e) {
      sessUserData = {};
    }
  }

  const [totalStudents, setTotalStudents] = useState(0);
  const [studentPercThisMonth, setStudentPercThisMonth] = useState(0);
  const [activeProjects, setActiveProjects] = useState(0);
  const [weekCompletedProjects, setWeekCompletedProjects] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [thisMonthRevenue, setThisMonthRevenue] = useState(0);
  const [monthlyRevenueData, setMonthlyRevenueData] = useState([]);
  const [projectStatusData, setProjectStatusData] = useState([]);

  // --- Dummy Data Structures (replace with backend later) ---
  const safePercentStudents = totalStudents > 0 ? ((studentPercThisMonth / totalStudents) * 100).toFixed(2) : "0.00";
  const summaryStats = [
    {
      title: "Total Students",
      value: totalStudents,
      icon: User,
      color: "text-white",
      bg: "bg-orange-500",
      trend: `+${safePercentStudents}% this month`,
      trendColor: "text-orange-500",
    },
    {
      title: "Active Projects",
      value: activeProjects,
      icon: LayoutDashboard,
      color: "text-white",
      bg: "bg-blue-500",
      trend: `${weekCompletedProjects} completed this week`,
      trendColor: "text-gray-500",
    },
    {
      title: "Total Revenue",
      value: typeof totalRevenue === "number" ? `₹${Number(totalRevenue).toLocaleString()}` : totalRevenue,
      icon: CreditCard,
      color: "text-white",
      bg: "bg-purple-500",
      trend: `+${thisMonthRevenue}% this month`,
      trendColor: "text-orange-500",
    },
  ];

  const quickActions = [
    {
      name: "Add Student",
      description: "Register a new student",
      icon: User,
      color: "text-orange-500",
    },
    {
      name: "Create Course",
      description: "Add a new training course",
      icon: BookOpen,
      color: "text-blue-500",
    },
    {
      name: "New Project",
      description: "Start a new project",
      icon: FolderOpen,
      color: "text-purple-500",
    },
  ];

  const activityFeed = [
    {
      type: "Payment received",
      detail: "₹2,500",
      time: "about 6 hours ago",
      icon: DollarSign,
      color: "text-purple-500",
    },
    {
      type: "Payment received",
      detail: "₹1,250",
      time: "about 6 hours ago",
      icon: DollarSign,
      color: "text-purple-500",
    },
    {
      type: "Project updated",
      detail: "E-commerce Website Development",
      time: "about 6 hours ago",
      icon: FolderOpen,
      color: "text-blue-500",
    },
    {
      type: "Project updated",
      detail: "Mobile App UI/UX Design",
      time: "about 6 hours ago",
      icon: FolderOpen,
      color: "text-blue-500",
    },
    {
      type: "New user registered",
      detail: "Social Pranaam",
      time: "about 7 hours ago",
      icon: User,
      color: "text-orange-500",
    },
  ];

  useEffect(() => {
    async function fetchUsers() {
      try {
        const studentsData = await API.post("/auth/users", { role_id: 2 });
        const current_date = new Date();
        const current_month = current_date.getMonth();
        let thisMonthStudent = 0;
        for (let i = 0; i < studentsData.data.data.length; i++) {
          const element = studentsData.data.data[i];
          const created_date = new Date(element.created_at);
          if (created_date.getMonth() === current_month) {
            thisMonthStudent++;
          }
        }
        setTotalStudents(studentsData.data.data.length);
        setStudentPercThisMonth(thisMonthStudent);
      } catch (err) {
        console.error("fetchUsers err:", err);
      }
    }

    async function fetchProjects() {
      try {
        const projectsData = await API.post("/project/getProjects", {});
        let thisWeekCompletedProjects = 0;
        for (let i = 0; i < projectsData.data.data.length; i++) {
          const element = projectsData.data.data[i];
          const completed_date = new Date(element.completed_date);
          if (isDateInCurrentWeek(completed_date)) {
            thisWeekCompletedProjects++;
          }
        }
        setActiveProjects(projectsData.data.data.length);
        setWeekCompletedProjects(thisWeekCompletedProjects);
      } catch (err) {
        console.error("fetchProjects err:", err);
      }
    }

    function isDateInCurrentWeek(targetDate) {
      if (!targetDate || !(targetDate instanceof Date) || isNaN(targetDate)) return false;
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const dayOfWeek = today.getDay();
      const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - diffToMonday);
      startOfWeek.setHours(0, 0, 0, 0);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);
      return targetDate >= startOfWeek && targetDate <= endOfWeek;
    }

    async function fetchPayments() {
      try {
        const paymentsData = await API.post("/payment/getPayments", {});
        const current_date = new Date();
        const current_month = current_date.getMonth();
        let totalAmount = 0,
          thisMonthAmount = 0;
        for (let i = 0; i < paymentsData.data.data.length; i++) {
          const element = paymentsData.data.data[i];
          const created_date = new Date(element.created_at);
          if (created_date.getMonth() === current_month) {
            thisMonthAmount += Number(element.amount || 0);
          }
          totalAmount += Number(element.amount || 0);
        }
        setTotalRevenue(totalAmount);
        const pct = totalAmount > 0 ? ((thisMonthAmount / totalAmount) * 100).toFixed(2) : 0;
        setThisMonthRevenue(pct);
      } catch (err) {
        console.error("fetchPayments err:", err);
      }
    }

    async function fetchMonthlyRevenue() {
      try {
        const monthlyRevenueResp = await API.post("/payment/getMonthlyRevenue", {});
        setMonthlyRevenueData(monthlyRevenueResp.data.data || []);
      } catch (err) {
        console.error("fetchMonthlyRevenue err:", err);
      }
    }

    async function fetchProjectStatusCount() {
      try {
        const projectStatusCountData = await API.post("/project/getProjectStatusCount", {});
        setProjectStatusData(projectStatusCountData.data.data || []);
      } catch (err) {
        console.error("fetchProjectStatusCount err:", err);
      }
    }

    fetchUsers();
    fetchProjects();
    fetchPayments();
    fetchMonthlyRevenue();
    fetchProjectStatusCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-4 md:p-6 lg:p-8 bg-gray-50 min-h-screen"
    >
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">
          Welcome back, <span className="text-indigo-600">{sessUserData.fullname ?? "User"}</span>
        </h1>
        <p className="text-gray-600 mt-1 text-sm md:text-base">
          Here's what's happening with BuildUp Bootcamp today.
        </p>
      </div>

      {/* 1. Summary Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {summaryStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 2. Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Monthly Revenue */}
          <motion.div
            initial={{ opacity: 0, scale: 0.975 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white shadow-sm rounded-xl p-4 md:p-6 border border-gray-100 hover:shadow-md"
          >
            <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">
              Monthly Revenue
            </h2>
            <div className="w-full h-56 md:h-72 lg:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Project Status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.975 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white shadow rounded-lg p-4 md:p-6 border border-gray-100 hover:shadow-md"
          >
            <h2 className="text-lg md:text-xl font-semibold mb-4">Project Status</h2>
            <div className="w-full h-56 md:h-72 lg:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectStatusData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions + Activity */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white shadow-sm rounded-xl p-4 md:p-6 border border-gray-100 hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-gray-800">Quick Actions</h2>
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <QuickActionCard key={action.name} {...action} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white shadow-sm rounded-xl p-4 md:p-6 border border-gray-100 hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold text-gray-800">Activity Types</h2>
              <ChevronDown className="w-5 h-5 text-gray-500 cursor-pointer" />
            </div>
            <div className="divide-y divide-gray-100">
              {activityFeed.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;
