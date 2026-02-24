

// import React from 'react';
// import { 
//   User, Mail, Phone, MapPin, GraduationCap, 
//   Code2, Target, Download, Edit3, ChevronRight 
// } from 'lucide-react';
// import { FaTransgenderAlt } from "react-icons/fa";

// const StudentProfileView = () => {
//   // Mock Data based on Screenshot 112
//   const profileData = {
//     name: "social pranaam",
//     email: "socialpranaam@gmail.com",
//     phone: "9879879876",
//     address: "Indira Nagar, Lucknow, Uttar Pradesh",
//     gender: "female",
//     education: {
//       college: "Goel Institute of Engineering and technology",
//       course: "B.Tech",
//       branch: "Computer Science and Technology"
//     },
//     skills: ["Python", "ReactJs", "NodeJs", "Java"],
    
//   };

//   return (
//     <div className="w-full mx-auto min-h-screen text-gray-800">

//       <div className="mb-10">
//         <h1 className="text-3xl font-black text-gray-900 ">Profile</h1>
//         <p className="text-gray-400 font-medium">Manage your personal details</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* LEFT COLUMN: Avatar & Objective */}
//         <div className="lg:col-span-2 space-y-8">
          
//           {/* Main Identity Card */}
//           <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
//             <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
//               {/* Avatar */}
//               <div className="w-28 h-28 bg-orange-50 rounded-full border-4 border-white shadow-md flex items-center justify-center relative overflow-hidden">
//                 <User size={48} className="text-orange-500" />
//               </div>

//               {/* Basic Info */}
//               <div className="flex-1 text-center md:text-left">
//                 <h2 className="text-2xl font-black text-gray-800  mb-1">{profileData.name}</h2>
//                 <div className="space-y-1 mb-6">
//                   <p className="flex items-center justify-center md:justify-start gap-2 text-gray-400 font-medium text-sm">
//                     <Mail size={14} /> {profileData.email}
//                   </p>
//                   <p className="flex items-center justify-center md:justify-start gap-2 text-gray-400 font-medium text-sm">
//                     <Phone size={14} /> {profileData.phone}
//                   </p>
//                 </div>
                
//                 {/* Profile Completion Bar */}
//                 <div className="space-y-3">
//                   <p className="text-sm font-black text-orange-600 ">Complete your profile</p>
                  
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Education */}
//           <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
//             <h3 className="text-sm font-black text-gray-800 mb-6">Education</h3>
//             <div className="space-y-6">
//               <div className="flex gap-4">
//                 <div className="p-2 bg-orange-50 rounded-lg text-orange-600 h-fit">
//                   <GraduationCap size={20} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-black text-gray-400">University/College</p>
//                   <p className="text-sm font-black text-gray-800">{profileData.education.college}</p>
//                 </div>
//               </div>
//               <div>
//                 <p className="text-sm font-black text-gray-400">Course</p>
//                 <p className="text-sm font-bold text-gray-700">{profileData.education.course}</p>
//               </div>
//               <div>
//                 <p className="text-sm font-black text-gray-400">Branch</p>
//                 <p className="text-sm font-bold text-gray-700">{profileData.education.branch}</p>
//               </div>
//             </div>
//           </div>



//         </div>

//         {/* RIGHT COLUMN: Skills, Address, Education */}
//         <div className="space-y-8">
          
//           {/* Technical Skills */}
//           <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
//             <h3 className="text-sm font-black text-gray-800 mb-6 border-b border-gray-50 pb-2">Technical Skills</h3>
//             <div className="flex flex-wrap gap-2">
//               {profileData.skills.map(skill => (
//                 <span key={skill} className="px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-sm font-black border border-orange-100">
//                   {skill},
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Address */}
//           <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
//             <h3 className="text-sm font-black text-gray-800 mb-4">Address</h3>
//             <div className="flex gap-3 text-gray-500">
//               <MapPin size={18} className="text-orange-500 flex-shrink-0" />
//               <p className="text-sm font-medium">{profileData.address}</p>
//             </div>
//              <h3 className="text-sm  mt-2 font-black text-gray-800 mb-4">Gender</h3>
//             <div className="flex gap-3 text-gray-500">
//               <FaTransgenderAlt size={18} className="text-orange-500 flex-shrink-0" />
//               <p className="text-sm font-medium">{profileData.gender}</p>
//             </div>
//           </div>



