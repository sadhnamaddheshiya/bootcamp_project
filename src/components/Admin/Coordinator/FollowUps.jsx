import React, { useState, useEffect } from "react";
import { CalendarDays, CheckCircle, XCircle, Clock, Plus, ArrowLeft, Pencil, Trash2, CalendarClock, MessageSquareQuote } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from 'react-router-dom';

const FollowUps = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const studentLeadId = location.state?.studentLeadId;
  const studentFullname = location.state?.studentFullname;

  const [activeTab, setActiveTab] = useState("pending");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFollowUp, setSelectedFollowUp] = useState(null);
  const [studentLeads, setStudentLeads] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  
  const sessData = JSON.parse(sessionStorage.userData);

  const [leadFormData, setLeadFormData] = useState({
    lead_id: studentLeadId || "", 
    followup_type: "Webinar Attend",
    followup_date: "",
    notes: "",
    folloup_status: "pending",
    // Naye fields initialized
    next_followup_date: "",
    next_action_note: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLeadFormData({ ...leadFormData, [name]: value });
  };

  const fetchAllData = async () => {
    try {
      const followUpRes = await API.post("/auth/getFollowups", { user_id: sessData.id });
      const leadsRes = await API.post("/auth/getLeads", { user_id: sessData.id });
      
      if (followUpRes.data.status) {
        const activeFollowUps = followUpRes.data.data
          .filter(fu => fu.status === 1) 
          .map(fu => ({
            _id: fu.id,
            lead_id: fu.lead_id,
            student_id: fu.student_id,
            name: fu.leads?.users?.fullname || 'Unknown Student',
            phone: fu.leads?.users?.contact_number || 'N/A',
            type: fu.followup_type,
            date: fu.followup_date,
            notes: fu.notes,
            status: fu.folloup_status || 'pending',
            // API se naya data map ho raha hai
            next_date: fu.next_followup_date,
            next_note: fu.next_action_note
          }));
        setFollowUps(activeFollowUps);
      }

      if (leadsRes.data.status) {
        const leadsList = leadsRes.data.data.map(element => ({
          lead_id: element.id,
          student_id: element.student_id,
          fullname: element.users?.fullname || 'N/A',
          contact_number: element.users?.contact_number || 'N/A',
          email: element.users?.email || 'N/A',
        }));
        setStudentLeads(leadsList);
      }

    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Failed to fetch follow-up data.");
      setFollowUps([]);
    }
  };

  useEffect(() => {
    fetchAllData();
    if (studentLeadId) setActiveTab('all');
  }, [studentLeadId]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  const isUpdate = !!selectedFollowUp;
  const endpoint = isUpdate ? "/auth/update-followup" : "/auth/followup-entry";
  
  const currentLeadId = parseInt(leadFormData.lead_id);
  const currentLead = studentLeads.find(l => l.lead_id === currentLeadId);
  const targetStudentId = currentLead ? currentLead.student_id : null;

  const payload = {
    ...leadFormData,
    id: isUpdate ? selectedFollowUp._id : undefined,
    lead_id: currentLeadId,
    followup_date: leadFormData.followup_date ? new Date(leadFormData.followup_date).toISOString() : null, 
    next_followup_date: leadFormData.next_followup_date ? new Date(leadFormData.next_followup_date).toISOString() : null,
    created_by: sessData.id,
  };

  try {
    const res = await API.post(endpoint, payload);
    if(res.data.status) {
      try {
        // Detailed Description taiyar karna
        const actionText = isUpdate ? "Follow-up updated" : "New follow-up recorded";
        const interactionDetail = `Mode: ${leadFormData.followup_type}. Notes: ${leadFormData.notes || 'No notes'}`;
        const nextActionDetail = leadFormData.next_followup_date 
          ? ` | Next Follow-up: ${leadFormData.next_followup_date} (${leadFormData.next_action_note || 'N/A'})` 
          : "";

        await API.post("/auth/activity-logs", {
          user_id: targetStudentId,
          typeName: "LEAD_FOLLOWUP", 
          performed_by: sessData.id,
          // Yahan hum complete details bhej rahe hain
          description: `${actionText}. ${interactionDetail}${nextActionDetail}`
        });
      } catch (logErr) {
        console.error("Log API Error:", logErr);
      }

      toast.success(res.data.message);
      fetchAllData(); 
      setShowAddModal(false);
    }
  } catch (error) {
    toast.error("Operation failed.");
  }
};

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this follow-up?")) {
      try {
        const res = await API.post("/auth/delete-followup", { id });
        if (res.data.status) {
          toast.success("Follow-up deleted");
          fetchAllData();
        }
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  const openEditModal = (item) => {
    setSelectedFollowUp(item);
    setLeadFormData({
      lead_id: item.lead_id,
      followup_type: item.type,
      followup_date: item.date ? new Date(item.date).toISOString().split('T')[0] : "",
      notes: item.notes,
      folloup_status: item.status,
      // Edit mode mein data load ho raha hai
      next_followup_date: item.next_date ? new Date(item.next_date).toISOString().split('T')[0] : "",
      next_action_note: item.next_note || ""
    });
    setShowAddModal(true);
  };

  let filteredDataByStatus = followUps;
  if (activeTab !== "all") {
    filteredDataByStatus = followUps.filter((item) => item.status === activeTab);
  }
  
// Is filtering logic ko use karein
const filteredData = studentLeadId
  ? filteredDataByStatus.filter(item => String(item.lead_id) === String(studentLeadId)) 
  : filteredDataByStatus;

// Stats cards ke liye bhi same filtering apply karein
const statsData = studentLeadId 
  ? followUps.filter(item => String(item.lead_id) === String(studentLeadId))
  : followUps;

  return (
    <div className="p-4 md:p-6 min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
        <div className="max-w-full overflow-hidden">
          <h1 className="text-2xl md:text-3xl font-bold text-[#222] flex items-center gap-2 flex-wrap">
            {studentFullname && (
              <ArrowLeft 
                className="text-gray-500 cursor-pointer hover:text-orange-500 transition-colors"
                size={24}
                onClick={() => navigate('/admin/coordinator/college-outreach', { state: { activeTab: "leads" } })}
              />
            )}
            <span className="truncate">
              {studentFullname ? `Follow-Ups: ${studentFullname}` : "Follow-Ups"}
            </span>
          </h1>
          <p className="text-gray-500 text-sm md:text-base">Schedule and track student follow-ups</p>
        </div>

        <button
          onClick={() => {
            setSelectedFollowUp(null);
            setLeadFormData({ lead_id: studentLeadId || "", followup_type: "Webinar Attend", followup_date: "", notes: "", folloup_status: "pending", next_followup_date: "", next_action_note: "" });
            setShowAddModal(true);
          }}
          className="w-full lg:w-auto flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg shadow transition-all font-medium"
        >
          <Plus size={18} /> Schedule Follow-Up
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-xl shadow-sm flex justify-between items-center bg-white border border-gray-100">
          <div>
            <h3 className="text-gray-600 font-medium text-sm">Pending</h3>
            <p className="text-2xl font-bold mt-1 text-gray-800">{statsData.filter(f => f.status === "pending").length}</p>
          </div>
          <div className="p-2 bg-orange-50 rounded-lg"><Clock className="text-orange-500" size={24} /></div>
        </div>
        <div className="p-4 rounded-xl shadow-sm flex justify-between items-center bg-white border border-gray-100">
          <div>
            <h3 className="text-gray-600 font-medium text-sm">Completed</h3>
            <p className="text-2xl font-bold mt-1 text-gray-800">{statsData.filter(f => f.status === "completed").length}</p>
          </div>
          <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="text-green-500" size={24} /></div>
        </div>
        <div className="p-4 rounded-xl shadow-sm flex justify-between items-center bg-white border border-gray-100">
          <div>
            <h3 className="text-gray-600 font-medium text-sm">Cancelled</h3>
            <p className="text-2xl font-bold mt-1 text-gray-800">{statsData.filter(f => f.status === "cancelled").length}</p>
          </div>
          <div className="p-2 bg-red-50 rounded-lg"><XCircle className="text-red-500" size={24} /></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b mb-6 overflow-x-auto no-scrollbar scroll-smooth">
        {["pending","all" ,"completed" ].map((tab) => (
          <button
            key={tab}
            className={`px-5 py-2.5 rounded-t-lg capitalize whitespace-nowrap text-sm font-medium transition-colors ${activeTab === tab ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "all" ? "All Follow-Ups" : tab}
          </button>
        ))}
      </div>

      {/* Follow-Up List */}
      <div className="space-y-4">
        {filteredData.length > 0 ? ( 
            filteredData.map((item) => (
              <div
                key={item._id}
                className="bg-white p-4 md:p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-800 truncate">{item.type}</h3>
                    <p className="text-gray-500 text-sm italic mt-0.5 truncate">{item.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
                        item.status === "pending" ? "bg-orange-100 text-orange-700" : 
                        item.status === "completed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                    <div className="flex gap-1">
                        <button onClick={() => openEditModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                            <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(item._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                            <Trash2 size={16} />
                        </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-4 text-gray-600 bg-gray-50 w-fit px-3 py-1.5 rounded-lg border border-gray-100">
                  <CalendarDays className="text-orange-500" size={14} />
                  <p className="text-xs font-semibold">{new Date(item.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
                </div>
                
                <div className="mt-3 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3">
                  {item.notes || <span className="text-gray-400 italic">No notes provided.</span>}
                </div>

                {/* SHOWING NEXT ACTION IN LIST */}
                {item.next_date && (
                  <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-blue-700">
                      <CalendarClock size={14} />
                      <span className="text-xs font-bold uppercase">Next Action: {new Date(item.next_date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                    </div>
                    {item.next_note && (
                      <div className="flex gap-2 text-blue-600 text-xs italic ml-1">
                        <MessageSquareQuote size={12} className="shrink-0 mt-0.5" />
                        <p>{item.next_note}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
        ) : (
            <div className="bg-white p-10 rounded-xl shadow-sm border border-dashed border-gray-300 text-center text-gray-500">
                <Clock className="mx-auto mb-3 opacity-20" size={48} />
                <p>No {activeTab === 'all' ? '' : activeTab} follow-ups found.</p>
            </div>
        )}
      </div>

      {/* Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
            <div className="p-6">
              <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all">✕</button>
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                  {selectedFollowUp ? "Edit Follow-Up" : "Schedule Follow-Up"}
              </h2>
              
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Basic Student Info */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Student</label>
                  <div className="w-full bg-gray-100 border-none p-3 rounded-xl text-gray-700 font-semibold text-sm">
                     {selectedFollowUp ? selectedFollowUp.name : (studentFullname || "Select Lead")}
                  </div>
                </div>

                {/* Status and Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Current Status</label>
                    <select name="folloup_status" value={leadFormData.folloup_status} onChange={handleChange} className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 text-sm outline-none">
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Interaction Type</label>
                    <select name="followup_type" value={leadFormData.followup_type} onChange={handleChange} className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 text-sm outline-none">
                      <option>Webinar Attend</option>
                      <option>Office Visit</option>
                      <option>Call Back</option>
                    </select>
                  </div>
                </div>

                {/* Today's Discussion */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Interaction Date</label>
                    <input type="date" required name="followup_date" value={leadFormData.followup_date} onChange={handleChange} className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Discussion Notes</label>
                    <textarea name="notes" value={leadFormData.notes} onChange={handleChange} className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 text-sm outline-none resize-none" rows="2" placeholder="What did the student say?"></textarea>
                  </div>
                </div>

                {/* NEXT ACTION SECTION (NEW) */}
                <div className="pt-2 border-t border-dashed border-gray-200">
                  <h3 className="text-sm font-bold text-blue-600 mb-3 flex items-center gap-2">
                    <CalendarClock size={16} /> Future Planning
                  </h3>
                  <div className="space-y-4 bg-blue-50/30 p-3 rounded-xl border border-blue-50">
                    <div>
                      <label className="block text-[10px] font-bold text-blue-500 uppercase mb-1.5">Next Follow-up Date</label>
                      <input type="date" name="next_followup_date" value={leadFormData.next_followup_date} onChange={handleChange} className="w-full border-2 border-white p-3 rounded-xl focus:border-blue-300 text-sm outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-blue-500 uppercase mb-1.5">Next Action Note</label>
                      <textarea name="next_action_note" value={leadFormData.next_action_note} onChange={handleChange} className="w-full border-2 border-white p-3 rounded-xl focus:border-blue-300 text-sm outline-none resize-none" rows="2" placeholder="Example: Send brochure on WhatsApp"></textarea>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 border-2 border-gray-100 rounded-xl font-bold text-gray-500 text-sm">Cancel</button>
                  <button type="submit" className="flex-[2] px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold shadow-lg shadow-orange-200 text-sm">
                      {selectedFollowUp ? "Save Changes" : "Confirm Schedule"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FollowUps;