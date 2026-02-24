
import React, { useState, useEffect } from 'react';
import API from "../../api";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

// =================================================================================
// SVG Icon Components (No Changes)
// =================================================================================
const PlusIcon = ({ className = "h-5 w-5" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>);
const BookIcon = ({ className = "h-5 w-5" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>);
const CheckCircleIcon = ({ className = "h-7 w-7" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const PencilIcon = ({ className = "h-4 w-4" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>);
const TrashIcon = ({ className = "h-4 w-4" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>);
const ClockIcon = ({ className = "h-5 w-5" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const DocumentIcon = ({ className = "h-5 w-5" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>);
const CloseIcon = ({ className = "h-6 w-6" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>);
const FilterIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);
const SearchIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>);

// =================================================================================
// Reusable UI Components (No Changes)
// =================================================================================
const StatCard = ({ title, count, icon, color }) => {
    const colors = { orange: 'bg-orange-500 text-white', blue: 'bg-blue-500 text-white', purple: 'bg-purple-500 text-white', red: 'bg-red-500 text-white' };
    return (
    <motion.div
     whileHover={{ scale: 1.05 }}
     whileTap={{ scale: 0.97 }}
     transition={{ type: "spring", stiffness: 300 }}
     className="bg-white  shadow-sm rounded-xl p-5 flex items-start justify-between border border-gray-100 hover:shadow-md"
    >
     <div className="flex flex-col">
      <p className="text-gray-500 text-sm mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mb-1">{count}</p>
      
     </div>
     <motion.div
      whileHover={{ rotate: 10 }}
      className={`p-3 rounded-full ${colors[color]}`}
     >
      {icon}
     </motion.div>
    </motion.div>
)};

const CourseCard = ({ title, category, description, diff_level, duration, course_materials, fee, discount_type, discount, mode, onEdit, onDelete }) => {
    const levelColors = { beginner: 'bg-green-100 text-green-700', intermediate: 'bg-blue-100 text-blue-700', advanced: 'bg-red-100 text-red-700' };
    const modeColors = {Online: 'bg-cyan-100 text-cyan-800', Offline: 'bg-orange-100 text-orange-800',  Hybrid: 'bg-green-100 text-green-800'}
    const finalPrice = (discount_type === 'perc') ? (fee - (fee * discount / 100)) : (fee - discount);

    return (
        <motion.div layout animate={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.9 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">{title}</h3>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${levelColors[diff_level] || 'bg-gray-100 text-gray-700'}`}>{diff_level}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
            {Array.isArray(category) &&
                category.map((cat) => (
                <span
                    key={cat}
                    className="text-sm bg-orange-100 text-orange-700 px-2 py-1 rounded-full"
                >
                    {cat}
                </span>
                ))}
            </div>

            <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>
            <div className="flex justify-between items-center text-sm mb-4 border-t border-gray-100 pt-4">
                <p className="text-lg font-bold text-green-600">₹{finalPrice.toLocaleString('en-IN')}</p>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${modeColors[mode] || 'bg-gray-100 textgray-700'}`} >{mode}</span>
            </div>
            <div className="border-t border-gray-200 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 text-sm text-gray-600">
                <div className="flex gap-4 sm:gap-6">
                    <span className="flex items-center gap-2"><ClockIcon /> {duration}</span>
                    <span className="flex items-center gap-2"><DocumentIcon /> {course_materials.length}</span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                    <button onClick={onEdit} className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-100 transition w-full"><PencilIcon /></button>
                    <button onClick={onDelete} className="flex items-center justify-center gap-2 border border-red-200 text-red-500 bg-red-50 rounded-lg px-3 py-1.5 hover:bg-red-100 transition w-full"><TrashIcon /></button>
                </div>
            </div>
        </motion.div>
    );
};

const FilterDropdown = ({ options, defaultValue, value, onChange }) => (
    <div className="relative w-full sm:w-auto">
      <select
        className="p-2 rounded-lg border border-white text-gray-600 hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 cursor-pointer w-full sm:w-auto"
        value={value}
        onChange={onChange}
      >
        <option value="">{defaultValue}</option>
        {options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
);
  
// =================================================================================
// MODIFIED: CourseFormModal now uses framer-motion
// =================================================================================

const CourseFormModal = ({ isOpen, onClose, onCreateCourse, onUpdateCourse, courseData }) => {
    const isEditMode = Boolean(courseData);
    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [heading, setHeading] = useState('');
    const [category, setCategory] = useState([]);
    const [fee, setFee] = useState('');
    const [discount_type, setDiscountType] = useState('amount');
    const [discount, setDiscount] = useState('');
    const [mode, setMode] = useState('Offline');
    const [brochure, setBrochure] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [course_status, setCourseStatus] = useState('Draft');
    const [course_materials, setCourseMaterials] = useState([{ title: '', type: 'Document', url: '' }]);

    const ALL_CATEGORIES = [
        "Full Stack Development",
        "App Development",
        "Web Development",
        "Digital Marketing",
        "Professional Skills",
        "Design",
        "Data Science",
    ];


    useEffect(() => {
        if (isEditMode && courseData) {
            setId(courseData.id || '');
            setHeading(courseData.heading);
            setTitle(courseData.title || '');
setCategory(
      Array.isArray(courseData.category)
        ? courseData.category
        : courseData.category?.split(",") || []
    );
            setFee(courseData.fee?.toString() || '');
            setDiscountType(courseData.discount_type || 'amount');
            setDiscount(courseData.discount?.toString() || '');
            setMode(courseData.mode || 'Offline');
            setDescription(courseData.description || '');
            setDuration(courseData.duration?.toString() || '');
            setCourseStatus(courseData.course_status || 'Draft');
            setCourseMaterials(courseData.course_materials);

            //setCourseMaterials(courseData.course_materials > 0 ? Array(courseData.course_materials).fill({ title: 'Existing Material', type: 'Document', url: '' }) : [{ title: '', type: 'Document', url: '' }]);
            setBrochure('');

        } else {
            setId('');
            setHeading('');
            setTitle('');
            setCategory('');
            setFee('');
            setDiscountType('amount');
            setDiscount('');
            setMode('Offline');
            setBrochure('');
            setDescription('');
            setDuration('');
            setCourseStatus('Draft');
            setCourseMaterials([{ title: '', type: 'Document', url: '' }]);

        }

    }, [courseData, isEditMode, isOpen]);

    const handleBrochureUpload = (e) => {

        if (e.target.files && e.target.files[0]) {

            setBrochure(e.target.files[0].name);

        }

    };

    const handleAddMaterial = () => setCourseMaterials([...course_materials, { title: '', type: 'Document', url: '' }]);
    const handleRemoveMaterial = (index) => setCourseMaterials(course_materials.filter((_, i) => i !== index));
    const handleMaterialChange = (index, field, value) => {
        const newMaterials = [...course_materials];
        newMaterials[index][field] = value;
        setCourseMaterials(newMaterials);
    };

    const handleSubmit = async () => {
        if (!title.trim() || !category) {
            alert("Please fill in the course title and category.");
            return;
        }

        const coursePayload = {
            id,
            title,
            heading,
            category: category.join(","),
            mode,
            description,
            duration: Number(duration) || 0,
            diff_level: courseData?.diff_level || 'beginner',
            fee: Number(fee) || 0,
            discount_type,
            discount: Number(discount) || 0,
            brochure,
            course_status,
            course_materials
            //materials: materials.length,
        };

        //console.log('coursePayload',coursePayload);
        //console.log('coursesData', coursesData);
        //onClose();

        let coursesData;
        if (isEditMode) {
            coursesData = await API.post("/content/course-update", coursePayload);
            //onUpdateCourse({ ...coursePayload, index: courseData.index });
        } else {
            coursesData = await API.post("/content/course-entry", coursePayload);
            //onCreateCourse(coursePayload);
        }
        toast.success(coursesData.data.message);
        setTimeout(() => {
            window.location = '/admin/courses';
        }, 2000);
    };

    if (!isOpen) return null;

    return (

        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50  overflow-y-auto">
            <div className="bg-white rounded-2xl p-2 shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-y overflow-y-auto">

                {/* ## RESPONSIVE UPDATE ##: Reduced padding on small screens */}
                <div className="p-4 sm:p-6 border-b sticky top-0 bg-white z-10">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold text-gray-800">{isEditMode ? 'Edit Course' : 'Create New Course'}</h2>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon /></button>
                    </div>
                </div>
                 {/* ## RESPONSIVE UPDATE ##: Reduced padding on small screens */}
                <div className="p-4 sm:p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Course Heading <span className="text-red-500">*</span></label><input type="text" value={heading} onChange={(e) => setHeading(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" /></div>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Course Title <span className="text-red-500">*</span></label><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" /></div>
                        <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Categories
                        </label>

                        <div className="grid grid-cols-2 gap-2">
                            {ALL_CATEGORIES.map((cat) => (
                            <label key={cat} className="flex items-center gap-2">
                                <input
                                type="checkbox"
                                checked={category.includes(cat)}
                                onChange={() => {
                                    setCategory((prev) =>
                                    prev.includes(cat)
                                        ? prev.filter((c) => c !== cat)
                                        : [...prev, cat]
                                    );
                                }}
                                className="accent-orange-500"
                                />
                                <span>{cat}</span>
                            </label>
                            ))}
                        </div>
                        </div>

    <div><label className="block text-sm font-medium text-gray-700 mb-1">Mode</label><select value={mode} onChange={(e) => setMode(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"><option>Offline</option><option>Online</option><option>Hybrid</option></select></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative"><label className="block text-sm font-medium text-gray-700 mb-1">Course Fee</label><span className="absolute left-3 top-9 text-gray-500">₹</span><input type="number" placeholder="24,000" value={fee} onChange={e => setFee(e.target.value)} className="w-full border border-gray-300 rounded-lg pl-7 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" /></div>
                        <div className="relative"><label className="block text-sm font-medium text-gray-700 mb-1">Discount</label>

                        <select value={discount_type} onChange={(e) => setDiscountType(e.target.value)} className="w-30 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"><option>amount</option><option>perc</option></select>&nbsp;
                        <input type="number" value={discount} onChange={e => setDiscount(e.target.value)} className="w-30 border border-gray-300 rounded-lg pl-7 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" /></div>
                    </div>
                    {/*<div>
                        <label htmlFor="brochure-upload" className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                            <UploadIcon /><span className="text-sm font-medium">{brochure || 'Upload Brochure'}</span>
                        </label>
                        <input id="brochure-upload" type="file" onChange={handleBrochureUpload} className="hidden" />
                    </div>*/}

                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"></textarea></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Duration (weeks)</label><input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" /></div>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Status</label><select value={course_status} onChange={(e) => setCourseStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"><option>Draft</option><option>Internship</option><option>Published</option><option>Archived</option></select></div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2"><h3 className="text-md font-medium text-gray-800">Course Materials</h3><button onClick={handleAddMaterial} className="flex items-center gap-1 text-sm bg-orange-500 text-white px-3 py-1.5 rounded-lg hover:bg-orange-600"><PlusIcon className="h-4 w-4" /> Add</button></div>
                        <div className="space-y-3">
                            {console.log('course_materials',course_materials)}
                            {course_materials.map((material, index) => (
                                /* ## RESPONSIVE UPDATE ##: Changed grid to stack all items vertically on mobile/tablet, and switch to a multi-column grid on large screens (lg) only. */
                                <div key={index} className="grid grid-cols-1 lg:grid-cols-8 gap-3 items-center">
                                    <input type="text" placeholder="Title" value={material.title} onChange={e => handleMaterialChange(index, 'title', e.target.value)} className="lg:col-span-3 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" />
                                    <select value={material.type} onChange={e => handleMaterialChange(index, 'type', e.target.value)} className="lg:col-span-2 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500"><option>Document</option><option>Video</option><option>Assignment</option></select>
                                    <input type="url" placeholder="URL" value={material.url} onChange={e => handleMaterialChange(index, 'url', e.target.value)} className="lg:col-span-2 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500" />
                                    {/* ## RESPONSIVE UPDATE ##: Aligned button to the end of the row on mobile and center on large screens */}
                                    <button onClick={() => handleRemoveMaterial(index)} className="text-red-500 hover:text-red-700 justify-self-end lg:justify-self-center"><TrashIcon className="h-5 w-5"/></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* ## RESPONSIVE UPDATE ##: Reduced padding on small screens */}
                <div className="p-4 sm:p-6 bg-gray-50 border-t sticky bottom-0">
                    <div className="flex justify-end gap-3">
                        <button onClick={onClose} className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100">Cancel</button>
                        <button onClick={handleSubmit} className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                            {isEditMode ? 'Save Changes' : 'Create Course'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};



// =================================================================================
// Main Course Management Page Component
// =================================================================================
const Course = () => {
    const [courses, setCourses] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterLevel, setFilterLevel] = useState('');

    const fetchCourses = async () => {
        try {
            const coursesData = await API.post("/content/courses", {});
            setCourses(coursesData.data.data || []);
        } catch (error) {
            toast.error("Failed to fetch courses.");
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);


    // Handlers for Create/Edit Modal
    const handleOpenCreateModal = () => {
        setEditingCourse(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (course) => {
        setEditingCourse(course);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCourse(null);
    };

    // Handlers for Optimistic UI updates
    const handleUpdateCourseList = (updatedCourse) => {
        setCourses(prevCourses => 
            prevCourses.map(c => c.id === updatedCourse.id ? { ...c, ...updatedCourse } : c)
        );
    };

    const handleCreateCourseList = (newCourse) => {
        setCourses(prevCourses => [newCourse, ...prevCourses]);
    };

    // ## NEW: Simplified delete handler like in Projects page ##
    const handleDeleteCourse = async (courseId, courseTitle) => {
        const confirmMessage = `Are you sure you want to delete "${courseTitle}"? This action cannot be undone.`;
        if (window.confirm(confirmMessage)) {
            try {
                const response = await API.post("/content/course-update", { id: courseId, status: 2 });
                
                // Optimistically remove the course from the UI
                setCourses(prevCourses => prevCourses.filter(c => c.id !== courseId));
                
                toast.success(response.data.message || "Course deleted successfully!");
            } catch (error) {
                console.error("Failed to delete course:", error);
                toast.error("Could not delete course. Please try again.");
            }
        }
    };
     
    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === '' || course.category === filterCategory;
        const matchesStatus = filterStatus === '' || course.course_status === filterStatus;
        const matchesLevel = filterLevel === '' || course.diff_level === filterLevel;
        return matchesSearch && matchesCategory && matchesStatus && matchesLevel;
    });

    const publishedCount = courses.filter(c => c.course_status === 'Published').length;
    const draftCount = courses.filter(c => c.course_status === 'Draft').length;
    const archivedCount = courses.filter(c => c.course_status === 'Archived').length;
    const stats = [
        { title: 'Total Courses', count: courses.length, icon: <BookIcon className="h-7 w-7"/>, color: 'orange' },
        { title: 'Published', count: publishedCount, icon: <CheckCircleIcon className="h-7 w-7"/>, color: 'blue' },
        { title: 'Drafts', count: draftCount, icon: <PencilIcon className="h-6 w-6"/>, color: 'purple' },
        { title: 'Archived', count: archivedCount, icon: <TrashIcon className="h-6 w-6"/>, color: 'red' },
        { title: 'Internship', count: archivedCount, icon: <TrashIcon className="h-6 w-6"/>, color: 'pink' }
    ];

    return (
        <>
            <CourseFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onCreateCourse={handleCreateCourseList}
                onUpdateCourse={handleUpdateCourseList}
                courseData={editingCourse}
            />
           
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="bg-slate-50 min-h-screen p-4 md:p-8">
                <header className="flex flex-col text-center sm:text-left sm:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Course Management</h1>
                        <p className="text-gray-600 mt-1">Create and manage training courses and content</p>
                    </div>
                    <button onClick={handleOpenCreateModal} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-5 rounded-lg flex items-center gap-2 transition-colors duration-300 w-full sm:w-auto justify-center"><PlusIcon />Create Course</button>
                </header>
                
                <motion.section 
                    initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} 
                    className="grid grid-cols-1 p-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                >
                    {stats.map(stat => (
                        <motion.div key={stat.title} variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
                            <StatCard {...stat} />
                        </motion.div>
                    ))}
                </motion.section>

                <main className="bg-white p-6 rounded-xl shadow-sm mb-8">
                    <section className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="relative w-full p-1 md:w-auto lg:w-1/3">
                            <input 
                                type="text" 
                                placeholder="Search courses..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full border border-gray-300 pl-10 pr-4 py-2 rounded-lg bg-white transition focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                        </div>
                        <div className="border-gray-300 border rounded-lg p-1">
                            <div className='flex items-center justify-center md:justify-end gap-2 flex-wrap'>
                                <FilterIcon />
                                <FilterDropdown defaultValue="All Categories" options={['Web Development', 'Full Stack Development','Data Science', 'Digital Marketing', 'Design', 'Professional Skills']} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} />
                                <FilterDropdown defaultValue="All Status" options={['Published', 'Draft', 'Archived']} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} />
                                <FilterDropdown defaultValue="All Levels" options={['beginner', 'intermediate', 'advanced']} value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)} />
                            </div>
                        </div>
                    </section>
                </main>

                <motion.main layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredCourses.map((course) => (
                            <CourseCard
                                key={course.id}
                                {...course}
                                onEdit={() => handleOpenEditModal(course)}
                                onDelete={() => handleDeleteCourse(course.id, course.title)} // MODIFIED
                            />
                        ))}
                    </AnimatePresence>
                </motion.main>
            </motion.div>
        </>
    );
};

export default Course;