//           {/* Edit Profile Button */}
//           <button className="w-full bg-orange-600 text-white py-5 rounded-[1.5rem] font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
//             <Edit3 size={16} /> Edit Profile
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudentProfileView;


import React from 'react';
import { 
  User, Mail, Phone, MapPin, GraduationCap, 
  Edit3, Calendar 
} from 'lucide-react';
import { FaTransgenderAlt } from "react-icons/fa";

const StudentProfileView = () => {

  let sessData = {};
  if (sessionStorage.length > 0 && sessionStorage.userData) {
    sessData = JSON.parse(sessionStorage.userData);
  }

  // Skills ko array me convert (string / array dono handle)
  const skills = Array.isArray(sessData.program_lang)
    ? sessData.program_lang
    : typeof sessData.program_lang === "string"
    ? sessData.program_lang.split(',').map(s => s.trim())
    : [];
    
  const formatDOB = (dob) => {
    if (!dob) return "—";
    return new Date(dob).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="w-full mx-auto min-h-screen text-gray-800">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600 text-base font-medium">Manage your personal details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">

          {/* PROFILE CARD */}
          <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">

              {/* Avatar */}
              <div className="w-28 h-28 bg-orange-100 rounded-full border-4 border-orange-500 shadow-lg flex items-center justify-center">
                <User size={54} className="text-orange-500" />
              </div>

              {/* BASIC INFO */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-black text-gray-800 mb-1">
                  {sessData.fullname || "—"}
                </h2>

                <div className="space-y-1 mb-6">
                  <p className="flex items-center justify-center md:justify-start gap-2 text-gray-500 font-medium text-base">
                    <Mail size={16} /> {sessData.email || "—"}
                  </p>
                  <p className="flex items-center justify-center md:justify-start gap-2 text-gray-500 font-medium text-base">
                    <Phone size={16} /> {sessData.contact_number || "—"}
                  </p>
                </div>

                <p className="text-sm font-black text-orange-600">
                  Complete your profile
                </p>
              </div>
            </div>
          </div>

          {/* EDUCATION */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-base font-black text-gray-800 mb-6">Education</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 h-fit">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-base font-black text-gray-800">University/College</p>
                  <p className="text-sm font-medium text-gray-600">
                    {sessData.university || "—"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-base font-black text-gray-800">Course</p>
                <p className="text-sm font-medium text-gray-600">
                  {sessData.qualification || "—"}
                </p>
              </div>

              <div>
                <p className="text-base font-black text-gray-800">Branch</p>
                <p className="text-sm font-medium text-gray-600">
                  {sessData.specialization || "—"}
                </p>
              </div>
              <div>
                <p className="text-base font-black text-gray-800">Graduation Year</p>
                <p className="text-sm font-medium text-gray-600">
                  {sessData.graduation_year || "—"}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-8">

          {/* SKILLS */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-base font-black text-gray-800 border-b border-gray-50 pb-2">
              Technical Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-sm font-black border border-orange-100"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-400 text-sm">No skills added</p>
              )}
            </div>
          </div>

          {/* ADDRESS & GENDER */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-base font-black text-gray-800 mb-2">Address</h3>
            <div className="flex gap-3 text-gray-600">
              <MapPin size={18} className="text-orange-600 flex-shrink-0" />
              <p className="text-sm font-medium">
                {sessData.address || "—"}
              </p>
            </div>

            <h3 className="text-base mt-4 font-black text-gray-800 mb-2">Gender</h3>
            <div className="flex gap-3 text-gray-600">
              <FaTransgenderAlt size={18} className="text-orange-500 flex-shrink-0" />
              <p className="text-sm font-medium">
                {sessData.gender || "—"}
              </p>
            </div>

            <h3 className="text-base mt-4 font-black text-gray-800 mb-2">Date of Birth</h3>
            <div className="flex gap-3 text-gray-600">
              <Calendar size={18} className="text-orange-500 flex-shrink-0" />
              <p className="text-sm font-medium">
                {formatDOB(sessData.dob)}
              </p>
            </div>

          </div>

          {/* EDIT BUTTON */}
          {/* <button
            className="w-full bg-orange-600 text-white py-5 rounded-[1.5rem] font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            <Edit3 size={16} /> Edit Profile
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default StudentProfileView;