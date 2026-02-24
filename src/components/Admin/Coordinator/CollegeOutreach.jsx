
import React, { useState, useEffect, useContext } from "react";
import { FiMail, FiPhone, FiEdit2, FiTrash2, FiEye, FiX, FiSearch, FiFilter, FiCheckCircle, FiClock, FiPlusCircle } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";
import { LuCalendarDays } from "react-icons/lu";
import API from "../../../api";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from "../../../context/AuthContext";

const CollegeOutreach = () => {
  const [activeTab, setActiveTab] = useState("visits");
  const location = useLocation();
  const navigate = useNavigate();
  const { sessUserData } = useContext(AuthContext);

  const [showVisitForm, setShowVisitForm] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [isEditingLead, setIsEditingLead] = useState(false);
  const [currentLeadId, setCurrentLeadId] = useState(null);

  const [collegeVisits, setCollegeVisits] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentLeads, setStudentLeads] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [leadStatusFilter, setLeadStatusFilter] = useState("All");

  const [showOutcomeModal, setShowOutcomeModal] = useState(false);
  const [selectedStudentCounselling, setSelectedStudentCounselling] = useState(null);
  const [loadingCounselling, setLoadingCounselling] = useState(false);

  const [showTimeline, setShowTimeline] = useState(false);
  const [selectedLeadTimeline, setSelectedLeadTimeline] = useState(null);

  const sessData = JSON.parse(sessionStorage.userData || "{}");

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  useEffect(() => {
    setCollegeVisits(sessData.college_visits || []);
    fetchCourses();
    fetchLeads();
  }, []);

  useEffect(() => {
    setSearchQuery("");
    setStatusFilter("All");
    setLeadStatusFilter("All");
  }, [activeTab]);

  async function fetchCourses() {
    try {
      const coursesData = await API.post("/content/courses", {});
      setCourses(coursesData.data.data);
    } catch {
      toast.error("Failed to fetch courses.");
    }
  }

  async function fetchLeads() {
    try {
      const leadsData = await API.post("/auth/getLeads", { user_id: sessData.id });
      let allLeads = [];
      for (let index = 0; index < leadsData.data.data.length; index++) {
        const element = leadsData.data.data[index];
        if (element.status && element.status === 2) continue;

        allLeads.push({
          lead_id: element.id,
          student_id: element.student_id,
          fullname: element.users.fullname,
          contact_number: element.users.contact_number,
          email: element.users.email,
          university: element.users.university,
          course_id: element.users.course_id,
          course_title: element.users.courses?.title || "N/A",
          graduation_year: element.users.graduation_year,
          program_lang: element.users.program_lang,
          lead_type: element.lead_type,
          lead_source: element.lead_source,
          lead_details: element.lead_details,
          lead_status: element.lead_status || "WARM", 
          lead_date: element.lead_date ? new Date(element.lead_date).toISOString().substring(0, 10) : '',
          activities: element.users.activity_logs || []
        });
      }
      setStudentLeads(allLeads);
    } catch {
      toast.error("Failed to fetch leads.");
    }
  }

  const filteredLeads = studentLeads.filter((lead) => {
    const matchesSearch = 
      lead.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = statusFilter === "All" || lead.lead_type === statusFilter;
    const matchesStatus = leadStatusFilter === "All" || lead.lead_status === leadStatusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredVisits = collegeVisits.filter((visit) => {
    const collegeName = (visit.college_name || visit.college || "").toLowerCase();
    const contactPerson = (visit.contact_person || "").toLowerCase();
    const matchesSearch = collegeName.includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || contactPerson.includes(statusFilter.toLowerCase());
    return matchesSearch && matchesStatus;
  });

  const uniqueContacts = [...new Set(collegeVisits.map(v => v.contact_person))].filter(Boolean);

  const handleViewOutcome = async (e, studentId) => {
    e.stopPropagation();
    setLoadingCounselling(true);
    setShowOutcomeModal(true);
    try {
      const res = await API.post("/auth/counselling-list", {});
      if (res.data.status) {
        const studentSession = res.data.data.find(s => s.student_id === studentId);
        setSelectedStudentCounselling(studentSession || "No Data");
      }
    } catch (error) {
      toast.error("Error fetching counselling details.");
    } finally {
      setLoadingCounselling(false);
    }
  };

  const [visitForm, setVisitForm] = useState({ college_name: "", visit_date: "", contact_person: "", email: "", phone: "", visit_notes: "" });
  const [leadForm, setLeadForm] = useState({ 
    fullname: "", 
    contact_number: "", 
    email: "", 
    university: "", 
    graduation_year: "", 
    program_lang: "", 
    course_id: "", 
    lead_type: "Interested", 
    lead_source: "", 
    lead_details: "", 
    lead_status: "WARM",
    lead_date: "" 
  });

  const handleChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "visit") {
      setVisitForm({ ...visitForm, [name]: value });
    } else {
      setLeadForm({ ...leadForm, [name]: value });
    }
  };

  const resetLeadForm = () => {
    setLeadForm({ 
        fullname: "", 
        contact_number: "", 
        email: "", 
        university: "", 
        graduation_year: "", 
        program_lang: "", 
        course_id: "", 
        lead_type: "Interested", 
        lead_source: "", 
        lead_details: "", 
        lead_status: "WARM",
        lead_date: "" 
    });
    setIsEditingLead(false);
    setCurrentLeadId(null);
  };

  const handleLeadTimelineClick = async (e, lead) => {
    e.stopPropagation(); // Stops row click if any
    try {
        const res = await API.post("/auth/get-activity-timeline", { user_id: lead.student_id });
        if (res.data.status) {
            setSelectedLeadTimeline({ ...lead, activities: res.data.data });
            setShowTimeline(true);
        }
    } catch (error) {
        toast.error("Failed to load timeline history.");
    }
  };

  const handleEditClick = (e, lead) => {
    e.stopPropagation();
    setIsEditingLead(true);
    setCurrentLeadId(lead.lead_id);
    setLeadForm({ ...lead, lead_date: lead.lead_date ? new Date(lead.lead_date).toISOString().substring(0, 10) : '' });
    setShowLeadForm(true);
  };

  const handleDeleteClick = async (e, leadId) => {
    e.stopPropagation();
    const leadToDelete = studentLeads.find(l => l.lead_id === leadId);
    if (window.confirm("Are you sure you want to delete this student lead?")) {
      try {
        const res = await API.post("/auth/deleteLead", { lead_id: leadId });
      } catch (error) { toast.error("An error occurred."); }
    }
  };

  const handleVisitSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...visitForm, user_id: sessData.id, visit_date: visitForm.visit_date ? new Date(visitForm.visit_date).toISOString() : null };
      const res = await API.post("/auth/college-visit-entry", payload);
      if (res.data.status) {
        toast.success(res.data.message);
        setShowVisitForm(false);
      }
    } catch (error) { console.log(error); }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    try {

      
      const courseIdValue = leadForm.course_id ? parseInt(leadForm.course_id) : null;
      const selectedCourse = courses.find(c => c.id === courseIdValue);
        const courseTitle = selectedCourse ? selectedCourse.title : "";
       
      const payloadUser = { ...leadForm, course_id: courseIdValue, declaration: 1,  interest_in: courseTitle , specialization:leadForm.program_lang};
   
      let studentId = null;

      if (isEditingLead) {
        await API.post("/auth/update-user", { ...payloadUser, id: leadForm.student_id });
        studentId = leadForm.student_id;
      } else {
        const resUser = await API.post("/auth/register", payloadUser);
        if (resUser.data.status) {
          studentId = resUser.data.data.id;
        } else {
          toast.warning(resUser.data.message);
          return;
        }
      }

      const payloadLead = {
        student_id: studentId,
        lead_source: leadForm.lead_source,
        lead_type: leadForm.lead_type,
        lead_status: leadForm.lead_status,
        lead_details: leadForm.lead_details,
        lead_date: leadForm.lead_date ? new Date(leadForm.lead_date).toISOString() : null,
        created_by: sessData.id
      };

      const resLead = isEditingLead
        ? await API.post("/auth/updateLead", { ...payloadLead, lead_id: currentLeadId })
        : await API.post("/auth/lead-entry", payloadLead);

    if (resLead.data.status) {
      // handleLeadSubmit function ke andar activity log wala section aise update karein:
try {
  let activityType = "LEAD_UPDATE"; // Default
  let description = `Lead info updated for ${leadForm.fullname}.`;

  if (!isEditingLead) {
    activityType = "LEAD_GEN";
    description = `New lead created for ${leadForm.fullname} via ${leadForm.lead_source}.`;
  } 
  else if (leadForm.lead_type === "Not Interested") {
    activityType = "LEAD_NOT_INTERESTED"; // Matches your DB activity_types table
    description = `Student marked as Not Interested by Coordinator.`;
  }
  // COUNSELLING ASSIGNED: Jab stage 'Counsellor' par set ki jaye
  else if (leadForm.lead_type === "Counsellor") {
    activityType = "LEAD_COUNSELLING_ASSIGNED";
    description = "Student moved to Counselling stage. Waiting for counsellor feedback.";
  }
  // COUNSELLING COMPLETE: Agar aapke paas koi 'Closed' ya 'Enrolled' jaisa status hai
  // Maan lijiye lead_status 'HOT' hone par hum ise complete maante hain ya status filter se:
  else if (leadForm.lead_status === "HOT" && leadForm.lead_type === "Counsellor") {
    activityType = "LEAD_COUNSELLING_COMPLETE";
    description = "Counselling process completed. Student is highly interested (HOT).";
  }
  else if (leadForm.lead_type === "Follow-up") {
    activityType = "LEAD_FOLLOWUP";
    description = `Lead moved to Follow-up. Status: ${leadForm.lead_status}.`;
  }

  await API.post("/auth/activity-logs", {
    user_id: studentId,
    typeName: activityType,
    performed_by: sessData.id,
    description: description,
    lead_status: leadForm.lead_status
  });
} catch (logErr) {
  console.error("Activity Log Error:", logErr);
}

  toast.success(resLead.data.message);
  await fetchLeads();
  setShowLeadForm(false);
  resetLeadForm();
}
    } catch (error) {
      toast.error("An error occurred while saving lead.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center md:text-left">College Outreach</h1>
            <p className="text-gray-600 text-center md:text-left text-sm md:text-base">Track visits and manage student leads</p>
          </div>
          <button
            onClick={() => {
              if (activeTab === "visits") setShowVisitForm(!showVisitForm);
              else { setShowLeadForm(!showLeadForm); resetLeadForm(); }
            }}
            className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow transition-all"
          >
            <AiOutlinePlus /> {activeTab === "visits" ? "Log Visit" : "Add Lead"}
          </button>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setActiveTab("visits")} className={`flex-1 md:flex-none px-6 py-2 rounded-md font-medium transition-colors ${activeTab === "visits" ? "bg-orange-500 text-white" : "bg-white border text-gray-700 hover:bg-gray-50"}`}>College Visits</button>
          <button onClick={() => setActiveTab("leads")} className={`flex-1 md:flex-none px-6 py-2 rounded-md font-medium transition-colors ${activeTab === "leads" ? "bg-orange-500 text-white" : "bg-white border text-gray-700 hover:bg-gray-50"}`}>Student Leads</button>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="bg-white rounded-xl p-3 mb-6 shadow-sm flex flex-col lg:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full p-2">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder={activeTab === "visits" ? "Search by College Name..." : "Search leads by name or email..."}
              className="w-full border border-gray-300 py-2 px-2 pl-10 rounded-lg bg-white text-gray-600 transition focus:outline-none focus:ring-2 focus:ring-orange-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-48">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <select
                className="w-full pl-9 pr-8 py-2 border border-gray-300 rounded-lg appearance-none text-gray-700 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {activeTab === "visits" ? (
                  <>
                    <option value="All">All Contacts</option>
                    {uniqueContacts.map((contact, idx) => (
                      <option key={idx} value={contact}>{contact}</option>
                    ))}
                  </>
                ) : (
                  <>
                    <option value="All">All Stages</option>
                    <option value="Interested">Interested</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Counsellor">Counsellor</option>
                  </>
                )}
              </select>
            </div>

            {activeTab === "leads" && (
              <div className="relative w-full sm:w-48">
                <FiCheckCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <select
                  className="w-full pl-9 pr-8 py-2 border border-gray-300 rounded-lg appearance-none text-gray-700 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  value={leadStatusFilter}
                  onChange={(e) => setLeadStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="HOT">HOT</option>
                  <option value="WARM">WARM</option>
                  <option value="COLD">COLD</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* VISIT FORM */}
        {showVisitForm && activeTab === "visits" && (
          <form onSubmit={handleVisitSubmit} className="bg-white border rounded-xl p-4 md:p-6 mb-6 shadow-sm space-y-5">
            <h2 className="text-lg font-semibold border-b pb-2">Log College Visit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="college_name" value={visitForm.college_name} onChange={(e) => handleChange(e, "visit")} type="text" placeholder="College Name *" className="border p-2.5 rounded-lg w-full" required />
              <input name="visit_date" value={visitForm.visit_date} onChange={(e) => handleChange(e, "visit")} type="date" className="border p-2.5 rounded-lg w-full" required />
              <input name="contact_person" value={visitForm.contact_person} onChange={(e) => handleChange(e, "visit")} type="text" placeholder="Contact Person *" className="border p-2.5 rounded-lg w-full" required />
              <input name="phone" value={visitForm.phone} onChange={(e) => handleChange(e, "visit")} type="text" placeholder="Phone Number *" className="border p-2.5 rounded-lg w-full" required />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowVisitForm(false)} className="px-6 py-2 border rounded-lg">Cancel</button>
              <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-lg shadow">Save Visit</button>
            </div>
          </form>
        )}

        {/* LEAD FORM */}
        {showLeadForm && activeTab === "leads" && (
          <form onSubmit={handleLeadSubmit} className="bg-white border rounded-xl p-4 md:p-6 mb-6 shadow-sm space-y-5">
            <h2 className="text-lg font-semibold border-b pb-2">{isEditingLead ? "Edit Student Lead" : "Add Student Lead"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="fullname" value={leadForm.fullname} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="Full Name *" className="border p-2.5 rounded-lg w-full" required />
              <input name="contact_number" value={leadForm.contact_number} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="Phone Number *" className="border p-2.5 rounded-lg w-full" required />
              <input name="email" value={leadForm.email} onChange={(e) => handleChange(e, "lead")} type="email" placeholder="Email" className="border p-2.5 rounded-lg w-full" />
              <input name="university" value={leadForm.university} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="College/University" className="border p-2.5 rounded-lg w-full" />
              <input name="graduation_year" value={leadForm.graduation_year} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="Semester/Year" className="border p-2.5 rounded-lg w-full" />
              <input name="program_lang" value={leadForm.program_lang} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="Skills (e.g. React, Python)" className="border p-2.5 rounded-lg w-full" />
              
              <select name="course_id" value={leadForm.course_id} className="border p-2.5 rounded-lg w-full" onChange={(e) => handleChange(e, "lead")}>
                <option value="">Select a Course</option>
                {courses.map((c) => (<option key={c.id} value={c.id}>{c.title}</option>))}
              </select>

              <select name="lead_type" value={leadForm.lead_type} onChange={(e) => handleChange(e, "lead")} className="border p-2.5 rounded-lg w-full">
                <option value="Interested">Interested</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Counsellor">Counsellor</option>
               <option value="Not Interested">Not Interested</option>
              </select>

              <select name="lead_status" value={leadForm.lead_status} onChange={(e) => handleChange(e, "lead")} className="border p-2.5 rounded-lg w-full">
                <option value="HOT">Hot</option>
                <option value="WARM">Warm</option>
                <option value="COLD">Cold</option>
              </select>
              <input name="lead_source" value={leadForm.lead_source} onChange={(e) => handleChange(e, "lead")} type="text" placeholder="Lead Source (e.g. College Visit)" className="border p-2.5 rounded-lg w-full" />
              <input name="lead_date" value={leadForm.lead_date} onChange={(e) => handleChange(e, "lead")} type="date" className="border p-2.5 rounded-lg w-full" />
            </div>

            <textarea 
               name="lead_details" 
               value={leadForm.lead_details} 
               onChange={(e) => handleChange(e, "lead")} 
               placeholder="Lead Details..." 
               rows="3" 
               className="border p-2.5 rounded-lg w-full"
            ></textarea>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
              <button type="button" onClick={() => { setShowLeadForm(false); resetLeadForm(); }} className="w-full sm:w-auto px-6 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button type="submit" className="w-full sm:w-auto px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 shadow">{isEditingLead ? "Save Changes" : "Add Lead"}</button>
            </div>
          </form>
        )}

        {activeTab === "visits" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredVisits?.map((v, i) => (
              <div key={i} className="bg-white border rounded-xl shadow-sm p-5 hover:shadow-md transition-all group">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">{v.college_name || v.college}</h3>
                <div className="flex items-center text-gray-500 gap-2 text-sm mt-1 mb-4"><LuCalendarDays className="text-orange-500" /><span>{new Date(v.visit_date).toLocaleDateString()}</span></div>
                <div className="space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2 text-gray-700"><span>👩‍🏫</span> {v.contact_person}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-2"><FiPhone className="text-gray-400" /> {v.phone}</p>
                </div>
              </div>
            ))}
            {filteredVisits.length === 0 && <div className="col-span-full p-12 text-center text-gray-400 border-2 border-dashed rounded-xl bg-gray-50">No college visits found.</div>}
          </div>
        ) : (
          <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Student Name</th>
                    <th className="px-6 py-4">Contact Info</th>
                    <th className="px-6 py-4">University</th>
                    <th className="px-6 py-4">Stage</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Outcome</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLeads.map((lead, i) => (
                    <tr key={i} className="hover:bg-orange-50/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-800">{lead.fullname}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2 mb-1"><FiPhone size={12} className="text-gray-400" /> {lead.contact_number}</div>
                        <div className="flex items-center gap-2"><FiMail size={12} className="text-gray-400" /> {lead.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.university || "N/A"}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          lead.lead_type === "Interested" ? "bg-blue-100 text-blue-600" : 
                         lead.lead_type === "Follow-up" ? "bg-orange-100 text-orange-600" : 
                         lead.lead_type === "Counsellor" ? "bg-green-100 text-green-600" : 
                         lead.lead_type === "Not Interested" ? "bg-red-100 text-red-600" : // Color for Not Interested
                          "bg-gray-100 text-gray-600" // Default fallback
                        }`}>
                           {lead.lead_type}
                     </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold capitalize ${
                          lead.lead_status === "HOT" ? "bg-red-50 text-red-600 border-red-200" : 
                          lead.lead_status === "WARM" ? "bg-orange-50 text-orange-600 border-orange-200" : 
                          "bg-gray-50 text-gray-600 border-gray-200"
                        }`}>
                          {lead.lead_status.toLowerCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {lead.lead_type === "Counsellor" && (
                          <button
                            onClick={(e) => handleViewOutcome(e, lead.student_id)}
                            className="outcome-btn flex items-center gap-1.5 text-xs bg-white hover:bg-gray-800 hover:text-white text-gray-700 px-3 py-1.5 rounded-lg border shadow-sm"
                          >
                            <FiEye size={14} /> View Outcome
                          </button>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-4">
                          <button title="View Timeline Logs" className="lead-action-icon text-gray-400 hover:text-orange-600 transition-colors" onClick={(e) => handleLeadTimelineClick(e, lead)}><FiClock size={18} /></button>
                          <button title="Edit Lead" className="lead-action-icon text-gray-400 hover:text-blue-600 transition-colors" onClick={(e) => handleEditClick(e, lead)}><FiEdit2 size={18} /></button>
                          <button title="Delete Lead" className="lead-action-icon text-gray-400 hover:text-red-600 transition-colors" onClick={(e) => handleDeleteClick(e, lead.lead_id)}><FiTrash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredLeads.length === 0 && <div className="p-12 text-center text-gray-400 bg-gray-50">No leads found.</div>}
            </div>
          </div>
        )}

        {showTimeline && selectedLeadTimeline && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowTimeline(false)}></div>
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto">
              <div className="p-6 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedLeadTimeline.fullname}</h3>
                  <p className="text-sm text-gray-500">Activity Timeline</p>
                </div>
                <button onClick={() => setShowTimeline(false)} className="p-2 hover:bg-gray-100 rounded-full"><FiX size={24} /></button>
              </div>

              <div className="p-8">
                {selectedLeadTimeline.activities && selectedLeadTimeline.activities.length > 0 ? (
                  <div className="relative border-l-2 border-orange-200 ml-3 space-y-8">
                    {selectedLeadTimeline.activities.map((act, idx) => (
                      <div key={idx} className="relative pl-8">
                       <div className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-sm ${
                           act.activity_type === 'LEAD_COUNSELLING_COMPLETE' ? 'bg-green-600' : 
                             act.activity_type === 'LEAD_COUNSELLING_ASSIGNED' ? 'bg-purple-500' :
                              act.activity_type === 'LEAD_GEN' ? 'bg-blue-500' : 
                           act.activity_type === 'LEAD_CONVERT' ? ' bg-orange-500' : 
                          act.activity_type === 'LEAD_FOLLOWUP' ? 'bg-red-500' : 
                          act.activity_type === 'LEAD_NOT_INTERESTED' ? 'bg-gray-500' : // Add this color
                               act.activity_type === 'LEAD_CANCELLED' ? 'bg-red-500' : 'bg-orange-400'
                            }`}></div>
                        
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                          <div className="flex justify-between items-start mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                           act.activity_type === 'LEAD_COUNSELLING_COMPLETE' ? 'text-green-600 bg-green-50' : 
                           act.activity_type === 'LEAD_COUNSELLING_ASSIGNED' ? 'text-purple-600 bg-purple-50' : 
                             act.activity_type === 'LEAD_GEN' ? 'text-blue-600 bg-blue-50' : 
                          act.activity_type === 'LEAD_CONVERT' ? 'text-orange-600 bg-orange-50' : 
                          act.activity_type === 'LEAD_NOT_INTERESTED' ? 'text-gray-600 bg-gray-100' :
                          act.activity_type === 'LEAD_FOLLOWUP' ? 'text-red-600 bg-red-50' : 
                       'text-gray-500 bg-gray-100' // Default color agar koi match na kare
                               }`}>
                         {act.activity_type?.replace(/_/g, ' ')}
                          </span>
                            <span className="text-[10px] text-gray-400 flex items-center gap-1">
                              <FiClock size={10} /> {new Date(act.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 font-medium">{act.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 text-gray-400 italic">
                    <FiClock size={40} className="mx-auto mb-4 opacity-20" />
                    No activity logs found for this lead.
                  </div>
                )}
              </div>
              
              <div className="p-6 border-t mt-auto">
                <button 
                  onClick={() => navigate("/admin/coordinator/followups", { state: { studentLeadId: selectedLeadTimeline.lead_id, studentFullname: selectedLeadTimeline.fullname } })}
                  className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-black transition-colors"
                >
                  Go to Follow-ups
                </button>
              </div>
            </div>
          </div>
        )}

        {showOutcomeModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b">
                <h3 className="text-xl font-bold text-gray-800">Counselling Outcome</h3>
                <button onClick={() => setShowOutcomeModal(false)} className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"><FiX size={24} /></button>
              </div>

              <div className="p-6">
                {loadingCounselling ? (
                  <div className="py-12 flex flex-col items-center gap-3 text-gray-400">
                     <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                     <p>Fetching details...</p>
                  </div>
                ) : selectedStudentCounselling === "No Data" ? (
                  <div className="py-10 text-center text-gray-500 italic">No counselling records found for this student.</div>
                ) : selectedStudentCounselling ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                      <div><p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Counsellor</p><p className="font-semibold text-gray-800">{selectedStudentCounselling.counsellor_name}</p></div>
                      <div><p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Status</p>
                        <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-md border border-blue-100 font-medium">
                            {selectedStudentCounselling.counselling_status === "1" ? "Active" : "Completed"}
                        </span>
                      </div>
                      <div><p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Date</p><p className="font-semibold text-gray-800">{new Date(selectedStudentCounselling.date).toLocaleDateString()}</p></div>
                      <div><p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Time</p><p className="font-semibold text-gray-800">{selectedStudentCounselling.time?.split('T')[1]?.substring(0, 5) || "N/A"}</p></div>
                    </div>
                    <div className="pt-4 border-t">
                       <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-2">Counsellor Feedback</p>
                       <div className="bg-gray-50 p-4 rounded-xl text-sm text-gray-700 italic border border-gray-100 leading-relaxed">
                         "{selectedStudentCounselling.notes || "No notes provided."}"
                       </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="p-4 bg-gray-50 border-t flex justify-end">
                <button onClick={() => setShowOutcomeModal(false)} className="w-full sm:w-auto px-8 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-black transition-colors shadow-lg">Close Details</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollegeOutreach;