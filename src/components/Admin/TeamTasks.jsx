import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api';
import { toast } from "react-toastify";
import { FaUser } from "react-icons/fa";

const TeamTasks = () => {
  const { projectId, teamId } = useParams();
  const navigate = useNavigate();
  const userData = JSON.parse(sessionStorage.getItem("userData") || "{}");
  const roleId = userData.role_id;

  // 2. Dynamic Back Path set karein
  // Agar PM (8) hai toh PM wale details page par, warna Admin (1) wale par
  const backPath = roleId === 8 
    ? `/admin/pm/projects/${projectId}` 
    : `/admin/projects/${projectId}`;

  const [team, setTeam] = useState(null);
  const [students, setStudents] = useState([]);
  const [allTasks, setAllTasks] = useState([]);

  const loadData = useCallback(async () => {
    try {
      // Step 6 users fetch
      const resUsers = await API.post("/auth/users", { step: 6 });
      const resTeams = await API.post("/project/getTeams", { project_id: projectId });
      const currentTeam = resTeams.data.data.find(t => t.id === parseInt(teamId));

      if (currentTeam) {
        const memberIds = currentTeam.member_ids.split(',').map(id => parseInt(id.trim()));
        setStudents(resUsers.data.data.filter(s => memberIds.includes(s.id)));
        setTeam(currentTeam);
      }

      const resTasks = await API.post("/project/getTasks", {
        project_id: parseInt(projectId),
        team_id: parseInt(teamId)
      });
      if (resTasks.data.status) setAllTasks(resTasks.data.data);
    } catch {
      toast.error("Error loading data");
    }
  }, [projectId, teamId]);

  useEffect(() => { loadData(); }, [loadData]);

  return (
    <div className="p-6 min-h-screen">
      
      <header className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
        <div>
          <button onClick={() => navigate(backPath)} className="text-orange-500 font-medium mb-2">&larr; Back to Team</button>
          <h1 className="text-3xl font-bold text-gray-800">{team?.team_name}</h1>
          <p className="text-gray-500 text-sm">Team Task Board (View Only)</p>
        </div>
      </header>
      
      <div className="space-y-8">
        {students.map(member => {
          const memberTasks = allTasks.filter(t => t.student_id === member.id);
          return (
            <div key={member.id} className="bg-white rounded-2xl shadow border overflow-hidden">
              {/* Member Header - Assign Button Removed */}
              <div className="p-4 bg-orange-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-500 text-white p-2 rounded-xl">
                    <FaUser size={14} />
                  </div>
                  <span className="font-bold text-orange-900">
                    {member.fullname}
                  </span>
                </div>
                <span className="text-xs font-semibold text-orange-700 bg-orange-200/50 px-3 py-1 rounded-full">
                  {memberTasks.length} Tasks Assigned
                </span>
              </div>

              {/* Tasks Table - Action Column Removed */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-orange-50 text-orange-600 text-[11px] uppercase">
                    <tr>
                      <th className="px-6 py-3 text-left">Title</th>
                      <th className="px-6 py-3 text-left">Due Date</th>
                      <th className="px-6 py-3 text-left">Priority</th>
                      <th className="px-6 py-3 text-left">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {memberTasks.length ? memberTasks.map(task => (
                      <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-800">{task.title}</p>
                          {task.description && <p className="text-xs text-gray-500 truncate max-w-xs">{task.description}</p>}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {new Date(task.due_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider
                            ${task.priority === 'High' && 'bg-red-100 text-red-600'}
                            ${task.priority === 'Medium' && 'bg-orange-100 text-orange-700'}
                            ${task.priority === 'Low' && 'bg-green-100 text-green-600'}
                          `}>
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-blue-500 text-white px-2 py-1 rounded text-[10px] font-bold uppercase">
                            {task.stage}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="4" className="text-center py-10 text-gray-400 italic">
                          No tasks assigned to this member.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State when no students found */}
      {students.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border">
          <p className="text-gray-400">No members found in this team.</p>
        </div>
      )}
    </div>
  );
};

export default TeamTasks;
