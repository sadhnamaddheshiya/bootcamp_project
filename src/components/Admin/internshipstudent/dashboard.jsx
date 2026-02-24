// // import React from 'react';
// // import { Clock, CheckCircle, Rocket, Calendar, FileText, MessageSquare } from 'lucide-react';

// // const DashboardHome = () => {
// //   const stats = [
// //     { icon: Clock, label: "Time Remaining", value: "27 Days" },
// //     { icon: CheckCircle, label: "Tasks Completed", value: "0 / 0" },
// //     { icon: Rocket, label: "Overall Progress", value: "0%" },
// //     { icon: Calendar, label: "Current Stage", value: "Week 1" },
// //   ];

// //   return (
// //     <div className="space-y-8 max-w-6xl mx-auto p-6">
// //       {/* Profile Header */}
// //       <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
// //         <div className="absolute right-[-5%] top-[-10%] opacity-10 rotate-12"><Rocket size={280} /></div>
// //         <div className="relative z-10">
// //           <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest w-fit mb-4 border border-white/20">
// //             Active Internship
// //           </div>
// //           <h1 className="text-4xl md:text-5xl font-black tracking-tight">Aditya Yadav</h1>
// //           <p className="text-orange-50 mt-2 font-medium">Student ID: <span className="text-white font-bold underline decoration-orange-300">INT-ML17TB4S</span></p>
// //         </div>
// //       </div>

// //       {/* Stats Grid */}
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //         {stats.map((stat, index) => (
// //           <div key={index} className="bg-white p-6 rounded-2xl border border-orange-50 shadow-sm flex items-center space-x-4">
// //             <div className="p-3 rounded-xl bg-orange-50"><stat.icon className="w-6 h-6 text-orange-500" /></div>
// //             <div>
// //               <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
// //               <p className="text-2xl font-black text-gray-800">{stat.value}</p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Milestone Tracker */}
// //       <div className="bg-white p-8 rounded-3xl border border-orange-100 shadow-sm">
// //         <div className="flex justify-between items-end mb-5">
// //           <div>
// //             <h3 className="text-lg font-black text-gray-800 uppercase tracking-tight">Milestone Tracker</h3>
// //             <p className="text-sm text-gray-400 font-medium">Keep track of your journey progress</p>
// //           </div>
// //           <span className="text-3xl font-black text-orange-500">0<span className="text-lg">%</span></span>
// //         </div>
// //         <div className="w-full bg-gray-100 rounded-full h-4 p-1">
// //           <div className="bg-orange-500 h-2 rounded-full w-[2%] shadow-[0_0_15px_rgba(249,115,22,0.4)] transition-all duration-1000"></div>
// //         </div>
// //       </div>

// //       {/* Quick View Sections */}
// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //         <div className="bg-white p-8 rounded-[2rem] border border-orange-50 shadow-sm">
// //           <h3 className="font-black text-gray-800 mb-4 flex items-center uppercase text-sm tracking-wider">
// //             <FileText className="mr-3 text-orange-500" size={18}/> Project Overview
// //           </h3>
// //           <p className="text-gray-400 text-sm leading-relaxed">
// //             Your project details will appear here once the mentor assigns the roadmap. Keep an eye on the "Project Work" section.
// //           </p>
// //         </div>
// //         <div className="bg-white p-8 rounded-[2rem] border border-orange-50 shadow-sm">
// //           <h3 className="font-black text-gray-800 mb-4 flex items-center uppercase text-sm tracking-wider">
// //             <MessageSquare className="mr-3 text-orange-500" size={18}/> Upcoming Notifications
// //           </h3>
// //           <div className="py-4 text-center border-2 border-dashed border-gray-50 rounded-2xl">
// //             <p className="text-xs font-bold text-gray-300">No new updates or messages</p>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DashboardHome; 


// import React from 'react';
// import { 
//   Clock, CheckCircle, Rocket, Calendar, FileText, 
//   MessageSquare, User, Download, ArrowRight, Lightbulb 
// } from 'lucide-react';

// const DashboardHome = () => {
//   // Current time based greeting
//   const hour = new Date().getHours();
//   const greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

//   const stats = [
//     { icon: Clock, label: "Time Remaining", value: "27 Days", color: "text-blue-500", bg: "bg-blue-50" },
//     { icon: CheckCircle, label: "Tasks Completed", value: "0 / 12", color: "text-green-500", bg: "bg-green-50" },
//     { icon: Rocket, label: "Overall Progress", value: "8%", color: "text-orange-500", bg: "bg-orange-50" },
//     { icon: Calendar, label: "Current Stage", value: "Week 1", color: "text-purple-500", bg: "bg-purple-50" },
//   ];

//   return (
//     <div className="space-y-8 max-w-6xl mx-auto p-4 md:p-6 animate-in fade-in duration-700">
      
//       {/* Profile Header */}
//       <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
//         {/* Decorative Background Element */}
//         <div className="absolute right-[-5%] top-[-10%] opacity-10 rotate-12 pointer-events-none">
//           <Rocket size={320} />
//         </div>
        
//         <div className="relative z-10">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//             <div>
//               <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] w-fit mb-4 border border-white/20">
//                 {greeting} • Active Internship
//               </div>
//               <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">Aditya Yadav</h1>
//               <p className="text-orange-100 font-bold tracking-wide">
//                 Student ID: <span className="text-white underline underline-offset-4 decoration-orange-300">INT-ML17TB4S</span>
//               </p>
//             </div>
            
//             {/* Quick Action Buttons on Header */}
//             <div className="flex gap-3">
//               <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-2xl transition-all border border-white/10 group">
//                 <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
//               </button>
//               <button className="bg-white text-orange-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
//                 Resume Work
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//         {stats.map((stat, index) => (
//           <div key={index} className="bg-white p-6 rounded-[2rem] border border-orange-50 shadow-sm flex items-center space-x-4 hover:border-orange-200 transition-colors">
//             <div className={`p-4 rounded-2xl ${stat.bg}`}><stat.icon className={`w-6 h-6 ${stat.color}`} /></div>
//             <div>
//               <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
//               <p className="text-2xl font-black text-gray-800">{stat.value}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Main Section: Milestone & Mentor */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Milestone Tracker (Left 2/3) */}
//         <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[2.5rem] border border-orange-100 shadow-sm">
//           <div className="flex justify-between items-end mb-8">
//             <div>
//               <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight">Milestone Tracker</h3>
//               <p className="text-sm text-gray-400 font-bold mt-1">Journey to Professional Excellence</p>
//             </div>
//             <span className="text-4xl font-black text-orange-500 italic">08<span className="text-xl">%</span></span>
//           </div>
          
//           <div className="relative">
//             <div className="w-full bg-gray-100 rounded-full h-5 p-1 mb-8">
//               <div className="bg-orange-500 h-3 rounded-full w-[8%] shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-1000"></div>
//             </div>
            
//             {/* Timeline Steps Mockup */}
//             <div className="grid grid-cols-4 text-center">
//               {['Start', 'Phase 1', 'Phase 2', 'Finish'].map((step, i) => (
//                 <div key={i} className={`text-[10px] font-black uppercase tracking-tighter ${i === 0 ? 'text-orange-500' : 'text-gray-300'}`}>
//                   {step}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Mentor Card (Right 1/3) */}
//         <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex flex-col justify-between">
//           <div>
//             <h3 className="font-black text-gray-800 mb-6 flex items-center uppercase text-xs tracking-widest">
//               <User className="mr-3 text-orange-500" size={16}/> Assigned Mentor
//             </h3>
//             <div className="flex items-center space-x-4 mb-6">
//               <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 font-black text-xl">
//                 JD
//               </div>
//               <div>
//                 <p className="font-black text-gray-800">John Doe</p>
//                 <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Sr. Machine Learning Engineer</p>
//               </div>
//             </div>
//           </div>
//           <button className="w-full py-3 rounded-xl bg-gray-50 text-gray-500 font-black text-[10px] uppercase tracking-widest hover:bg-orange-50 hover:text-orange-500 transition-colors">
//             Contact Support
//           </button>
//         </div>
//       </div>

//       {/* Footer Info Rows */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* Project Overview Card */}
//         <div className="bg-white p-8 rounded-[2.5rem] border border-orange-50 shadow-sm group">
//           <div className="flex justify-between items-start mb-6">
//             <h3 className="font-black text-gray-800 flex items-center uppercase text-sm tracking-wider">
//               <FileText className="mr-3 text-orange-500" size={18}/> Project Overview
//             </h3>
//             <ArrowRight className="text-gray-200 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" size={20}/>
//           </div>
//           <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
//             <p className="text-gray-400 text-sm leading-relaxed font-medium">
//               Your customized roadmap is being prepared. You'll receive a notification as soon as the mentor assigns your tasks.
//             </p>
//           </div>
//         </div>

//         {/* Weekly Tip Card */}
//         <div className="bg-orange-50/50 p-8 rounded-[2.5rem] border border-orange-100 shadow-sm">
//           <h3 className="font-black text-orange-600 mb-4 flex items-center uppercase text-sm tracking-wider">
//             <Lightbulb className="mr-3 text-orange-500" size={18}/> Intern Tip of the Week
//           </h3>
//           <p className="text-orange-800/70 text-sm font-bold leading-relaxed italic">
//             "Don't be afraid to ask questions. Every expert was once a beginner who asked the right things."
//           </p>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default DashboardHome;


// import React from 'react';
// import { 
//   Clock, CheckCircle, Rocket, Calendar, FileText, 
//   MessageSquare, User, Download, ArrowRight, Lightbulb 
// } from 'lucide-react';

// const DashboardHome = () => {

//   // 🔹 Fetch session data (NO UI CHANGE)
//   let sessData = {};
//   if (sessionStorage.length > 0 && sessionStorage.userData) {
//     sessData = JSON.parse(sessionStorage.userData);
//   }

//   // Current time based greeting
//   const hour = new Date().getHours();
//   const greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

//   const stats = [
//     { icon: Clock, label: "Time Remaining", value: "27 Days", color: "text-blue-500", bg: "bg-blue-50" },
//     { icon: CheckCircle, label: "Tasks Completed", value: "0 / 12", color: "text-green-500", bg: "bg-green-50" },
//     { icon: Rocket, label: "Overall Progress", value: "8%", color: "text-orange-500", bg: "bg-orange-50" },
//     { icon: Calendar, label: "Current Stage", value: "Week 1", color: "text-purple-500", bg: "bg-purple-50" },
//   ];

//   return (
//     <div className="space-y-8 max-w-6xl mx-auto p-4 md:p-6 animate-in fade-in duration-700">
      
//       {/* Profile Header */}
//       <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
        
//         {/* Decorative Background Element */}
//         <div className="absolute right-[-5%] top-[-10%] opacity-10 rotate-12 pointer-events-none">
//           <Rocket size={320} />
//         </div>
        
//         <div className="relative z-10">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//             <div>
//               <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-black mb-4 border border-white/20">
//                 {greeting} • Active Internship
//               </div>

//               {/* 🔹 NAME (Dynamic) */}
//               <h1 className="text-4xl md:text-6xl font-black  mb-2">
//                 {sessData.fullname || "—"}
//               </h1>

//               {/* 🔹 APPLICATION NUMBER (Dynamic) */}
//               <p className="text-orange-100 font-bold ">
//                 Student ID:{" "}
//                 <span className="text-white underline underline-offset-4 decoration-orange-300">
//                   {sessData.application_number || "—"}
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//         {stats.map((stat, index) => (
//           <div
//             key={index}
//             className="bg-white p-6 rounded-[2rem] border border-orange-50 shadow-sm flex items-center space-x-4 hover:border-orange-200 transition-colors"
//           >
//             <div className={`p-4 rounded-2xl ${stat.bg}`}>
//               <stat.icon className={`w-6 h-6 ${stat.color}`} />
//             </div>
//             <div>
//               <p className="text-gray-600 text-base font-black ">
//                 {stat.label}
//               </p>
//               <p className="text-3xl font-black text-gray-900">
//                 {stat.value}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Main Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Milestone Tracker */}
//         <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[2.5rem] border border-orange-100 shadow-sm">
//           <div className="flex justify-between items-end mb-8">
//             <div>
//               <h3 className="text-2xl font-black text-gray-800 ">
//                 Milestone Tracker
//               </h3>
//               <p className="text-base text-gray-600 font-semibold mt-1">
//                 Journey to Professional Excellence
//               </p>
//             </div>
//             <span className="text-4xl font-black text-orange-500 ">
//               08<span className="text-xl">%</span>
//             </span>
//           </div>
          
