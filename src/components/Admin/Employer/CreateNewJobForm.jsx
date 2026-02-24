
import React, { useState, useEffect } from "react";
import API from "../../../api";
import { toast } from "react-toastify";
import { RxCross2 } from "react-icons/rx";
import { IoIosArrowDown } from "react-icons/io";

const JOB_TYPE_OPTIONS = ["Job", "Internship"];

const WORK_MODE_MAP = {
    Remote: "Remote",
    On_site: "On-site", 
    Hybrid: "Hybrid",
};
const WORK_MODE_OPTIONS = Object.values(WORK_MODE_MAP);

const getPrismaWorkModeValue = (displayValue) => {
    return Object.keys(WORK_MODE_MAP).find(key => WORK_MODE_MAP[key].toLowerCase().replace(/ /g, '-') === displayValue) || displayValue;
};

const mapDbValueToFormValue = (dbValue) => {
    const displayValue = WORK_MODE_MAP[dbValue] || dbValue;
    return displayValue.toLowerCase().replace(/ /g, '-');
};


const CURRENCY_OPTIONS = ["USD", "EUR", "INR"];
const EXPERIENCE_LEVEL_OPTIONS = ["Entry Level", "Mid Level", "Senior Level"];
const InputGroup = ({ label, placeholder, type = "text", required = false, name, value, onChange, disabled }) => (
    <div className="mb-4 relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {type === "textarea" ? (
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows="4"
                disabled={disabled}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none disabled:bg-gray-50 disabled:text-gray-500"
            />
        ) : (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500"
            />
        )}
    </div>
);

const SelectGroup = ({ label, options, required = false, name, value, onChange, disabled }) => (
    <div className="mb-4 relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <select
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 transition-colors appearance-none bg-white pr-8 disabled:bg-gray-50 disabled:text-gray-500">
            {options.map((option) => (
                <option key={option} value={option.toLowerCase().replace(/ /g, '-')}>
                    {option}
                </option>
            ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none top-7">
            <IoIosArrowDown />
        </div>
    </div>
);

const SectionTitle = ({ children }) => (
    <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">
        {children}
    </h2>
);


const CreateNewJobForm = ({ setView, addJob, initialData, isEdit, currentEmployerId }) => {
    const defaultFormData = {
        id: "",
        title: "",
        type: "job", 
        department: "",
        location: "",
        workMode: "remote", 
        description: "",
        responsibilities: "",
        requiredskills: "",
        preferredskills: "",
        experiencelevel: "entry-level", 
        stipendsalary: "",
        currency: "inr", 
        duration: "",
        openings: "",
        applicationdeadline: "",
    };

    const [formData, setFormData] = useState(defaultFormData);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                id: initialData.id || "",
                title: initialData.title || "",
                type: (initialData.type || 'Job').toLowerCase(),
                department: initialData.department || "",
                location: initialData.location || "",
                workMode: mapDbValueToFormValue(initialData.workmode),
                description: initialData.description || "",
                responsibilities: initialData.responsibilities || "",
                requiredskills: initialData.requiredskills || "",
                preferredskills: initialData.preferredskills || "",
                experiencelevel: mapDbValueToFormValue(initialData.experiencelevel || 'Entry Level'),
                stipendsalary: initialData.stipendsalary || "",
                currency: (initialData.currency || 'INR').toLowerCase(),
                duration: initialData.duration || "",
                openings: initialData.openings || "",
                applicationdeadline: initialData.applicationdeadline ? initialData.applicationdeadline.substring(0, 10) : "",
            });
        } else {
            setFormData(defaultFormData);
        }
    }, [initialData]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e, statusText) => {
        e.preventDefault();
        setIsLoading(true);

        const prismaWorkMode = getPrismaWorkModeValue(formData.workMode);
        const prismaType = formData.type.charAt(0).toUpperCase() + formData.type.slice(1);
        const prismaCurrency = formData.currency.toUpperCase();
        const finalJobData = {
            id: isEdit ? formData.id : undefined, 
            title: formData.title,
            type: prismaType,
            department: formData.department,
            location: formData.location,
            workmode: prismaWorkMode, 
            description: formData.description,
            responsibilities: formData.responsibilities,
            requiredskills: formData.requiredskills,
            preferredskills: formData.preferredskills,
            experiencelevel: formData.experiencelevel.replace(/-/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
            stipendsalary: formData.stipendsalary,
            currency: prismaCurrency,
            duration: formData.duration,
            openings: formData.openings,
            applicationdeadline: formData.applicationdeadline,
            status: statusText === "active" ? 1 : 0, 
            employer_id: currentEmployerId,
        };

        try {
            const res = await API.post("/auth/job_postings", finalJobData);

            if (res.data.status) {
                toast.success(res.data.message);
                addJob(res.data.data, isEdit); 
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.error("Submission Error:", err);
            toast.error(err.response?.data?.message || `Failed to ${isEdit ? 'update' : 'save'} job posting.`);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header and Back Button */}
            <div className="flex items-center justify-between mb-8">
                {/* Left Content */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                    {isEdit ? "Edit Job Posting" : "Create New Job Posting"}
                    </h1>
                    <p className="text-gray-500 text-sm">
                    Fill in the details for your job or internship posting
                    </p>
                </div>

                {/* Right Close Button */}
                <button
                    onClick={() => setView("list")}
                    className="text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <RxCross2 className="w-8 h-8" />
                </button>
                </div>



            <form
                className="grid grid-cols-1 lg:grid-cols-3 gap-4"
                onSubmit={(e) => e.preventDefault()}
            >
                {/* Left Column: Basic Information */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Basic Information Card */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <SectionTitle>Basic Information</SectionTitle>

                        <InputGroup
                            label="Job Title"
                            placeholder="e.g., Software Development Intern"
                            required
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            disabled={isLoading}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <SelectGroup
                                label="Type"
                                options={JOB_TYPE_OPTIONS} 
                                required
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                disabled={isLoading}
                            />

                            <InputGroup
                                label="Department"
                                placeholder="e.g., Engineering"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <InputGroup
                                label="Location"
                                placeholder="e.g., San Francisco, CA"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                disabled={isLoading}
                            />

                            <SelectGroup
                                label="Work Mode"
                                options={WORK_MODE_OPTIONS} 
                                name="workMode"
                                value={formData.workMode}
                                onChange={handleChange}
                                disabled={isLoading}
                            />
                        </div>

                        <InputGroup
                            label="Job Description"
                            placeholder="Describe the role, expectations, and what the candidate will work on..."
                            type="textarea"
                            required
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            disabled={isLoading}
                        />
                    </div>

                    {/* Responsibilities & Skills Card */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <SectionTitle>Responsibilities & Skills</SectionTitle>

                         <InputGroup 
                            label="Responsibilities"
                            name="responsibilities"
                            value={formData.responsibilities}
                            onChange={handleChange}
                            type="textarea"
                            disabled={isLoading}
                        />

                         <InputGroup 
                            label="Required Skills"
                            name="requiredskills"
                            value={formData.requiredskills}
                            onChange={handleChange}
                            type="textarea"
                            disabled={isLoading}
                        />

                         <InputGroup 
                            label="Preferred Skills"
                            name="preferredskills"
                            value={formData.preferredskills}
                            onChange={handleChange}
                            type="textarea"
                            disabled={isLoading}
                        />
                    </div>
                </div>

                {/* Right Column: Compensation & Actions */}
                <div className="lg:col-span-1 space-y-4">
                    {/* Compensation & Timeline Card */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <SectionTitle>Compensation & Timeline</SectionTitle>

                        <SelectGroup
                            label="Experience Level"
                            options={EXPERIENCE_LEVEL_OPTIONS}
                            name="experiencelevel"
                            value={formData.experiencelevel}
                            onChange={handleChange}
                            disabled={isLoading}
                        />

                        <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2">
                                <InputGroup
                                    label="Stipend/Salary"
                                    placeholder="5000"
                                    type="number"
                                    name="stipendsalary"
                                    value={formData.stipendsalary}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="col-span-1">
                                <SelectGroup
                                    label="Currency"
                                    options={CURRENCY_OPTIONS} 
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <InputGroup
                            label="Duration (in months/Full-time)"
                            placeholder="e.g., 3 months"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            disabled={isLoading}
                        />

                        <InputGroup
                            label="Number of Openings"
                            placeholder="1"
                            type="number"
                            name="openings"
                            value={formData.openings}
                            onChange={handleChange}
                            disabled={isLoading}
                        />

                        <InputGroup
                            label="Application Deadline"
                            placeholder="dd-mm-yyyy"
                            type="date"
                            name="applicationdeadline"
                            value={formData.applicationdeadline}
                            onChange={handleChange}
                            disabled={isLoading}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <button
                            type="button"
                            onClick={(e) => handleSubmit(e, "draft")} 
                            disabled={isLoading}
                            className="w-full mb-3 px-4 py-3 text-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors border border-gray-300 shadow-sm disabled:opacity-50"
                        >
                            {isLoading ? "Saving..." : isEdit ? "Save Changes (Draft)" : "Save as Draft"}
                        </button>

                        <button
                            type="button"
                            onClick={(e) => handleSubmit(e, "active")} 
                            disabled={isLoading}
                            className="w-full px-4 py-3 text-lg font-medium text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors shadow-md disabled:opacity-50"
                        >
                            {isLoading ? `${isEdit ? 'Updating' : 'Publishing'}...` : isEdit ? "Update Posting" : "Publish Posting"}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateNewJobForm;