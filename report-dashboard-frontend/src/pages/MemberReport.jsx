// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import Header from "../components/Header"; // Import our new header component

// export default function MemberReport({ currentUser, onLogout }) {
//   const [formData, setFormData] = useState({
//     week_start_date: "",
//     project_tag: "",
//     tasks_completed: "",
//     tasks_planned: "",
//     blockers: "",
//     hours_worked: "",
//   });

//   const [projects, setProjects] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [touched, setTouched] = useState({});

//   useEffect(() => {
//     fetchProjects();
//     fetchReportHistory();
//   }, []);

//   const fetchProjects = async () => {
//     try {
//       const response = await axios.get("http://localhost:8000/projects");
//       setProjects(response.data);
//       if (response.data.length > 0) {
//         setFormData((prev) => ({
//           ...prev,
//           project_tag: response.data[0].name,
//         }));
//       }
//     } catch (err) {
//       console.error("Failed to load projects");
//     }
//   };

//   const fetchReportHistory = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/reports/user/${currentUser.id}`,
//       );
//       setHistory(response.data);
//     } catch (err) {
//       console.error("Failed to load report history");
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleBlur = (field) => {
//     setTouched((prev) => ({ ...prev, [field]: true }));
//   };

//   // Live Validations Logic
//   const isDateValid = formData.week_start_date !== "";
//   const isCompletedValid = formData.tasks_completed.trim().length >= 10;
//   const isPlannedValid = formData.tasks_planned.trim().length >= 10;
//   const isBlockersValid = formData.blockers.trim().length > 0;
//   const isHoursValid =
//     !formData.hours_worked ||
//     (parseInt(formData.hours_worked) >= 0 &&
//       parseInt(formData.hours_worked) <= 168);

//   const isFormValid =
//     isDateValid &&
//     isCompletedValid &&
//     isPlannedValid &&
//     isBlockersValid &&
//     isHoursValid;

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isFormValid) {
//       Swal.fire({
//         title: "Validation Error",
//         text: "Please check and complete all required inputs accurately.",
//         icon: "warning",
//         confirmButtonColor: "#1e3a8a",
//       });
//       return;
//     }

//     const submissionData = {
//       user_id: currentUser.id,
//       week_start_date: formData.week_start_date,
//       project_tag: formData.project_tag,
//       tasks_completed: formData.tasks_completed,
//       tasks_planned: formData.tasks_planned,
//       blockers: formData.blockers,
//       hours_worked: formData.hours_worked
//         ? parseInt(formData.hours_worked)
//         : null,
//     };

//     try {
//       await axios.post("http://localhost:8000/reports", submissionData);

//       Swal.fire({
//         title: "Report Submitted!",
//         text: "Your weekly report has been uploaded to the database.",
//         icon: "success",
//         confirmButtonColor: "#1e3a8a",
//         timer: 2000,
//       });

//       setFormData({
//         ...formData,
//         tasks_completed: "",
//         tasks_planned: "",
//         blockers: "",
//         hours_worked: "",
//       });
//       setTouched({});
//       fetchReportHistory();
//     } catch (err) {
//       Swal.fire({
//         title: "Submission Error",
//         text:
//           err.response?.data?.detail ||
//           "Failed to connect to the backend server.",
//         icon: "error",
//         confirmButtonColor: "#1e3a8a",
//       });
//     }
//   };

//   return (
//     <div className="bg-slate-50 min-h-screen font-sans antialiased pb-12">
//       {/* 1. Separated Header Navigation Panel */}
//       <Header currentUser={currentUser} onLogout={onLogout} />

//       {/* Main Two-Column Content Workspace */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
//         {/* Left Side Column: Interactive 3D Entry Form */}
//         <section className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)] transition-all duration-300">
//           <h2 className="text-xl font-extrabold text-slate-800 mb-6 border-b border-slate-100 pb-3">
//             Submit Weekly Report
//           </h2>

//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             {/* Week Starting Calendar Box */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Week Start Date
//               </label>
//               <input
//                 type="date"
//                 name="week_start_date"
//                 value={formData.week_start_date}
//                 onChange={handleChange}
//                 onBlur={() => handleBlur("week_start_date")}
//                 required
//                 className={`p-3 border rounded-xl text-sm shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
//                   touched.week_start_date && !isDateValid
//                     ? "border-red-500"
//                     : "border-slate-200"
//                 }`}
//               />
//             </div>

//             {/* Project Selection Dropdown */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Project / Category
//               </label>
//               <select
//                 name="project_tag"
//                 value={formData.project_tag}
//                 onChange={handleChange}
//                 className="p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all cursor-pointer"
//               >
//                 {projects.length === 0 ? (
//                   <option value="General">General / Internal</option>
//                 ) : (
//                   projects.map((p) => (
//                     <option key={p.id} value={p.name}>
//                       {p.name}
//                     </option>
//                   ))
//                 )}
//               </select>
//             </div>

//             {/* Textarea: Tasks Completed */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Tasks Completed
//               </label>
//               <textarea
//                 name="tasks_completed"
//                 value={formData.tasks_completed}
//                 onChange={handleChange}
//                 onBlur={() => handleBlur("tasks_completed")}
//                 placeholder="List major feature completions, debugging modules..."
//                 required
//                 className={`p-3 border rounded-xl text-sm h-24 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
//                   touched.tasks_completed && !isCompletedValid
//                     ? "border-red-500"
//                     : "border-slate-200"
//                 }`}
//               />
//               {formData.tasks_completed && !isCompletedValid && (
//                 <span className="text-[11px] font-bold text-red-500 ml-1">
//                   ✗ Describe your tasks in more detail (min 10 characters)
//                 </span>
//               )}
//             </div>

//             {/* Textarea: Next Week Plans */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Tasks Planned Next Week
//               </label>
//               <textarea
//                 name="tasks_planned"
//                 value={formData.tasks_planned}
//                 onChange={handleChange}
//                 onBlur={() => handleBlur("tasks_planned")}
//                 placeholder="What objectives are targeted next?"
//                 required
//                 className={`p-3 border rounded-xl text-sm h-24 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
//                   touched.tasks_planned && !isPlannedValid
//                     ? "border-red-500"
//                     : "border-slate-200"
//                 }`}
//               />
//               {formData.tasks_planned && !isPlannedValid && (
//                 <span className="text-[11px] font-bold text-red-500 ml-1">
//                   ✗ Needs a slightly longer explanation (min 10 characters)
//                 </span>
//               )}
//             </div>

//             {/* Textarea: Blockers Input Block */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Blockers / Challenges
//               </label>
//               <textarea
//                 name="blockers"
//                 value={formData.blockers}
//                 onChange={handleChange}
//                 onBlur={() => handleBlur("blockers")}
//                 placeholder="Write 'None' if nothing is holding you back"
//                 required
//                 className={`p-3 border rounded-xl text-sm h-16 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
//                   touched.blockers && !isBlockersValid
//                     ? "border-red-500"
//                     : "border-slate-200"
//                 }`}
//               />
//             </div>

//             {/* Numerical Log Input: Hours Spent */}
//             <div className="flex flex-col gap-1">
//               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Hours Worked (Optional)
//               </label>
//               <input
//                 type="number"
//                 name="hours_worked"
//                 value={formData.hours_worked}
//                 onChange={handleChange}
//                 onBlur={() => handleBlur("hours_worked")}
//                 placeholder="e.g. 40"
//                 className={`p-3 border rounded-xl text-sm shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
//                   touched.hours_worked && !isHoursValid
//                     ? "border-red-500"
//                     : "border-slate-200"
//                 }`}
//               />
//               {touched.hours_worked && !isHoursValid && (
//                 <span className="text-[11px] font-bold text-red-500 ml-1">
//                   ✗ Enter a valid work log range (0 to 168)
//                 </span>
//               )}
//             </div>

//             {/* Dark Blue Tactile 3D Submission Button */}
//             <button
//               type="submit"
//               disabled={!isFormValid && Object.keys(touched).length > 0}
//               className="mt-4 p-3.5 bg-blue-900 hover:bg-blue-800 disabled:bg-slate-400 text-white font-bold rounded-xl text-base border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all duration-100 shadow-md cursor-pointer disabled:cursor-not-allowed"
//             >
//               Submit Weekly Log
//             </button>
//           </form>
//         </section>

//         {/* Right Side Column: History Log Scroll Container */}
//         <section className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] h-[84vh] flex flex-col">
//           <h2 className="text-xl font-extrabold text-slate-800 mb-6 border-b border-slate-100 pb-3">
//             Your Submission History
//           </h2>

//           <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">
//             {history.length === 0 ? (
//               <p className="text-sm text-slate-400 text-center py-12">
//                 No reports submitted yet.
//               </p>
//             ) : (
//               history.map((report) => (
//                 <div
//                   key={report.id}
//                   className="p-5 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group"
//                 >
//                   {/* History Element Top Header line */}
//                   <div className="flex justify-between items-center border-b border-slate-200/60 pb-3 mb-3">
//                     <div className="flex items-center gap-2">
//                       <span className="text-sm font-extrabold text-slate-700">
//                         Week: {report.week_start_date}
//                       </span>
//                     </div>
//                     <span className="px-2.5 py-1 bg-blue-900 text-white font-bold text-[11px] rounded-full shadow-sm group-hover:scale-105 transition-transform">
//                       {report.project_tag}
//                     </span>
//                   </div>

//                   {/* Descriptions block layout */}
//                   <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
//                     <p>
//                       <strong className="text-slate-800 font-semibold block sm:inline">
//                         Completed:
//                       </strong>{" "}
//                       {report.tasks_completed}
//                     </p>
//                     <p>
//                       <strong className="text-slate-800 font-semibold block sm:inline">
//                         Planned:
//                       </strong>{" "}
//                       {report.tasks_planned}
//                     </p>
//                     <p>
//                       <strong className="text-slate-800 font-semibold block sm:inline">
//                         Blockers:
//                       </strong>{" "}
//                       {report.blockers}
//                     </p>

//                     {report.hours_worked && (
//                       <div className="text-xs text-slate-400 font-medium pt-1 flex items-center gap-1">
//                         ⏱ logged capacity:{" "}
//                         <span className="text-slate-600 font-bold">
//                           {report.hours_worked} hrs
//                         </span>
//                       </div>
//                     )}

//                     {/* Report Verification Status badge */}
//                     <div className="pt-2 flex justify-end">
//                       <span
//                         className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
//                           report.status === "Approved"
//                             ? "bg-green-50 border-green-200 text-green-700"
//                             : report.status === "Rejected"
//                               ? "bg-red-50 border-red-200 text-red-700"
//                               : "bg-amber-50 border-amber-200 text-amber-700"
//                         }`}
//                       >
//                         Status: {report.status || "Pending"}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Header from "../components/Header"; // Import our new header component

export default function MemberReport({ currentUser, onLogout }) {
  // Creation Form State
  const [formData, setFormData] = useState({
    week_start_date: "",
    project_tag: "",
    tasks_completed: "",
    tasks_planned: "",
    blockers: "",
    hours_worked: "",
  });

  const [projects, setProjects] = useState([]);
  const [history, setHistory] = useState([]);
  const [touched, setTouched] = useState({});

  // --- NEW: Editing State Variables ---
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    tasks_completed: "",
    tasks_planned: "",
    blockers: "",
    hours_worked: "",
  });

  useEffect(() => {
    fetchProjects();
    fetchReportHistory();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get("http://localhost:8000/projects");
      setProjects(response.data);
      if (response.data.length > 0) {
        setFormData((prev) => ({
          ...prev,
          project_tag: response.data[0].name,
        }));
      }
    } catch (err) {
      console.error("Failed to load projects");
    }
  };

  const fetchReportHistory = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/reports/user/${currentUser.id}`,
      );
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to load report history");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // --- NEW: Handle changes inside the inline edit inputs ---
  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  // Live Validations Logic (Creation Form)
  const isDateValid = formData.week_start_date !== "";
  const isCompletedValid = formData.tasks_completed.trim().length >= 10;
  const isPlannedValid = formData.tasks_planned.trim().length >= 10;
  const isBlockersValid = formData.blockers.trim().length > 0;
  const isHoursValid =
    !formData.hours_worked ||
    (parseInt(formData.hours_worked) >= 0 &&
      parseInt(formData.hours_worked) <= 168);

  const isFormValid =
    isDateValid &&
    isCompletedValid &&
    isPlannedValid &&
    isBlockersValid &&
    isHoursValid;

  // --- NEW: Live Validations Logic (Edit Form) ---
  const isEditCompletedValid = editFormData.tasks_completed.trim().length >= 10;
  const isEditPlannedValid = editFormData.tasks_planned.trim().length >= 10;
  const isEditBlockersValid = editFormData.blockers.trim().length > 0;
  const isEditHoursValid =
    !editFormData.hours_worked ||
    (parseInt(editFormData.hours_worked) >= 0 &&
      parseInt(editFormData.hours_worked) <= 168);

  const isEditFormValid =
    isEditCompletedValid &&
    isEditPlannedValid &&
    isEditBlockersValid &&
    isEditHoursValid;

  // Handle Create Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      Swal.fire({
        title: "Validation Error",
        text: "Please check and complete all required inputs accurately.",
        icon: "warning",
        confirmButtonColor: "#1e3a8a",
      });
      return;
    }

    const submissionData = {
      user_id: currentUser.id,
      week_start_date: formData.week_start_date,
      project_tag: formData.project_tag,
      tasks_completed: formData.tasks_completed,
      tasks_planned: formData.tasks_planned,
      blockers: formData.blockers,
      hours_worked: formData.hours_worked
        ? parseInt(formData.hours_worked)
        : null,
    };

    try {
      await axios.post("http://localhost:8000/reports", submissionData);

      Swal.fire({
        title: "Report Submitted!",
        text: "Your weekly report has been uploaded to the database.",
        icon: "success",
        confirmButtonColor: "#1e3a8a",
        timer: 2000,
      });

      setFormData({
        ...formData,
        tasks_completed: "",
        tasks_planned: "",
        blockers: "",
        hours_worked: "",
      });
      setTouched({});
      fetchReportHistory();
    } catch (err) {
      Swal.fire({
        title: "Submission Error",
        text:
          err.response?.data?.detail ||
          "Failed to connect to the backend server.",
        icon: "error",
        confirmButtonColor: "#1e3a8a",
      });
    }
  };

  // --- NEW: Trigger Edit Mode for a chosen report ---
  const startEditingReport = (report) => {
    setEditingId(report.id);
    setEditFormData({
      tasks_completed: report.tasks_completed,
      tasks_planned: report.tasks_planned,
      blockers: report.blockers,
      hours_worked: report.hours_worked || "",
    });
  };

  // --- NEW: Submit PUT Update Request to backend ---
  const handleUpdateReport = async (id) => {
    if (!isEditFormValid) {
      Swal.fire({
        title: "Validation Error",
        text: "Please check your edits. Fields must meet character limits.",
        icon: "warning",
        confirmButtonColor: "#1e3a8a",
      });
      return;
    }

    const updatedData = {
      tasks_completed: editFormData.tasks_completed.trim(),
      tasks_planned: editFormData.tasks_planned.trim(),
      blockers: editFormData.blockers.trim(),
      hours_worked: editFormData.hours_worked
        ? parseInt(editFormData.hours_worked)
        : null,
    };

    try {
      await axios.put(
        `http://localhost:8000/member/reports/${id}`,
        updatedData,
      );

      Swal.fire({
        title: "Report Updated!",
        text: "Your logs have been updated successfully.",
        icon: "success",
        confirmButtonColor: "#1e3a8a",
        timer: 1500,
      });

      setEditingId(null); // Close editing layout view
      fetchReportHistory(); // Reload history items list
    } catch (err) {
      Swal.fire({
        title: "Update Failed",
        text: err.response?.data?.detail || "Failed to update your changes.",
        icon: "error",
        confirmButtonColor: "#1e3a8a",
      });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans antialiased pb-12">
      {/* Separated Header Navigation Panel */}
      <Header currentUser={currentUser} onLogout={onLogout} />

      {/* Main Two-Column Content Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left Side Column: Interactive 3D Entry Form */}
        <section className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)] transition-all duration-300">
          <h2 className="text-xl font-extrabold text-slate-800 mb-6 border-b border-slate-100 pb-3">
            Submit Weekly Report
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Week Starting Calendar Box */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Week Start Date
              </label>
              <input
                type="date"
                name="week_start_date"
                value={formData.week_start_date}
                onChange={handleChange}
                onBlur={() => handleBlur("week_start_date")}
                required
                className={`p-3 border rounded-xl text-sm shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.week_start_date && !isDateValid
                    ? "border-red-500"
                    : "border-slate-200"
                }`}
              />
            </div>

            {/* Project Selection Dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Project / Category
              </label>
              <select
                name="project_tag"
                value={formData.project_tag}
                onChange={handleChange}
                className="p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all cursor-pointer"
              >
                {projects.length === 0 ? (
                  <option value="General">General / Internal</option>
                ) : (
                  projects.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Textarea: Tasks Completed */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Tasks Completed
              </label>
              <textarea
                name="tasks_completed"
                value={formData.tasks_completed}
                onChange={handleChange}
                onBlur={() => handleBlur("tasks_completed")}
                placeholder="List major feature completions, debugging modules..."
                required
                className={`p-3 border rounded-xl text-sm h-24 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.tasks_completed && !isCompletedValid
                    ? "border-red-500"
                    : "border-slate-200"
                }`}
              />
              {formData.tasks_completed && !isCompletedValid && (
                <span className="text-[11px] font-bold text-red-500 ml-1">
                  ✗ Describe your tasks in more detail (min 10 characters)
                </span>
              )}
            </div>

            {/* Textarea: Next Week Plans */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Tasks Planned Next Week
              </label>
              <textarea
                name="tasks_planned"
                value={formData.tasks_planned}
                onChange={handleChange}
                onBlur={() => handleBlur("tasks_planned")}
                placeholder="What objectives are targeted next?"
                required
                className={`p-3 border rounded-xl text-sm h-24 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.tasks_planned && !isPlannedValid
                    ? "border-red-500"
                    : "border-slate-200"
                }`}
              />
              {formData.tasks_planned && !isPlannedValid && (
                <span className="text-[11px] font-bold text-red-500 ml-1">
                  ✗ Needs a slightly longer explanation (min 10 characters)
                </span>
              )}
            </div>

            {/* Textarea: Blockers Input Block */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Blockers / Challenges
              </label>
              <textarea
                name="blockers"
                value={formData.blockers}
                onChange={handleChange}
                onBlur={() => handleBlur("blockers")}
                placeholder="Write 'None' if nothing is holding you back"
                required
                className={`p-3 border rounded-xl text-sm h-16 resize-none shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.blockers && !isBlockersValid
                    ? "border-red-500"
                    : "border-slate-200"
                }`}
              />
            </div>

            {/* Numerical Log Input: Hours Spent */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Hours Worked (Optional)
              </label>
              <input
                type="number"
                name="hours_worked"
                value={formData.hours_worked}
                onChange={handleChange}
                onBlur={() => handleBlur("hours_worked")}
                placeholder="e.g. 40"
                className={`p-3 border rounded-xl text-sm shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.hours_worked && !isHoursValid
                    ? "border-red-500"
                    : "border-slate-200"
                }`}
              />
              {touched.hours_worked && !isHoursValid && (
                <span className="text-[11px] font-bold text-red-500 ml-1">
                  ✗ Enter a valid work log range (0 to 168)
                </span>
              )}
            </div>

            {/* Dark Blue Tactile 3D Submission Button */}
            <button
              type="submit"
              disabled={!isFormValid && Object.keys(touched).length > 0}
              className="mt-4 p-3.5 bg-blue-900 hover:bg-blue-800 disabled:bg-slate-400 text-white font-bold rounded-xl text-base border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all duration-100 shadow-md cursor-pointer disabled:cursor-not-allowed"
            >
              Submit Weekly Log
            </button>
          </form>
        </section>

        {/* Right Side Column: History Log Scroll Container */}
        <section className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] h-[84vh] flex flex-col">
          <h2 className="text-xl font-extrabold text-slate-800 mb-6 border-b border-slate-100 pb-3">
            Your Submission History
          </h2>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">
            {history.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-12">
                No reports submitted yet.
              </p>
            ) : (
              history.map((report) => {
                // --- NEW: Deadline Tracking Logic Check ---
                const isBeforeDeadline = report.deadline
                  ? new Date() < new Date(report.deadline)
                  : true;
                const isCurrentlyEditing = editingId === report.id;

                return (
                  <div
                    key={report.id}
                    className="p-5 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group"
                  >
                    {/* History Card Top Header Line */}
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-700">
                          Week: {report.week_start_date}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {/* Deadline Status Badges */}
                        {!isBeforeDeadline && (
                          <span className="px-2 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold rounded uppercase">
                            🔒 Locked
                          </span>
                        )}
                        <span className="px-2.5 py-1 bg-blue-900 text-white font-bold text-[11px] rounded-full shadow-sm">
                          {report.project_tag}
                        </span>
                      </div>
                    </div>

                    {/* --- DYNAMIC CONDITIONAL EDIT LAYOUT PANEL --- */}
                    {isCurrentlyEditing ? (
                      <div className="space-y-3 pt-1">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">
                            Tasks Completed
                          </label>
                          <textarea
                            name="tasks_completed"
                            value={editFormData.tasks_completed}
                            onChange={handleEditChange}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-blue-900"
                          />
                          {editFormData.tasks_completed.trim().length < 10 && (
                            <span className="text-[10px] font-bold text-red-500 block">
                              ✗ Min 10 chars required
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">
                            Tasks Planned
                          </label>
                          <textarea
                            name="tasks_planned"
                            value={editFormData.tasks_planned}
                            onChange={handleEditChange}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-blue-900"
                          />
                          {editFormData.tasks_planned.trim().length < 10 && (
                            <span className="text-[10px] font-bold text-red-500 block">
                              ✗ Min 10 chars required
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">
                            Blockers
                          </label>
                          <input
                            type="text"
                            name="blockers"
                            value={editFormData.blockers}
                            onChange={handleEditChange}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-blue-900"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">
                            Hours Worked
                          </label>
                          <input
                            type="number"
                            name="hours_worked"
                            value={editFormData.hours_worked}
                            onChange={handleEditChange}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-blue-900"
                          />
                        </div>

                        {/* Edit Form Action Controls */}
                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 bg-slate-500 text-white font-bold text-[11px] rounded-lg border-b-2 border-slate-700 active:translate-y-[2px] active:border-b-0 transition-all cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleUpdateReport(report.id)}
                            disabled={!isEditFormValid}
                            className="px-3 py-1.5 bg-emerald-600 disabled:bg-slate-300 text-white font-bold text-[11px] rounded-lg border-b-2 border-emerald-800 active:translate-y-[2px] active:border-b-0 transition-all cursor-pointer"
                          >
                            Save Changes
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Standard View Layout */
                      <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                        <p>
                          <strong className="text-slate-800 font-semibold block sm:inline">
                            Completed:
                          </strong>{" "}
                          {report.tasks_completed}
                        </p>
                        <p>
                          <strong className="text-slate-800 font-semibold block sm:inline">
                            Planned:
                          </strong>{" "}
                          {report.tasks_planned}
                        </p>
                        <p>
                          <strong className="text-slate-800 font-semibold block sm:inline">
                            Blockers:
                          </strong>{" "}
                          {report.blockers}
                        </p>

                        {report.hours_worked && (
                          <div className="text-xs text-slate-400 font-medium pt-1 flex items-center gap-1">
                            ⏱ logged capacity:{" "}
                            <span className="text-slate-600 font-bold">
                              {report.hours_worked} hrs
                            </span>
                          </div>
                        )}

                        {/* Report Verification Status & 3D Edit Action Row */}
                        <div className="pt-2 flex justify-between items-center">
                          <div>
                            {isBeforeDeadline && (
                              <button
                                onClick={() => startEditingReport(report)}
                                className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-[11px] rounded-lg border-b-2 border-amber-700 active:border-b-0 active:translate-y-[2px] transition-all cursor-pointer"
                              >
                                ✏️ Edit
                              </button>
                            )}
                          </div>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
                              report.status === "Approved"
                                ? "bg-green-50 border-green-200 text-green-700"
                                : report.status === "Rejected"
                                  ? "bg-red-50 border-red-200 text-red-700"
                                  : "bg-amber-50 border-amber-200 text-amber-700"
                            }`}
                          >
                            Status: {report.status || "Pending"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}