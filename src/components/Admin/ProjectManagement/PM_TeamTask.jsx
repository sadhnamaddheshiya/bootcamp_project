import React, { useState, useEffect, useCallback } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

import API from '../../../api';

import { toast } from "react-toastify";

import { FaArrowLeft, FaPlusCircle, FaEdit, FaUser } from "react-icons/fa";



const PM_TeamTasks = () => {

  const { projectId, teamId } = useParams();

  const navigate = useNavigate();



  const [team, setTeam] = useState(null);

  const [students, setStudents] = useState([]);

  const [allTasks, setAllTasks] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);



  const initialTaskState = {

    id: null,

    title: '',

    description: '',

    priority: 'Medium',

    due_date: '',

    stage: 'Pending'

  };

  const [taskData, setTaskData] = useState(initialTaskState);



  const loadData = useCallback(async () => {

    try {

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



  const openModal = (member, task = null) => {

    setSelectedMember(member);

    if (task) {

      setIsEditing(true);

      setTaskData({

        ...task,

        due_date: task.due_date ? task.due_date.split('T')[0] : ''

      });

    } else {

      setIsEditing(false);

      setTaskData(initialTaskState);

    }

    setShowModal(true);

  };



  const handleSubmit = async () => {

    if (!taskData.title || !taskData.due_date)

      return toast.error("Fill required fields");



    const endpoint = isEditing ? "/project/task-update" : "/project/task-entry";



    try {

      const res = await API.post(endpoint, {

        ...taskData,

        project_id: parseInt(projectId),

        team_id: parseInt(teamId),

        student_id: selectedMember.id

      });



      if (res.data.status) {

        toast.success(isEditing ? "Task Updated" : "Task Assigned");

        setShowModal(false);

        loadData();

      }

    } catch {

      toast.error("API Error");

    }

  };



  return (

    <div className="p-6  min-h-screen">

     

  <header className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">

                 <div>

                     <button onClick={() => navigate(-1)} className="text-orange-500 font-medium mb-2">&larr; Back to Team</button>

                     <h1 className="text-3xl font-bold text-gray-800">{team?.team_name}</h1>

                 </div>

                 

   </header>

   

     

      <div className="space-y-8">

        {students.map(member => {

          const memberTasks = allTasks.filter(t => t.student_id === member.id);

          return (

            <div key={member.id} className="bg-white rounded-2xl shadow border">

              <div className="p-4 bg-orange-100 flex justify-between items-center rounded-2xl">

                <div className="flex items-center gap-3">

                  <div className="bg-orange-500 text-white p-2 rounded-2xl">

                    <FaUser size={14} />

                  </div>

                  <span className="font-bold text-orange-900">

                    {member.fullname}

                  </span>

                </div>

                <button

                  onClick={() => openModal(member)}

                  className="text-orange-600 flex items-center gap-1 text-sm font-semibold hover:underline"

                >

                  <FaPlusCircle /> Assign Task

                </button>

              </div>



              <table className="w-full text-sm">

                <thead className="bg-orange-50 text-orange-600 text-[11px] uppercase">

                  <tr>

                    <th className="px-6 py-3">Title</th>

                    <th className="px-6 py-3">Due</th>

                    <th className="px-6 py-3">Priority</th>

                    <th className="px-6 py-3">Stage</th>

                    <th className="px-6 py-3 text-right">Action</th>

                  </tr>

                </thead>

                <tbody>

                  {memberTasks.length ? memberTasks.map(task => (

                    <tr key={task.id} >

                      <td className="px-6 py-3 font-semibold">{task.title}</td>

                      <td className="px-6 py-3">{new Date(task.due_date).toLocaleDateString()}</td>

                      <td className="px-6 py-3">

                        <span className={`px-2 py-1 rounded text-xs font-bold

                          ${task.priority === 'High' && 'bg-red-100 text-red-600'}

                          ${task.priority === 'Medium' && 'bg-orange-100 text-orange-700'}

                          ${task.priority === 'Low' && 'bg-green-100 text-green-600'}

                        `}>

                          {task.priority}

                        </span>

                      </td>

                      <td className="px-6 py-3">

                        <span className="bg-yellow-500  text-white px-2 py-1 rounded text-xs">

                          {task.stage}

                        </span>

                      </td>

                      <td className="px-6 py-3 text-right">

                        <button

                          onClick={() => openModal(member, task)}

                          className="text-blue-400 hover:text-orange-600"

                        >

                          <FaEdit size={16} />

                        </button>

                      </td>

                    </tr>

                  )) : (

                    <tr>

                      <td colSpan="5" className="text-center py-6 text-gray-400 italic">

                        No tasks assigned

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          );

        })}

      </div>



      {/* Modal */}

      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-full max-w-md">

            <h2 className="text-xl font-bold text-orange-700 mb-2">

              {isEditing ? "Update Task" : "Assign Task"}

            </h2>



            <input

              className="w-full border p-2 mb-3 rounded"

              placeholder="Title"

              value={taskData.title}

              onChange={e => setTaskData({ ...taskData, title: e.target.value })}

            />



            <textarea

              className="w-full border p-2 mb-3 rounded"

              placeholder="Description"

              value={taskData.description}

              onChange={e => setTaskData({ ...taskData, description: e.target.value })}

            />



            <div className="grid grid-cols-2 gap-3 mb-3">

              <input

                type="date"

                className="border p-2 rounded"

                value={taskData.due_date}

                onChange={e => setTaskData({ ...taskData, due_date: e.target.value })}

              />

              <select

                className="border p-2 rounded"

                value={taskData.priority}

                onChange={e => setTaskData({ ...taskData, priority: e.target.value })}

              >

                <option>Low</option>

                <option>Medium</option>

                <option>High</option>

              </select>

            </div>



            <select

              className="border p-2 rounded w-full mb-4"

              value={taskData.stage}

              onChange={e => setTaskData({ ...taskData, stage: e.target.value })}

            >

              <option>Pending</option>

              <option>In Progress</option>

              <option>Completed</option>

              <option>Reviewed</option>

            </select>



            <button

              onClick={handleSubmit}

              className="w-full bg-orange-600 text-white py-2 rounded font-bold hover:bg-orange-700"

            >

              {isEditing ? "Save Changes" : "Create Task"}

            </button>



            <button

              onClick={() => setShowModal(false)}

              className="w-full mt-2 text-sm text-gray-400 hover:text-gray-600"

            >

              Cancel

            </button>

          </div>

        </div>

      )}

    </div>

  );

};



export default PM_TeamTasks;