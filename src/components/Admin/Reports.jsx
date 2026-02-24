import React from 'react';
import { motion } from 'framer-motion';
import { LuDollarSign } from "react-icons/lu";
import { FiUser } from "react-icons/fi";
import { GoBook } from "react-icons/go";
import { AiOutlinePercentage } from "react-icons/ai";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";

// --- Animation Variants for Cards ---
const cardVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.97 }
};

const iconVariants = {
    rest: { rotate: 0 },
    hover: { rotate: 15 }
};


// --- REUSABLE COMPONENTS ---
const StatCard = ({ title, value, icon, iconBg, details, detailIcon, detailColor }) => (
    <motion.div
        className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg"
        variants={cardVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
        <div className="flex justify-between items-start">
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <motion.div 
                className={`p-3 rounded-full ${iconBg}`}
                variants={iconVariants}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
                {icon}
            </motion.div>
        </div>
        <div className="mt-2">
            <h2 className="text-3xl font-bold text-gray-800">{value}</h2>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${detailColor}`}>
                {detailIcon}
                <span>{details}</span>
            </div>
        </div>
    </motion.div>
);

const MetricCard = ({ title, value, growth }) => (
    <motion.div
        className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg"
        variants={cardVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800 my-2">{value}</h3>
        <div className="flex items-center gap-1 text-sm text-gray-500">
            <span className="flex items-center font-semibold text-green-600">
                <FaArrowTrendUp className="h-5 w-4" /> {growth}
            </span>
            <span>vs last month</span>
        </div>
    </motion.div>
);

const TopCourseItem = ({ rank, title, category, students }) => (
    <motion.div
        whileHover={{ x: 5 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
        {/* --- Mobile View --- */}
        <div className="block sm:hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center bg-orange-500 text-white font-medium rounded-full">{rank}</div>
                <p className="font-semibold text-gray-800 pl-4">{title}</p>
            </div>
            <div className="flex justify-between items-end gap-1">
                <p className="text-sm text-gray-500">{category}</p>
                <div className="text-right">
                    <p className="font-bold text-gray-800">{students}</p>
                    <p className="text-sm text-gray-500">students</p>
                </div>
            </div>
        </div>

        {/* --- Desktop View --- */}
        <div className="hidden sm:flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-11 h-11 flex items-center justify-center bg-orange-500 text-white font-medium rounded-full">{rank}</div>
                <div>
                    <p className="font-semibold text-gray-800">{title}</p>
                    <p className="text-sm text-gray-500">{category}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="font-bold text-gray-800">{students}</p>
                <p className="text-sm text-gray-500">students</p>
            </div>
        </div>
    </motion.div>
);


const ReportCard = ({ title, subtitle, icon }) => (
    <motion.div
        className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-4 hover:shadow-lg"
        variants={cardVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
        <div className="p-3 bg-gray-100 rounded-lg">{icon}</div>
        <div>
            <p className="font-semibold text-gray-800">{title}</p>
            <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
    </motion.div>
);


// --- MAIN DASHBOARD COMPONENT ---
const AnalyticsDashboard = () => {
    const metrics = [
        { title: "NEW ENROLLMENTS", value: "42", growth: "+12%" },
        { title: "COURSE COMPLETIONS", value: "28", growth: "+8%" },
        { title: "ACTIVE PROJECTS", value: "156", growth: "+23%" },
        { title: "REVENUE GROWTH", value: "₹12,450", growth: "+18%" },
    ];
    const topCourses = [
        { rank: 1, title: "Professional Skills Workshop", category: "Professional Skills • Beginner", students: 22 },
        { rank: 2, title: "Full-Stack Web Development Bootcamp", category: "Web Development • Beginner", students: 18 },
        { rank: 3, title: "Digital Marketing Mastery", category: "Marketing • Intermediate", students: 15 },
    ];
    const reports = [
        { title: "Student Reports", subtitle: "Enrollment & performance data", icon: <FiDownload className="h-5 w-5 text-gray-500"  /> },
        { title: "Course Analytics", subtitle: "Revenue & payment analytics", icon: <FiDownload className="h-5 w-5 text-gray-500" /> },
        { title: "Financial Report", subtitle: "Revenue & payment analytics", icon: <FiDownload className="h-5 w-5 text-gray-500" /> },
    ];

    return (
        <motion.div
            className="p-4 sm:p-6 lg:p-8"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.6, -0.05, 0.01, 0.99] }}
        >
            {/* Header */}
            {/* <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Analytics & Reports</h1>
                    <p className="text-gray-600 mt-1">Monitor performance metrics and track platform growth</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="px-4 py-2 hover:shadow-lg shadow transition transform hover:scale-105 font-medium text-orange-600 bg-white border border-gray-300 rounded-lg flex items-center">Custom Date Range</button>
                    <button className="bg-orange-500 hover:shadow-lg shadow transition transform hover:scale-105 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg flex items-center ">Export Report</button>
                </div>
            </div> */}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Analytics & Reports</h1>
                    <p className="text-gray-600 mt-1">Monitor performance metrics and track platform growth</p>
                </div>
                {/* MODIFIED DIV BELOW */}
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-orange-600 shadow transition transform hover:scale-105 hover:shadow-lg sm:w-auto">
                        Custom Date Range
                    </button>
                    <button className="flex w-full items-center justify-center rounded-lg bg-orange-500 py-2 px-4 font-medium text-white shadow transition transform hover:scale-105 hover:bg-orange-600 hover:shadow-lg sm:w-auto">
                        Export Report
                    </button>
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Users" value="1" icon={<FiUser className="h-7 w-7 text-orange-100"/>} iconBg="bg-orange-600" details="15.3% growth" detailIcon={<FaArrowTrendUp className="h-5 w-4" />} detailColor="text-orange-600"/>
                <StatCard title="Active Courses" value="3" icon={<GoBook className="h-7 w-7 text-blue-100"/>} iconBg="bg-blue-600" details="Across all categories" detailColor="text-blue-600"/>
                <StatCard title="Total Revenue" value="₹3,750" icon={<LuDollarSign className="h-7 w-7 text-purple-100" />} iconBg="bg-purple-600" details="This quarter" detailIcon={<FaArrowTrendUp className="h-5 w-4"/>} detailColor="text-purple-600"/>
                <StatCard title="Completation" value="33.3%" icon={<AiOutlinePercentage className="h-7 w-7 text-amber-100"/>} iconBg="bg-amber-600" details="Above industry avg" detailColor="text-orange-600" />
            </div>

            {/* Secondary Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {metrics.map((metric, index) => <MetricCard key={index} {...metric} />)}
            </div>

            {/* Courses and Reports Section */}
            <div className="space-y-8">
                {/* Top Performing Courses */}
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Top Performing Courses</h3>
                    <div className="space-y-4">
                        {topCourses.map(course => <TopCourseItem key={course.rank} {...course} />)}
                    </div>
                </div>

                {/* Export & Reports */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Export & Reports</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {reports.map((report, index) => <ReportCard key={index} {...report} />)}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AnalyticsDashboard;