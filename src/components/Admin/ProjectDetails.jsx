import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { toast } from "react-toastify";
import { FaUserTie, FaUsers } from "react-icons/fa";

/* ================= MAIN COMPONENT ================= */

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [teams, setTeams] = useState([]);

  const userData = JSON.parse(sessionStorage.getItem("userData") || "{}");
  const roleId = userData.role_id;
  const basePath = roleId === 8 ? "/admin/pm" : "/admin";
  const backPath = roleId === 8 ? "/admin/pm/projects" : "/admin/projects";
  const fetchData = useCallback(async () => {
    try {
      // Fetch users to map member details
      const resUsers = await API.post("/auth/users", { step: 6 });
      const studentsList = resUsers.data.data || [];

      // Fetch project details
      const resProjects = await API.post("/project/getProjects");
      setProject(
        resProjects.data.data.find(p => p.id === parseInt(projectId))
      );

      // Fetch teams for this specific project
      const resTeams = await API.post("/project/getTeams", {
        project_id: projectId
      });

      if (resTeams.data.status) {
        const formatted = resTeams.data.data.map(team => {
          const memberIds = team.member_ids
            ? team.member_ids.split(",").map(id => parseInt(id))
            : [];

          const members = studentsList
            .filter(s => memberIds.includes(s.id))
            .map(s => ({
              ...s,
              is_leader: s.id === team.leader_id
            }));

          return { ...team, members };
        });

        setTeams(formatted);
      }
    } catch {
      toast.error("Failed to load data");
    }
  }, [projectId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (!project) return <div className="p-10">Loading...</div>;

  return (
    <div className="bg-slate-50 min-h-screen p-6">
      
      {/* Header Section - Create Button Removed */}
      <header className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
        <div>
         <button 
            onClick={() => navigate(backPath)} 
            className="text-orange-500 font-medium mb-2 flex items-center gap-2"
          >
            &larr; Back to Projects
          </button>
          <h1 className="text-3xl font-bold text-gray-800">{project.title}</h1>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm border border-gray-100">
          <FaUsers className="text-blue-600" />
          <span className="font-semibold text-gray-700">{teams.length} Teams</span>
        </div>
      </header>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {teams.map(team => {
          const leader = team.members.find(m => m.is_leader);
          const members = team.members.filter(m => !m.is_leader);

          return (
            <div
              key={team.id}
              onClick={() => navigate(`${basePath}/projects/${projectId}/team/${team.id}`)}
              className="bg-white rounded-xl border hover:shadow-md cursor-pointer transition overflow-hidden"
            >
              <div className="px-4 py-3 border-b font-semibold bg-gray-50/50">
                {team.team_name}
              </div>

              {leader && (
                <div className="mx-4 mt-4 bg-yellow-100 rounded-lg p-3">
                  <p className="text-xs font-semibold flex items-center gap-1">
                    <FaUserTie /> Team Leader
                  </p>
                  <p className="text-sm font-medium">{leader.fullname}</p>
                  <p className="text-xs text-gray-600">{leader.email}</p>
                </div>
              )}

              <div className="px-4 py-4">
                <p className="text-xs text-gray-500 mb-2">
                  {members.length} members
                </p>
                <div className="space-y-1">
                  {members.map(m => (
                    <p key={m.id} className="text-sm text-gray-700">
                      • {m.fullname}
                    </p>
                  ))}
                </div>
              </div>

              {/* Action Footer (Edit/Delete Buttons) Removed */}
              <div className="px-4 py-3 border-t bg-gray-50 text-center">
                 <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">
                   View Details 
                 </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {teams.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border">
          <p className="text-gray-500">No teams found for this project.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;