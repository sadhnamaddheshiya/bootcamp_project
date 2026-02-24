import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import API from "../../../api";
import { toast } from "react-toastify";
import { FaUserTie, FaUsers } from "react-icons/fa";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const CloseIcon = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ================= TEAM FORM MODAL (CREATE) ================= */

const TeamFormModal = ({ isOpen, onClose, projectId, onTeamCreated, students }) => {
  const [teamName, setTeamName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [leaderId, setLeaderId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTeamName('');
      setSelectedMembers([]);
      setLeaderId('');
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!teamName || selectedMembers.length === 0 || !leaderId) return toast.error("Fill all details");
    try {
      const res = await API.post("/project/createTeam", {
        team_name: teamName,
        project_id: projectId,
        member_ids: selectedMembers.join(','),
        leader_id: leaderId,
        created_by: leaderId
      });
      if (res.data.status) {
        toast.success("Team Created!");
        onTeamCreated();
        onClose();
      }
    } catch (e) { toast.error("Error creating team"); }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">Create Project Team</h2>
              <button onClick={onClose}><CloseIcon /></button>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Team Name" className="w-full border p-2 rounded" value={teamName} onChange={e => setTeamName(e.target.value)} />
              <div className="border p-2 rounded max-h-40 overflow-y-auto">
                <p className="text-sm font-bold mb-2">Select Members (Assigned to you):</p>
                {students.map(s => (
                  <label key={s.id} className="flex gap-2 text-sm mb-1">
                    <input type="checkbox" checked={selectedMembers.includes(s.id)}
                      onChange={e => e.target.checked ? setSelectedMembers([...selectedMembers, s.id]) : setSelectedMembers(selectedMembers.filter(id => id !== s.id))} />
                    {s.fullname}
                  </label>
                ))}
              </div>
              <select className="w-full border p-2 rounded" value={leaderId} onChange={e => setLeaderId(e.target.value)}>
                <option value="">Select Team Lead</option>
                {students.filter(s => selectedMembers.includes(s.id)).map(s => <option key={s.id} value={s.id}>{s.fullname}</option>)}
              </select>
              <button onClick={handleSubmit} className="w-full bg-orange-500 text-white py-2 rounded font-bold">Create Team</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ================= DELETE CONFIRM MODAL ================= */

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-sm">
        <h3 className="text-lg font-bold mb-2">Delete Team</h3>
        <p className="text-sm text-gray-600 mb-4">Are you sure you want to delete this team?</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded">Delete</button>
        </div>
      </div>
    </div>
  );
};

/* ================= EDIT TEAM MODAL ================= */

/* ================= EDIT TEAM MODAL (FIXED) ================= */

const EditTeamModal = ({ isOpen, onClose, team, students, onUpdated }) => {
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([]); // This must remain an array
  const [leaderId, setLeaderId] = useState("");

  useEffect(() => {
    if (team) {
      setTeamName(team.team_name || "");
      
      // FIX: Ensure we extract an array of IDs from the team object
      // If team.members is an array of objects, we map them to get just the IDs
      const initialMembers = Array.isArray(team.members) 
        ? team.members.map(m => m.id) 
        : [];
      
      setMembers(initialMembers);
      setLeaderId(team.leader_id || "");
    }
  }, [team]);

  const handleUpdate = async () => {
  if (!teamName || members.length === 0 || !leaderId) {
    return toast.error("Please fill all details");
  }

  try {
    // Convert IDs to Numbers to ensure they match the leader_id type
    const numericMembers = members.map(id => Number(id));
    const numericLeaderId = Number(leaderId);

    const res = await API.post("/project/updateTeam", {
      id: team.id,
      team_name: teamName,
      member_ids: numericMembers, // Send as Array for the .includes() check
      leader_id: numericLeaderId
    });

    if (res.data.status) {
      toast.success("Team updated successfully");
      onUpdated();
      onClose();
    } else {
      toast.error(res.data.message || "Update failed");
    }
  } catch (error) {
    toast.error("Network error during update");
  }
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Edit Team</h2>
        
        <input
          className="w-full border p-2 rounded mb-3"
          value={teamName}
          onChange={e => setTeamName(e.target.value)}
          placeholder="Team Name"
        />

        <div className="border rounded p-2 max-h-40 overflow-y-auto mb-3">
          <p className="text-xs font-bold mb-2 text-gray-500">Select Members:</p>
          {students.map(s => (
            <label key={s.id} className="flex gap-2 text-sm mb-1 cursor-pointer">
              <input
                type="checkbox"
                // FIX: Ensure includes is called on an array
                checked={Array.isArray(members) && members.includes(s.id)}
                onChange={e => {
                  if (e.target.checked) {
                    setMembers(prev => [...prev, s.id]);
                  } else {
                    setMembers(prev => prev.filter(id => id !== s.id));
                  }
                }}
              />
              {s.fullname}
            </label>
          ))}
        </div>

        <select
          className="w-full border p-2 rounded mb-4"
          value={leaderId}
          onChange={e => setLeaderId(e.target.value)}
        >
          <option value="">Select Team Leader</option>
          {students
            .filter(s => Array.isArray(members) && members.includes(s.id))
            .map(s => (
              <option key={s.id} value={s.id}>
                {s.fullname}
              </option>
            ))}
        </select>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="border px-4 py-2 rounded hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MAIN COMPONENT ================= */

const PM_ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [teams, setTeams] = useState([]);
  const [students, setStudents] = useState([]); // Filtered list
  const [allUsers, setAllUsers] = useState([]); // For cross-referencing team members
  const [editTeam, setEditTeam] = useState(null);
  const [deleteTeamId, setDeleteTeamId] = useState(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  const userData = JSON.parse(sessionStorage.getItem("userData") || "{}");
  const roleId = userData.role_id;
  const loggedInUserId = userData.id;

  const basePath = roleId === 8 ? "/admin/pm" : "/admin";
  const backPath = roleId === 8 ? "/admin/pm/projects" : "/admin/projects";

  
  const fetchData = useCallback(async () => {
  try {
    // 1. Teeno API calls ek saath karein
    const [resUsers, resPM, resProjects] = await Promise.all([
      API.post("/auth/users", { step: 6 }),
      API.post("/auth/manage-pm"),
      API.post("/project/getProjects")
    ]);

    const usersList = resUsers.data.data || [];
    const pmMappings = resPM.data.data || [];
    const allProjects = resProjects.data.data || [];
    
    // 2. Current project ko find karein (taaki humein course aur category mil sake)
    const currentProject = allProjects.find(p => p.id === parseInt(projectId));
    setProject(currentProject);
    setAllUsers(usersList);

    if (currentProject) {
      // 3. MAIN FILTERING LOGIC
      const filteredStudents = usersList.filter(user => {
        // A. Check karein ki user student hai (Role ID 2)
        const isStudent = user.role_id === 2;

        // B. Check karein ki ye student aapko (PM ko) Admin ne assign kiya hai
        const isAssignedToMe = pmMappings.some(m => 
          Number(m.student_id) === Number(user.id) && 
          Number(m.pm_id) === Number(loggedInUserId)
        );

        // C. Match Course: Student ka course_id aur Project ka course_id same ho
        const matchesCourse = String(user.course_id) === String(currentProject.course_id);

        // D. Match Category: Student ki category aur Project ki category same ho
        const matchesCategory = user.course_category === currentProject.course_category;

        // Sirf wahi students bachenge jo charo conditions pass karenge
        return isStudent && isAssignedToMe && matchesCourse && matchesCategory;
      });

      setStudents(filteredStudents);
    }

    // 4. Teams fetch karne ka purana logic
    const resTeams = await API.post("/project/getTeams", { project_id: projectId });
    if (resTeams.data.status) {
      const formatted = resTeams.data.data.map(team => {
        const memberIds = team.member_ids ? team.member_ids.split(",").map(id => parseInt(id)) : [];
        const members = usersList.filter(s => memberIds.includes(s.id)).map(s => ({
          ...s,
          is_leader: s.id === team.leader_id
        }));
        return { ...team, members };
      });
      setTeams(formatted);
    }
  } catch (err) {
    toast.error("Data load karne mein dikkat aayi");
  }
}, [projectId, loggedInUserId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteTeam = async () => {
    try {
      const res = await API.post("/project/deleteTeam", { id: deleteTeamId });
      if (res.data.status) {
        toast.success("Team deleted");
        setDeleteTeamId(null);
        fetchData();
      }
    } catch { toast.error("Delete failed"); }
  };

  if (!project) return <div className="p-10">Loading...</div>;

  return (
    <div className="bg-slate-50 min-h-screen p-6">
      <TeamFormModal 
        isOpen={isTeamModalOpen} 
        onClose={() => setIsTeamModalOpen(false)} 
        projectId={projectId} 
        onTeamCreated={fetchData} 
        students={students} 
      />

      <header className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
        <div>
          <button onClick={() => navigate(backPath)} className="text-orange-500 font-medium mb-2">&larr; Back to Projects</button>
          <h1 className="text-3xl font-bold text-gray-800">{project.title}</h1>
        </div>
        <button onClick={() => setIsTeamModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow hover:bg-blue-700 transition">
          <FaUsers /> Manage Teams
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {teams.map(team => {
          const leader = team.members.find(m => m.is_leader);
          const members = team.members.filter(m => !m.is_leader);

          return (
            <div
              key={team.id}
              onClick={() => navigate(`${basePath}/projects/${projectId}/team/${team.id}`)}
              className="bg-white rounded-xl border hover:shadow-md cursor-pointer transition"
            >
              <div className="px-4 py-3 border-b font-semibold">{team.team_name}</div>

              {leader && (
                <div className="mx-4 mt-4 bg-yellow-100 rounded-lg p-3">
                  <p className="text-xs font-semibold flex items-center gap-1"><FaUserTie /> Team Leader</p>
                  <p className="text-sm font-medium">{leader.fullname}</p>
                  <p className="text-xs text-gray-600">{leader.email}</p>
                </div>
              )}

              <div className="px-4 py-4">
                <p className="text-xs text-gray-500 mb-2">{members.length} members</p>
                {members.map(m => (
                  <p key={m.id} className="text-sm">• {m.fullname}</p>
                ))}
              </div>

              <div className="px-4 py-3 border-t flex justify-between">
                <button
                  onClick={e => { e.stopPropagation(); setEditTeam(team); }}
                  className="flex items-center gap-1 text-sm border px-3 py-1 rounded"
                >
                  <FiEdit /> Edit
                </button>
                <button
                  onClick={e => { e.stopPropagation(); setDeleteTeamId(team.id); }}
                  className="flex items-center gap-1 text-sm border border-red-400 text-red-500 px-3 py-1 rounded"
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <EditTeamModal
        isOpen={!!editTeam}
        team={editTeam}
        students={students}
        onClose={() => setEditTeam(null)}
        onUpdated={fetchData}
      />

      <DeleteConfirmModal
        isOpen={!!deleteTeamId}
        onClose={() => setDeleteTeamId(null)}
        onConfirm={handleDeleteTeam}
      />
    </div>
  );
};

export default PM_ProjectDetails;