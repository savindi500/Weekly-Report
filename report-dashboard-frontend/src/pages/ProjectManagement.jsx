import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ProjectManagement({ changePage }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [formError, setFormError] = useState("");

  // Editing state variables
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editError, setEditError] = useState("");

  // Custom Delete Modal State
  const [projectToDelete, setProjectToDelete] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:8000/projects");
      setProjects(res.data);
    } catch (err) {
      alert("Failed to load projects");
    }
  };

  // Create Form Validation & Request
  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");

    // Frontend Validation
    if (!name.trim()) {
      setFormError("Project name is required.");
      return;
    }
    if (name.trim().length < 3) {
      setFormError("Project name must be at least 3 characters long.");
      return;
    }

    try {
      await axios.post("http://localhost:8000/projects", {
        name: name.trim(),
        description: desc.trim(),
      });
      alert("Project added successfully!");
      setName("");
      setDesc("");
      fetchProjects();
    } catch (err) {
      setFormError(err.response?.data?.detail || "Error creating project");
    }
  };

  // Update Form Validation & Request
  const handleUpdate = async (id) => {
    setEditError("");

    // Frontend Validation
    if (!editName.trim()) {
      setEditError("Project name cannot be empty.");
      return;
    }

    try {
      await axios.put(`http://localhost:8000/projects/${id}`, {
        name: editName.trim(),
        description: editDesc.trim(),
      });
      alert("Project updated successfully!");
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      setEditError("Failed to update project");
    }
  };

  // Custom Confirmed Delete Action
  const confirmDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/projects/${id}`);
      alert("Project removed.");
      setProjectToDelete(null); // Close popup modal
      fetchProjects();
    } catch (err) {
      alert("Failed to delete project");
    }
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditDesc(p.description || "");
    setEditError("");
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans antialiased pb-12 transition-all duration-500 ease-in-out animate-fade-in">
      {/* Navbar Panel */}
      <div className="bg-white px-6 py-4 border-b border-slate-200 shadow-sm flex justify-between items-center transform transition-all duration-300">
        <h3 className="text-base font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
          <span>⚙️</span> Manage Project Categories
        </h3>
        <button
          onClick={() => changePage("dashboard")}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white font-bold text-xs rounded-xl border-b-4 border-slate-800 active:border-b-0 active:translate-y-[4px] transition-all shadow-md cursor-pointer"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Main Grid Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side Column: Create Form Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit hover:shadow-md transition-shadow duration-300">
          <h4 className="text-sm font-extrabold text-slate-800 mb-4 flex items-center gap-1.5">
            <span>🚀</span> Add New Work Category
          </h4>

          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">
                Project Name
              </label>
              <input
                type="text"
                placeholder="Project Name (e.g., Client A)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full p-2.5 bg-slate-50 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium ${
                  formError ? "border-red-500 bg-red-50/50" : "border-slate-200"
                }`}
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">
                Description / Scope
              </label>
              <input
                type="text"
                placeholder="Description / Scope"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              />
            </div>

            {/* Inline Input Field Error Alert */}
            {formError && (
              <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-[11px] font-bold text-red-600 animate-pulse">
                ⚠ {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl border-b-4 border-emerald-800 active:border-b-0 active:translate-y-[4px] transition-all shadow-md cursor-pointer mt-2"
            >
              Save Category
            </button>
          </form>
        </div>

        {/* Right Side Column: Dynamic Table Data Container */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2 overflow-hidden hover:shadow-md transition-shadow duration-300">
          <h4 className="text-sm font-extrabold text-slate-800 mb-4 flex items-center gap-1.5">
            <span>📋</span> Existing Active Projects
          </h4>

          <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-4">Category Name</th>
                  <th className="p-4">Description</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
                {projects.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="p-8 text-center text-slate-400">
                      No active project tracks found.
                    </td>
                  </tr>
                ) : (
                  projects.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-slate-50/50 transition-colors duration-200"
                    >
                      {editingId === p.id ? (
                        <>
                          <td className="p-3">
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className={`w-full p-2 bg-white border rounded-lg text-xs focus:ring-1 focus:ring-blue-900 ${
                                editError
                                  ? "border-red-400"
                                  : "border-slate-200"
                              }`}
                            />
                            {editError && (
                              <span className="text-[10px] text-red-500 block mt-1 font-bold">
                                {editError}
                              </span>
                            )}
                          </td>
                          <td className="p-3">
                            <input
                              type="text"
                              value={editDesc}
                              onChange={(e) => setEditDesc(e.target.value)}
                              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-900"
                            />
                          </td>
                          <td className="p-3 text-center flex items-center justify-center gap-2 mt-1">
                            <button
                              onClick={() => handleUpdate(p.id)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] rounded-lg border-b-2 border-emerald-800 active:border-b-0 active:translate-y-[2px] transition-all"
                            >
                              OK
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="px-3 py-1.5 bg-slate-500 hover:bg-slate-400 text-white font-bold text-[11px] rounded-lg border-b-2 border-slate-700 active:border-b-0 active:translate-y-[2px] transition-all"
                            >
                              Cancel
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="p-4 font-bold text-slate-800">
                            📁 {p.name}
                          </td>
                          <td className="p-4 text-slate-500 max-w-xs truncate">
                            {p.description || "—"}
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => startEdit(p)}
                                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-[11px] rounded-lg border-b-2 border-amber-700 active:border-b-0 active:translate-y-[2px] transition-all"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => setProjectToDelete(p)}
                                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] rounded-lg border-b-2 border-rose-800 active:border-b-0 active:translate-y-[2px] transition-all"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Premium 3D Confirmation Delete Popup Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full shadow-2xl transform transition-all duration-300 scale-100 animate-scale-up">
            <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600 text-xl font-bold mb-4 border border-rose-100">
              ⚠️
            </div>

            <h3 className="text-base font-extrabold text-slate-800 mb-2 tracking-tight">
              Confirm Delete Operation
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed mb-6">
              Are you sure you want to delete the work category track: <br />
              <span className="font-black text-rose-600 bg-rose-50 px-2 py-1 rounded border border-rose-100 inline-block mt-2 text-sm">
                "{projectToDelete.name}"
              </span>
              ? <br />
              This action will completely remove the data entry and cannot be
              undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setProjectToDelete(null)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 active:translate-y-[2px] transition-all"
              >
                Cancel, Keep It
              </button>
              <button
                onClick={() => confirmDelete(projectToDelete.id)}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl border-b-4 border-rose-950 active:border-b-0 active:translate-y-[4px] transition-all shadow-md"
              >
                Yes, Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
