import React, { useState } from 'react';
import { PencilLine, Phone, FileText } from "lucide-react";
import EditProfilePage from './EditProfile';
import CVPage from './CVPage'; // Or './CV' depending on your filename
import API from "../../../api";

// A custom avatar component with a progress ring.
const CustomUserAvatar = ({ progress }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
            <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 70 70">
                <circle className="text-orange-100" strokeWidth="6" stroke="currentColor" fill="transparent" r={radius} cx="35" cy="35" />
                <circle className="text-orange-500" strokeWidth="6" stroke="currentColor" fill="transparent" r={radius} cx="35" cy="35" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" />
            </svg>
            <div className="absolute bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500 w-8 h-8">
                    <circle cx="12" cy="7" r="4"></circle>
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <line x1="4" y1="22" x2="20" y2="22" strokeWidth="2"></line>
                </svg>
            </div>
        </div>
    );
};

// The component to display the user's profile information.
const ProfilePage = ({ onEdit, onViewCV }) => {
    let sessData;
    if(sessionStorage.length > 0) {
        sessData = JSON.parse(sessionStorage.userData);
    }
    //console.log('sessData ProfilePage',sessData);

    const profile_field_avgperc = {email: 10, fullname: 1, contact_number: 10, dob: 2, gender: 2, address: 5, qualification: 5, university: 5, graduation_year: 5, specialization: 5, program_lang: 5, prior_project_intern: 5, project_brief: 5, interest_in: 10, why_join: 10, career_objective: 10, cgpa: 5};

    let avatarProgress = 0;
    avatarProgress += (sessData.email && sessData.email !== undefined && sessData.email !== null && sessData.email !== '') ? profile_field_avgperc.email : 0;
    avatarProgress += (sessData.fullname && sessData.fullname !== undefined && sessData.fullname !== null && sessData.fullname !== '') ? profile_field_avgperc.fullname : 0;
    avatarProgress += (sessData.contact_number && sessData.contact_number !== undefined && sessData.contact_number !== null && sessData.contact_number !== '') ? profile_field_avgperc.contact_number : 0;
    avatarProgress += (sessData.dob && sessData.dob !== undefined && sessData.dob !== null && sessData.dob !== '') ? profile_field_avgperc.dob : 0;
    avatarProgress += (sessData.gender && sessData.gender !== undefined && sessData.gender !== null && sessData.gender !== '') ? profile_field_avgperc.gender : 0;
    avatarProgress += (sessData.address && sessData.address !== undefined && sessData.address !== null && sessData.address !== '') ? profile_field_avgperc.address : 0;
    avatarProgress += (sessData.qualification && sessData.qualification !== undefined && sessData.qualification !== null && sessData.qualification !== '') ? profile_field_avgperc.qualification : 0;
    avatarProgress += (sessData.university && sessData.university !== undefined && sessData.university !== null && sessData.university !== '') ? profile_field_avgperc.university : 0;
    avatarProgress += (sessData.graduation_year && sessData.graduation_year !== undefined && sessData.graduation_year !== null && sessData.graduation_year !== '') ? profile_field_avgperc.graduation_year : 0;
    avatarProgress += (sessData.specialization && sessData.specialization !== undefined && sessData.specialization !== null && sessData.specialization !== '') ? profile_field_avgperc.specialization : 0;
    avatarProgress += (sessData.program_lang && sessData.program_lang !== undefined && sessData.program_lang !== null && sessData.program_lang !== '') ? profile_field_avgperc.program_lang : 0;
    avatarProgress += (sessData.prior_project_intern && sessData.prior_project_intern !== undefined && sessData.prior_project_intern !== null && sessData.prior_project_intern !== '') ? profile_field_avgperc.prior_project_intern : 0;
    avatarProgress += (sessData.project_brief && sessData.project_brief !== undefined && sessData.project_brief !== null && sessData.project_brief !== '') ? profile_field_avgperc.project_brief : 0;
    avatarProgress += (sessData.interest_in && sessData.interest_in !== undefined && sessData.interest_in !== null && sessData.interest_in !== '') ? profile_field_avgperc.interest_in : 0;
    avatarProgress += (sessData.why_join && sessData.why_join !== undefined && sessData.why_join !== null && sessData.why_join !== '') ? profile_field_avgperc.why_join : 0;
    avatarProgress += (sessData.career_objective && sessData.career_objective !== undefined && sessData.career_objective !== null && sessData.career_objective !== '') ? profile_field_avgperc.career_objective : 0;
    avatarProgress += (sessData.cgpa && sessData.cgpa !== undefined && sessData.cgpa !== null && sessData.cgpa !== '') ? profile_field_avgperc.cgpa : 0;
    
    
    const renderSkills = (skills) => {
        if (Array.isArray(skills)) {
            return skills.join(', ');
        }
        if (typeof skills === 'object' && skills !== null) {
            return Object.values(skills).join(', ');
        }
        return '';
    };

    return (
        <div className="bg-gray-50 p-4 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
                    <p className="text-gray-500 mt-1">Manage your personal details</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* --- LEFT SIDE --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex items-center space-x-4">
                                <CustomUserAvatar progress={avatarProgress} />
                                <div className="min-w-0">
                                    <h2 className="text-2xl font-bold text-gray-800">{sessData.fullname}</h2>
                                    <p className="text-gray-500 break-all">{sessData.email}</p>
                                    <div className="flex items-center mt-2 text-gray-500">
                                        <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                                        <span>{sessData.contact_number}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8">
                                <button onClick={onEdit} className="text-orange-500 font-semibold border-b-2 border-orange-500 pb-1">
                                    Complete your profile
                                </button>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="bg-gray-200 rounded-full h-2.5 w-full mr-4">
                                        <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${avatarProgress}%` }}></div>
                                    </div>
                                    <span className="text-gray-700 font-semibold">{avatarProgress}%</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-bold text-gray-800">Career Objective</h3>
                            <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                {sessData.career_objective}
                            </p>
                        </div>
                    </div>

                    {/* --- RIGHT SIDE --- */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="space-y-8">
                                <div>  
                                    <h3 className="text-sm font-black text-gray-800 mb-6 border-b border-gray-50 pb-2">Technical Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                    <span className="px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-sm font-black border border-orange-100">{sessData.program_lang/*renderSkills(sessData.program_lang)*/}</span>
                                </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 border-gray-400 w-fit pb-1">Address</h3>
                                    <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-wrap">{sessData.address}</p>
                                </div>
                                <div>

                                    
                                    
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 border-gray-400 w-fit pb-1">Education</h3>
                                    <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-wrap"><span className="text-gray-800 font-semibold">University/College:</span> {" "}{sessData.university}</p>
                                    <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-wrap"><span className="text-gray-800 font-semibold">Course:</span> {" "}{sessData.qualification}</p>
                                    <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-wrap"><span className="text-gray-800 font-semibold">Branch:</span> {" "}{sessData.specialization}</p>
                                </div>
                            </div>
                            <div className="mt-8">
                                <button onClick={onEdit} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition duration-300">
                                    <PencilLine />
                                    <span>Edit Profile</span>
                                </button>
                            </div>
                        </div>
                        
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                            <h3 className="text-xl font-bold text-gray-800">View & Download CV</h3>
                            <div className="mt-6">
                                <button onClick={onViewCV} className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition duration-300">
                                    <FileText />
                                    <span>View & Download CV</span>
                                </button>
                            </div>
                        </div>
            </div>
        </div>
    );
};

function Profile() {
    let sessData;
    if(sessionStorage.length > 0) {
        sessData = JSON.parse(sessionStorage.userData);
    }

    const [currentPage, setCurrentPage] = useState('profile');
    /*
    // State for the main profile summary page
    const [profileData, setProfileData] = useState({
        id: sessData.id,
        name: sessData.fullname,
        email: sessData.email,
        phone: sessData.contact_number,
        CareerObjective: sessData.career_objective,
        skills: sessData.program_lang, //['React', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS'],
        address: sessData.address,
        education: sessData.qualification+' - '+sessData.university,
        dob: sessData.dob,
        gender: sessData.gender,
        course: sessData.courses.title,
        university: sessData.university,
        gradYear: sessData.graduation_year,
        cgpa: '8.5',
        hasExperience: sessData.prior_project_intern,
        experienceDetails: sessData.project_brief,
        program: sessData.interest_in.split(','),
        joinReason: sessData.why_join,
    });
    */

    /*
    // Separate, detailed state for the CV page
    const [cvData, setCvData] = useState({
        name: sessData.fullname,
        email: sessData.email,
        phone: sessData.contact_number,
        career_objective: sessData.career_objective,
        education: [
            { institution: sessData.university, location: sessData.address, degree: sessData.qualification, dates: sessData.graduation_year, gpa: sessData.cgpa }
        ],
        projects: [
            { name: 'Personal Portfolio', description: 'A responsive portfolio website to showcase my projects.' }
        ],
        skills: {
            technologies: sessData.program_lang
        }
    });
    

    // This function saves data for the main profile page
    const handleSaveProfileData = (updatedData) => {
        setProfileData(prevData => ({ ...prevData, ...updatedData }));
        setCurrentPage('profile');
    };

    
    // This function saves data just for the CV
    const handleSaveCvData = (updatedCvData) => {
        setCvData(updatedCvData);
    };
    */

    if (currentPage === 'edit') {
        return (
            <EditProfilePage
                //initialData={profileData}
                //onSave={handleSaveProfileData}
                onBack={() => setCurrentPage('profile')}
            />
        );
    }

    if (currentPage === 'cv') {
        return (
            <CVPage
                //initialData={cvData}      // Pass the separate cvData
                //onSave={handleSaveCvData} // Use the new CV save handler
                onBack={() => setCurrentPage('profile')}
            />
        );
    }

    return (
        <ProfilePage
            //profileData={profileData}
            onEdit={() => setCurrentPage('edit')}
            onViewCV={() => setCurrentPage('cv')}
        />
    );
}

export default Profile;