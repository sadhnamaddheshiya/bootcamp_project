import React, { useState } from "react";
import {
  Clock,
  CheckCircle,
  Plus,
  Search,
  Folder,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

const ProjectTracking = () => {
  const [searchTerm, setSearchTerm] = useState("");

  
  // -------- MODAL STATES --------
  const [openModal, setOpenModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  // Delete Modal
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // -------- FORM DATA (USED FOR BOTH ADD + EDIT) --------
  const emptyForm = {
    title: "",
    description: "",
    batch: "",
    status: "Not Started",
    members: "",
    mentor: "",
    manager: "",
    startDate: "",
    endDate: "",
    completion: 0,
    employer: "",
    tech: "",
    github: "",
    demo: "",
    feedback: "",
    portfolio: false,
  };

  const [formData, setFormData] = useState(emptyForm);

  // -------- PROJECT DATA --------
  const [projects, setProjects] = useState([
    {
      id: "p1",
      title: "Portfolio Website",
      batch: "Batch 2024-Q1",
      members: "Ravi, Sneha, Arjun",
      status: "Completed",
      progress: "100%",
      updated: "Nov 8, 2025",
    },
    {
      id: "p2",
      title: "E-commerce Platform",
      batch: "Batch 2024-Q2",
      members: "Priya, Rohan, Dev",
      status: "In Progress",
      progress: "70%",
      updated: "Nov 5, 2025",
    },
    {
      id: "p3",
      title: "Blog CMS System",
      batch: "Batch 2024-Q3",
      members: "Amit, Kiran",
      status: "Portfolio Ready",
      progress: "90%",
      updated: "Nov 3, 2025",
    },
  ]);

  const [editId, setEditId] = useState(null);

  // -------- FILTER SEARCH --------
  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.batch.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.members.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // -------- OPEN ADD MODAL --------
  const openAddModal = () => {
    setIsEdit(false);
    setFormData(emptyForm);
    setOpenModal(true);
  };

  // -------- OPEN EDIT MODAL --------
  const openEditModalFn = (project) => {
    setIsEdit(true);
    setEditId(project.id);
    setFormData({
      ...formData,
      ...project,
      completion: parseInt(project.progress),
    });
    setOpenModal(true);
  };

  // -------- SAVE ADD / EDIT --------
  const handleSubmit = () => {
    if (isEdit) {
      // Edit Mode
      setProjects((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                title: formData.title,
                batch: formData.batch,
                members: formData.members,
                status: formData.status,
                progress: `${formData.completion}%`,
                updated: "Just Now",
              }
            : item
        )
      );
    } else {
      // Add Mode
      const newProject = {
        id: `p_${Date.now()}`,
        title: formData.title,
        batch: formData.batch,
        members: formData.members,
        status: formData.status,
        progress: `${formData.completion}%`,
        updated: "Just Now",
      };

      setProjects([newProject, ...projects]);
    }

    setOpenModal(false);
    setIsEdit(false);
    setEditId(null);
    setFormData(emptyForm);
  };

  // -------- DELETE --------
  const handleDelete = () => {
    setProjects((prev) => prev.filter((p) => p.id !== deleteId));
    setOpenDeleteModal(false);
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* -------- HEADER -------- */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Project Tracking</h1>
          <p className="text-gray-600 mt-1">
            Monitor student projects and portfolio development
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm flex items-center gap-2 px-5 py-3 rounded-lg shadow cursor-pointer"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* -------- STATS -------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Projects</p>
            <p className="text-2xl font-bold">{projects.length}</p>
          </div>
          <Folder className="text-orange-500 w-8 h-8" />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between">
          <div>
            <p className="text-gray-500 text-sm">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">
              {projects.filter((p) => p.status === "In Progress").length}
            </p>
          </div>
          <Clock className="text-blue-500 w-8 h-8" />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between">
          <div>
            <p className="text-gray-500 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-600">
              {projects.filter((p) => p.status === "Completed").length}
            </p>
          </div>
          <CheckCircle className="text-green-500 w-8 h-8" />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between">
          <div>
            <p className="text-gray-500 text-sm">Portfolio Ready</p>
            <p className="text-2xl font-bold text-purple-600">
              {projects.filter((p) => p.status === "Portfolio Ready").length}
            </p>
          </div>
          <CheckCircle className="text-purple-500 w-8 h-8" />
        </div>
      </div>

      {/* -------- SEARCH -------- */}
      <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 hover:border-gray-700">
          <Search className="text-gray-400 mr-3" size={22} />
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* -------- TABLE -------- */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="min-w-full divide-y text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">Project</th>
              <th className="px-6 py-3 text-left">Batch</th>
              <th className="px-6 py-3 text-left">Members</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Progress</th>
              <th className="px-6 py-3 text-left">Updated</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProjects.map((p) => (
              <tr className="hover:bg-gray-50 border-b border-gray-300" key={p.id}>
                <td className="px-6 py-4 font-medium">{p.title}</td>
                <td className="px-6 py-4">{p.batch}</td>
                <td className="px-6 py-4">{p.members}</td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      p.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : p.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>

                <td className="px-6 py-4">{p.progress}</td>
                <td className="px-6 py-4">{p.updated}</td>

                <td className="px-6 py-4">
                  <div className="flex gap-3">
                    <button
                      className="p-2 hover:bg-gray-100 rounded cursor-pointer"
                      onClick={() => openEditModalFn(p)}
                    >
                      <Pencil size={16} className="text-gray-600" />
                    </button>
                    <button
                      className="p-2 hover:bg-gray-100 rounded cursor-pointer"
                      onClick={() => {
                        setDeleteId(p.id);
                        setOpenDeleteModal(true);
                      }}
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-400">
                  No projects found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* -------------------------------------------------------------- */}
      {/* -------- SINGLE MODAL (ADD + EDIT SAME MODAL) ---------------- */}
      {/* -------------------------------------------------------------- */}

      {openModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div className="bg-white w-full max-w-2xl rounded-lg p-6 relative max-h-[90vh] overflow-y-auto">

            <button
              className="absolute top-4 right-4"
              onClick={() => setOpenModal(false)}
            >
              <X size={22} />
            </button>

            <h2 className="text-2xl font-bold mb-4">
              {isEdit ? "Edit Project" : "Add New Project"}
            </h2>

            {/* FORM FIELDS SAME FOR BOTH */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* TITLE */}
              <div className="col-span-2">
                <label className="font-medium">Project Title*</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              {/* DESCRIPTION */}
              <div className="col-span-2">
                <label className="font-medium">Description</label>
                <textarea
                  className="w-full border p-2 mt-1 rounded h-20"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                ></textarea>
              </div>

              {/* BATCH */}
              <div>
                <label className="font-medium">Batch*</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.batch}
                  onChange={(e) =>
                    setFormData({ ...formData, batch: e.target.value })
                  }
                />
              </div>

              {/* STATUS */}
              <div>
                <label className="font-medium">Status</label>
                <select
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Portfolio Ready</option>
                </select>
              </div>

              {/* MEMBERS */}
              <div className="col-span-2">
                <label className="font-medium">
                  Team Members (comma separated)
                </label>
                <textarea
                  className="w-full border p-2 mt-1 rounded h-20"
                  value={formData.members}
                  onChange={(e) =>
                    setFormData({ ...formData, members: e.target.value })
                  }
                ></textarea>
              </div>

              {/* MENTOR */}
              <div>
                <label className="font-medium">Mentor</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.mentor}
                  onChange={(e) =>
                    setFormData({ ...formData, mentor: e.target.value })
                  }
                />
              </div>

              {/* MANAGER */}
              <div>
                <label className="font-medium">Project Manager</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.manager}
                  onChange={(e) =>
                    setFormData({ ...formData, manager: e.target.value })
                  }
                />
              </div>

              {/* START DATE */}
              <div>
                <label className="font-medium">Start Date</label>
                <input
                  type="date"
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                />
              </div>

              {/* END DATE */}
              <div>
                <label className="font-medium">End Date</label>
                <input
                  type="date"
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                />
              </div>

              {/* COMPLETION */}
              <div>
                <label className="font-medium">Completion %</label>
                <input
                  type="number"
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.completion}
                  onChange={(e) =>
                    setFormData({ ...formData, completion: e.target.value })
                  }
                />
              </div>

              {/* EMPLOYER */}
              <div>
                <label className="font-medium">Employer</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.employer}
                  onChange={(e) =>
                    setFormData({ ...formData, employer: e.target.value })
                  }
                />
              </div>

              {/* TECH */}
              <div className="col-span-2">
                <label className="font-medium">Technologies Used</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.tech}
                  onChange={(e) =>
                    setFormData({ ...formData, tech: e.target.value })
                  }
                />
              </div>

              {/* GITHUB */}
              <div>
                <label className="font-medium">GitHub Link</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.github}
                  onChange={(e) =>
                    setFormData({ ...formData, github: e.target.value })
                  }
                />
              </div>

              {/* DEMO */}
              <div>
                <label className="font-medium">Demo Link</label>
                <input
                  className="w-full border p-2 mt-1 rounded"
                  value={formData.demo}
                  onChange={(e) =>
                    setFormData({ ...formData, demo: e.target.value })
                  }
                />
              </div>

              {/* FEEDBACK */}
              <div className="col-span-2">
                <label className="font-medium">Feedback</label>
                <textarea
                  className="w-full border p-2 mt-1 rounded h-20"
                  value={formData.feedback}
                  onChange={(e) =>
                    setFormData({ ...formData, feedback: e.target.value })
                  }
                ></textarea>
              </div>

              {/* PORTFOLIO CHECK */}
              <div className="flex items-center gap-2 col-span-2">
                <input
                  type="checkbox"
                  checked={formData.portfolio}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      portfolio: e.target.checked,
                    })
                  }
                />
                <label className="font-medium">Mark as Portfolio Ready</label>
              </div>
            </div>

            {/* -------- Modal Buttons -------- */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                className="px-4 py-2 border rounded-lg"
                onClick={() => setOpenModal(false)}
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
              >
                {isEdit ? "Save Changes" : "Add Project"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -------- DELETE CONFIRM MODAL -------- */}
      {openDeleteModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm relative">
            <button
              className="absolute right-4 top-4"
              onClick={() => setOpenDeleteModal(false)}
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold">Delete Project</h3>
            <p className="text-gray-600 mt-2 mb-5">
              Are you sure you want to delete this project?
            </p>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 border rounded-lg"
                onClick={() => setOpenDeleteModal(false)}
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectTracking;