//           <div className="relative">
//             <div className="w-full bg-gray-100 rounded-full h-5 p-1 mb-8">
//               <div className="bg-orange-500 h-3 rounded-full w-[8%] shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-1000"></div>
//             </div>

//             <div className="grid grid-cols-4 text-center">
//               {['Start', 'Phase 1', 'Phase 2', 'Finish'].map((step, i) => (
//                 <div
//                   key={i}
//                   className={`text-sm font-black  ${
//                     i === 0 ? 'text-orange-500' : 'text-gray-700'
//                   }`}
//                 >
//                   {step}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Mentor Card */}
//         <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex flex-col justify-between">
//           <div>
//             <h3 className="font-black text-gray-800 mb-6 flex items-center text-base">
//               <User className="mr-3 text-orange-500" size={22}/> Assigned Mentor
//             </h3>
//             <div className="flex items-center space-x-4 mb-6">
//               <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 font-black text-xl">
//                 JD
//               </div>
//               <div>
//                 <p className="font-black text-gray-800">John Doe</p>
//                 <p className="text-sm font-semibold text-gray-600">
//                   Sr. Machine Learning Engineer
//                 </p>
//               </div>
//             </div>
//           </div>
//           <button className="w-full py-3 rounded-xl bg-gray-50 text-gray-600 font-black text-base  hover:bg-orange-50 hover:text-orange-500 transition-colors">
//             Contact Support
//           </button>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
//         {/* Project Overview */}
//         <div className="bg-white p-8 rounded-[2.5rem] border border-orange-50 shadow-sm group">
//           <div className="flex justify-between items-start mb-6">
//             <h3 className="font-bold text-gray-800 flex items-center text-xl">
//               <FileText className="mr-3 text-orange-600" size={22}/> Project Overview
//             </h3>
//             <ArrowRight
//               className="text-gray-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"
//               size={22}
//             />
//           </div>
//           <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
//             <p className="text-gray-600 text-sm  font-medium">
//               Your customized roadmap is being prepared. You'll receive a notification as soon as the mentor assigns your tasks.
//             </p>
//           </div>
//         </div>

//         {/* Weekly Tip */}
//         <div className="bg-orange-50/50 p-8 rounded-[2.5rem] border border-orange-100 shadow-sm">
//           <h3 className="font-black text-orange-600 mb-4 flex items-center  text-base ">
//             <Lightbulb className="mr-3 text-orange-600 font-bold" size={20}/> Intern Tip of the Week
//           </h3>
//           <p className="text-orange-800/70 text-sm font-bold">
//             "Don't be afraid to ask questions. Every expert was once a beginner who asked the right things."
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardHome;






import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock,
  CheckCircle,
  Rocket,
  Calendar,
  FileText,
  User,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

const DashboardHome = () => {
  const navigate = useNavigate();

  let sessData = {};

  // 🔐 PROTECTION + SAFE PARSE
  useEffect(() => {
    const raw = sessionStorage.getItem("userData");

    if (!raw) {
      navigate("/login");
      return;
    }

    let user;

    try {
      user = JSON.parse(raw);
    } catch (err) {
      navigate("/login");
      return;
    }

    // 🔥 Internship Role Protection
    if (user.role_id === 10 && user.step < 6) {
      navigate("/internship/payment");
      return;
    }

    sessData = user;
  }, [navigate]);

  // 🔹 Fetch session data (SAFE)
  const raw = sessionStorage.getItem("userData");
  if (raw) {
    try {
      sessData = JSON.parse(raw);
    } catch {
      sessData = {};
    }
  }

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  const stats = [
    { icon: Clock, label: "Time Remaining", value: "27 Days", color: "text-blue-500", bg: "bg-blue-50" },
    { icon: CheckCircle, label: "Tasks Completed", value: "0 / 12", color: "text-green-500", bg: "bg-green-50" },
    { icon: Rocket, label: "Overall Progress", value: "8%", color: "text-orange-500", bg: "bg-orange-50" },
    { icon: Calendar, label: "Current Stage", value: "Week 1", color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-4 md:p-6 animate-in fade-in duration-700">
      
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
        
        {/* Decorative Background Element */}
        <div className="absolute right-[-5%] top-[-10%] opacity-10 rotate-12 pointer-events-none">
          <Rocket size={320} />
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-black mb-4 border border-white/20">
                {greeting} • Active Internship
              </div>

              {/* 🔹 NAME (Dynamic) */}
              <h1 className="text-4xl md:text-6xl font-black  mb-2">
                {sessData.fullname || "—"}
              </h1>

              {/* 🔹 APPLICATION NUMBER (Dynamic) */}
              <p className="text-orange-100 font-bold ">
                Student ID:{" "}
                <span className="text-white underline underline-offset-4 decoration-orange-300">
                  {sessData.application_number || "—"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-[2rem] border border-orange-50 shadow-sm flex items-center space-x-4 hover:border-orange-200 transition-colors"
          >
            <div className={`p-4 rounded-2xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-gray-600 text-base font-black ">
                {stat.label}
              </p>
              <p className="text-3xl font-black text-gray-900">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Milestone Tracker */}
        <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[2.5rem] border border-orange-100 shadow-sm">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-black text-gray-800 ">
                Milestone Tracker
              </h3>
              <p className="text-base text-gray-600 font-semibold mt-1">
                Journey to Professional Excellence
              </p>
            </div>
            <span className="text-4xl font-black text-orange-500 ">
              08<span className="text-xl">%</span>
            </span>
          </div>
          
          <div className="relative">
            <div className="w-full bg-gray-100 rounded-full h-5 p-1 mb-8">
              <div className="bg-orange-500 h-3 rounded-full w-[8%] shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-1000"></div>
            </div>

            <div className="grid grid-cols-4 text-center">
              {['Start', 'Phase 1', 'Phase 2', 'Finish'].map((step, i) => (
                <div
                  key={i}
                  className={`text-sm font-black  ${
                    i === 0 ? 'text-orange-500' : 'text-gray-700'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mentor Card */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-black text-gray-800 mb-6 flex items-center text-base">
              <User className="mr-3 text-orange-500" size={22}/> Assigned Mentor
            </h3>
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 font-black text-xl">
                JD
              </div>
              <div>
                <p className="font-black text-gray-800">John Doe</p>
                <p className="text-sm font-semibold text-gray-600">
                  Sr. Machine Learning Engineer
                </p>
              </div>
            </div>
          </div>
          <button className="w-full py-3 rounded-xl bg-gray-50 text-gray-600 font-black text-base  hover:bg-orange-50 hover:text-orange-500 transition-colors">
            Contact Support
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Project Overview */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-orange-50 shadow-sm group">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-gray-800 flex items-center text-xl">
              <FileText className="mr-3 text-orange-600" size={22}/> Project Overview
            </h3>
            <ArrowRight
              className="text-gray-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"
              size={22}
            />
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-600 text-sm  font-medium">
              Your customized roadmap is being prepared. You'll receive a notification as soon as the mentor assigns your tasks.
            </p>
          </div>
        </div>

        {/* Weekly Tip */}
        <div className="bg-orange-50/50 p-8 rounded-[2.5rem] border border-orange-100 shadow-sm">
          <h3 className="font-black text-orange-600 mb-4 flex items-center  text-base ">
            <Lightbulb className="mr-3 text-orange-600 font-bold" size={20}/> Intern Tip of the Week
          </h3>
          <p className="text-orange-800/70 text-sm font-bold">
            "Don't be afraid to ask questions. Every expert was once a beginner who asked the right things."
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
