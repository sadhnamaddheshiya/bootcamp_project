import React, { useState, useContext } from 'react';
import { Save, ArrowLeft } from "lucide-react";
import API from "../../../api";
import { AuthContext } from "../../../context/AuthContext";
import { toast } from "react-toastify";

const InputField = ({ label, id, ...props }) => (<div><label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label><input id={id} {...props} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm" /></div>);
const TextAreaField = ({ id, ...props }) => (<textarea id={id} {...props} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"></textarea>);
const SelectField = ({ label, id, options, ...props }) => (<div><label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label><select id={id} {...props} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm">{options.map(option => <option key={option} value={option}>{option}</option>)}</select></div>);

const EditProfilePage = ({ onSave, onBack }) => {
    let sessData;
    if(sessionStorage.length > 0) {
        sessData = JSON.parse(sessionStorage.userData);

        const date = new Date(sessData.dob);
        const day = String(date.getUTCDate()).padStart(2, '0');
        const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Month is 0-indexed
        const year = date.getUTCFullYear();
        sessData.dob = `${year}-${month}-${day}`;
    }
    //console.log('sessData EditProfile',sessData);

    const initialData = {
        fullname: sessData.fullname,
        dob: sessData.dob,
        gender: sessData.gender,
        contact_number: sessData.contact_number,
        email: sessData.email,
        specialization: sessData.specialization,
        address: sessData.address,
        github_id: sessData.github_id,
        linkedin_id: sessData.linkedin_id,
        extra_certification: sessData.extra_certification,
        joining_date: sessData.joining_date,
        career_objective: sessData.career_objective,
        qualification: sessData.qualification,
        university: sessData.university,
        graduation_year: sessData.graduation_year,
        program_lang: sessData.program_lang,
        prior_project_intern: sessData.prior_project_intern,
        project_brief: sessData.project_brief,
        interest_in: (sessData.interest_in) ? sessData.interest_in.split(",") : [],
        why_join: sessData.why_join,
        cgpa: sessData.cgpa,
        id: sessData.id,
        role_id: sessData.role_id
    }

    const [formData, setFormData] = useState(initialData);
    const { sessUserData } = useContext(AuthContext);
    const handleChange = (e) => {
        let { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value, }));
    };
    //console.log('formData',formData)

    // --- FIX START ---
    // 1. Added a special handler just for the skills field.
    // It converts the comma-separated text back into an array.
    /*const handleSkillsChange = (e) => {
        const { value } = e.target;
        const skillsArray = value.split(',').map(skill => skill.trim());
        setFormData(prevData => ({...prevData, skills: skillsArray}));
    }*/
    // --- FIX END ---
    /*
    const handleProgramChange = (programName) => {
        setFormData(prevData => ({ ...prevData, program: programName, }));
    };
    */
    const handleProgramChange = (value) => {
    setFormData((prev) => {
      const has = prev.interest_in.includes(value);
      return {
        ...prev,
        interest_in: has
          ? prev.interest_in.filter((i) => i !== value)
          : [...prev.interest_in, value],
      };
    });
  };

    /*
    const handleSaveChanges = (e) => {
        e.preventDefault();
        onSave(formData);
        onBack();
    };
    */

    const handleSaveChanges = async (e) => {
        e.preventDefault();

        try {
        formData.interest_in = formData.interest_in.toString();
        //formData.role_id = 2;

        const payload = {
            ...formData,
            dob: formData.dob ? new Date(formData.dob).toISOString() : null,
        };

        const res = await API.post("/auth/update-user", payload);
        toast.success(res.data.message);
        if(res.data.status) {
            sessUserData({email: sessData.email});
            setTimeout(() => {
                window.location = "/admin/student/profile";
            }, 2000);
        }
        
        } catch (err) {

        console.log('err',err);

        //setError(err.response?.data?.message || "Student addition failed");
        }
    };

    //const programOptions = ["Web Development", "App Development", "Data Science", "UI/UX", "AI/ML"];

    return (
        <div className="bg-gray-50 p-4 w-full">
            <div className="w-full mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">Edit Student</h1>
                    <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition duration-200"><ArrowLeft className="w-5 h-5" /><span>Back to Profile</span></button>
                </div>

                <form onSubmit={handleSaveChanges} className="space-y-6">
                    {/* Personal Information */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Personal Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField label="Full Name" id="fullname" name="fullname" value={formData.fullname} onChange={handleChange} />
                            <InputField label="Date of Birth" id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} />
                            <SelectField label="Gender" id="gender" name="gender" value={formData.gender} onChange={handleChange} options={["Male", "Female", "Other"]} />
                            <InputField label="Phone Number" id="contact_number" name="contact_number" value={formData.contact_number} onChange={handleChange} />
                            <InputField label="Email" id="email" name="email" type="email" value={formData.email} onChange={handleChange} readOnly />
                            <InputField label="Github ID" id="github_id" name="github_id" value={formData.github_id} onChange={handleChange} />
                            <InputField label="Linkedin ID" id="linkedin_id" name="linkedin_id" value={formData.linkedin_id} onChange={handleChange} />
                            <InputField label="Address" id="address" name="address" value={formData.address} onChange={handleChange} />
                        </div>
                    </div>

                    {/* Career Objective */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Career Objective</h2>
                        <TextAreaField id="career_objective" name="career_objective" value={formData.career_objective} onChange={handleChange} rows={4} placeholder="Tell us a little about yourself..." />
                    </div>

                     {/* extra curricular activities and  certification */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Extra-Curricular Activities and Certificate</h2>
                        <TextAreaField id="extra_certification" name="extra_certification" value={formData.extra_certification} onChange={handleChange} rows={4} placeholder="Tell us about a certificate..." />
                    </div>
                    
                    {/* Education Details */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Education Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Qualification
                            <select
                                id="qualification"
                                name="qualification"
                                value={formData.qualification}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400 border-gray-300 h-10"
                                >
                                <option value="Q">Select Qualification</option>
                                <option>B.Tech</option>
                                <option>M.Tech</option>
                                <option>BCA</option>
                                <option>MCA</option>
                                <option>Other</option>
                            </select>
                            </label>
                            <InputField label="University" id="university" name="university" value={formData.university} onChange={handleChange} />
                            <InputField label="Specialization" id="specialization" name="specialization" value={formData.specialization} onChange={handleChange} />
                            <InputField label="Year" id="graduation_year" name="graduation_year" value={formData.graduation_year} onChange={handleChange} />
                            <InputField label="CGPA" id="cgpa" name="cgpa" value={formData.cgpa} onChange={handleChange} />
                        </div>
                    </div>
                    
                    {/* Technical Skills */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Technical Skills</h2>
                        {/* --- FIX START --- */}
                        {/* 2. Updated the text area to use the new handler and to correctly display the list. */}
                        <TextAreaField 
                            id="program_lang" 
                            name="program_lang" 
                            value={Array.isArray(formData.program_lang) ? formData.program_lang.join(', ') : formData.program_lang} 
                            onChange={handleChange} 
                            rows={4}
                            placeholder="Enter skills separated by commas, e.g., React, Node.js, CSS"
                        />
                         {/* --- FIX END --- */}
                    </div>

                    {/* Prior Project / Internship Experience */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Prior Project / Internship Experience</h2>
                        <div className="flex items-center space-x-4">
                            <label className="flex items-center"><input type="radio" name="prior_project_intern" value="Yes" checked={formData.prior_project_intern === 'Yes'} onChange={handleChange} className="form-radio text-orange-500" /><span className="ml-2 text-gray-700">Yes</span></label>
                            <label className="flex items-center"><input type="radio" name="prior_project_intern" value="No" checked={formData.prior_project_intern === 'No'} onChange={handleChange} className="form-radio text-orange-500" /><span className="ml-2 text-gray-700">No</span></label>
                        </div>
                        {sessData.prior_project_intern === 'Yes' && (<div className="mt-4"><TextAreaField id="project_brief" name="project_brief" value={formData.project_brief} onChange={handleChange} rows={4} placeholder="Describe your experience..." /></div>)}
                    </div>
                    
                    {/* Program Details */}
                    <div className="flex flex-wrap gap-2 mb-3">
                        {["Web Development", "App Development", "Data Science", "UI/UX", "AI/ML"].map((it) => (
                        <label
                            key={it}
                            className={`px-3 py-1 border rounded-lg cursor-pointer transition ${
                            formData.interest_in.includes(it)
                                ? "bg-orange-500 text-white border-orange-500"
                                : "bg-gray-100 text-gray-700"
                            }`}
                        >
                            <input
                            type="checkbox"
                            className="hidden"
                            checked={formData.interest_in.includes(it)}
                            onChange={() => handleProgramChange(it)}
                            />
                            {it}
                        </label>
                        ))}
                    </div>

                    {/* Why Do You Want to Join */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold mb-4 text-orange-500">Why Do You Want to Join BuildUp Bootcamp?</h2>
                        <TextAreaField id="why_join" name="why_join" value={formData.why_join} onChange={handleChange} rows={5} />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end space-x-4">
                        <button type="button" onClick={onBack} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-lg transition duration-300">Cancel</button>
                        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg flex items-center justify-center space-x-2 transition duration-300"><Save className="w-5 h-5" /><span>Submit</span></button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProfilePage;