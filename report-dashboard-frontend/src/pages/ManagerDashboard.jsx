// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Header from "../components/Header";

// export default function ManagerDashboard({
//   currentUser,
//   onLogout,
//   changePage,
// }) {
//   const [reports, setReports] = useState([]);
//   const [selectedWeek, setSelectedWeek] = useState("2026-07-06");

//   // Advanced Filter States
//   const [searchMember, setSearchMember] = useState("");
//   const [filterProject, setFilterProject] = useState("All");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");

//   // Main Stats State
//   const [stats, setStats] = useState({
//     total_reports_submitted: 0,
//     compliance_rate: 100,
//     pending_members_count: 0,
//     late_submissions_count: 0,
//   });

//   // Specific user lists from backend
//   const [submissionDetails, setSubmissionDetails] = useState({
//     submitted: [],
//     late: [],
//     pending: [],
//   });

//   useEffect(() => {
//     fetchTeamReports();
//     fetchDashboardStats();
//   }, [selectedWeek]);

//   const fetchTeamReports = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/manager/reports?week_start_date=${selectedWeek}`,
//       );
//       setReports(response.data);
//     } catch (err) {
//       console.error("Failed to fetch team reports");
//     }
//   };

//   const fetchDashboardStats = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8000/manager/dashboard-stats?week_start_date=${selectedWeek}`,
//       );

//       // Update statistics safely
//       if (response.data.stats) {
//         setStats(response.data.stats);
//       }

//       // Update specific member lists
//       if (response.data.submission_details) {
//         setSubmissionDetails(response.data.submission_details);
//       }
//     } catch (err) {
//       console.error("Failed to fetch dashboard stats");
//     }
//   };

//   // Date Validation Rule: Start date must not be after End date
//   const isDateRangeInvalid = startDate && endDate && startDate > endDate;

//   // Extract unique project categories for the filter dropdown list
//   const uniqueProjects = [
//     "All",
//     ...new Set(reports.map((r) => r.project_tag).filter(Boolean)),
//   ];

//   // Calculate open blockers locally from reports data
//   const openBlockersCount = reports.filter(
//     (r) =>
//       r.blockers &&
//       r.blockers.toLowerCase() !== "none" &&
//       r.blockers.trim() !== "",
//   ).length;

//   // Calculate project distribution charts locally for reliability
//   const projectCounts = {};
//   reports.forEach((r) => {
//     if (r.project_tag) {
//       projectCounts[r.project_tag] = (projectCounts[r.project_tag] || 0) + 1;
//     }
//   });
//   const projectDistribution = Object.keys(projectCounts).map((key) => ({
//     project: key,
//     count: projectCounts[key],
//   }));

//   // Frontend Filter Processing Logic
//   const filteredReports = reports.filter((report) => {
//     // 1. Filter by Team Member ID, Name, or Email
//     const searchLower = searchMember.toLowerCase();
//     const matchesMember =
//       report.user_id.toString().includes(searchLower) ||
//       (report.user_name &&
//         report.user_name.toLowerCase().includes(searchLower)) ||
//       (report.user_email &&
//         report.user_email.toLowerCase().includes(searchLower));

//     // 2. Filter by Project / Category
//     const matchesProject =
//       filterProject === "All" || report.project_tag === filterProject;

//     // 3. Filter by Custom Date Range
//     const reportDate = report.week_start_date;
//     const matchesDateRange =
//       (!startDate || reportDate >= startDate) &&
//       (!endDate || reportDate <= endDate);

//     // 4. Track Submission Status Filter
//     const currentStatus = report.status || "submitted";
//     const matchesStatus =
//       filterStatus === "All" ||
//       currentStatus.toLowerCase() === filterStatus.toLowerCase();

//     return matchesMember && matchesProject && matchesDateRange && matchesStatus;
//   });

//   return (
//     <div className="bg-slate-50 min-h-screen font-sans antialiased pb-12">
//       {/* 1. Shared Header Integration */}
//       <Header currentUser={currentUser} onLogout={onLogout} />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
//         {/* Top Control Header Panel */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//           <div>
//             <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
//               📈 Performance Control Center
//             </h2>
//             <p className="text-xs text-slate-400 font-medium mt-0.5">
//               Monitor submissions and review blockers.
//             </p>
//           </div>

//           <button
//             onClick={() => changePage("project-management")}
//             className="px-5 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm rounded-xl border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all shadow-md cursor-pointer flex items-center gap-2 self-start sm:self-auto"
//           >
//             ⚙️ Manage Projects Page
//           </button>
//         </div>

//         {/* 2. Comprehensive Filter Tool Suite */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
//           <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
//             Live Activity Filters
//           </h3>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//             <div className="flex flex-col gap-1">
//               <label className="text-[11px] font-bold text-slate-500">
//                 Tracking Week
//               </label>
//               <input
//                 type="date"
//                 value={selectedWeek}
//                 onChange={(e) => setSelectedWeek(e.target.value)}
//                 className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
//               />
//             </div>

//             <div className="flex flex-col gap-1">
//               <label className="text-[11px] font-bold text-slate-500">
//                 Team Member (ID / Name)
//               </label>
//               <input
//                 type="text"
//                 placeholder="Search ID, name, email..."
//                 value={searchMember}
//                 onChange={(e) => setSearchMember(e.target.value)}
//                 className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
//               />
//             </div>

//             <div className="flex flex-col gap-1">
//               <label className="text-[11px] font-bold text-slate-500">
//                 Project Category
//               </label>
//               <select
//                 value={filterProject}
//                 onChange={(e) => setFilterProject(e.target.value)}
//                 className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 cursor-pointer font-medium"
//               >
//                 {uniqueProjects.map((proj, i) => (
//                   <option key={i} value={proj}>
//                     {proj}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex flex-col gap-1">
//               <label className="text-[11px] font-bold text-slate-500">
//                 Date Range From / To
//               </label>
//               <div className="grid grid-cols-2 gap-1">
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className={`p-2 bg-slate-50 border rounded-xl text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-900 ${isDateRangeInvalid ? "border-red-500 bg-red-50" : "border-slate-200"}`}
//                 />
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className={`p-2 bg-slate-50 border rounded-xl text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-900 ${isDateRangeInvalid ? "border-red-500 bg-red-50" : "border-slate-200"}`}
//                 />
//               </div>
//               {isDateRangeInvalid && (
//                 <span className="text-[10px] text-red-500 font-bold mt-0.5">
//                   ✗ Range error
//                 </span>
//               )}
//             </div>

//             <div className="flex flex-col gap-1">
//               <label className="text-[11px] font-bold text-slate-500">
//                 Submission Status
//               </label>
//               <select
//                 value={filterStatus}
//                 onChange={(e) => setFilterStatus(e.target.value)}
//                 className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 cursor-pointer font-medium"
//               >
//                 <option value="All">All Statuses</option>
//                 <option value="submitted">Submitted</option>
//                 <option value="pending">Pending</option>
//                 <option value="late">Late</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* 3. Metrics Overview Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-900 shadow-sm">
//             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
//               Total Submitted
//             </span>
//             <div className="text-3xl font-black text-slate-800 mt-1">
//               {stats.total_reports_submitted}
//             </div>
//             <div className="text-[11px] text-slate-400 font-medium mt-0.5">
//               Includes {stats.late_submissions_count} late entries
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
//             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
//               Compliance Rate
//             </span>
//             <div className="text-3xl font-black text-slate-800 mt-1">
//               {stats.compliance_rate}%
//             </div>
//             <div className="text-[11px] text-slate-400 font-medium mt-0.5">
//               ({stats.pending_members_count} pending team members)
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl border-l-4 border-rose-600 shadow-sm">
//             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
//               Active Roadblocks
//             </span>
//             <div className="text-3xl font-black text-rose-600 mt-1">
//               {openBlockersCount}
//             </div>
//           </div>
//         </div>

//         {/* Weekly Tracking Member Checklist */}
//         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
//           <h3 className="text-sm font-extrabold text-slate-800 mb-4 flex items-center gap-1.5">
//             👥 Weekly Tracking Member Checklist
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {/* On-Time Column */}
//             <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
//               <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3">
//                 ✅ On-Time Submissions ({submissionDetails.submitted.length})
//               </h4>
//               {submissionDetails.submitted.length === 0 ? (
//                 <p className="text-xs text-slate-400 italic">
//                   No submissions yet.
//                 </p>
//               ) : (
//                 <ul className="space-y-1.5">
//                   {submissionDetails.submitted.map((m, idx) => (
//                     <li
//                       key={idx}
//                       className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
//                     >
//                       👤 {m.name}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             {/* Late Column */}
//             <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100">
//               <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-3">
//                 ⚠️ Late Submissions ({submissionDetails.late.length})
//               </h4>
//               {submissionDetails.late.length === 0 ? (
//                 <p className="text-xs text-slate-400 italic">
//                   No late submissions.
//                 </p>
//               ) : (
//                 <ul className="space-y-1.5">
//                   {submissionDetails.late.map((m, idx) => (
//                     <li
//                       key={idx}
//                       className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
//                     >
//                       👤 {m.name}{" "}
//                       <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded ml-1">
//                         LATE
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             {/* Pending Column */}
//             <div className="bg-rose-50/50 p-4 rounded-xl border border-rose-100">
//               <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider mb-3">
//                 ❌ Missing / Pending ({submissionDetails.pending.length})
//               </h4>
//               {submissionDetails.pending.length === 0 ? (
//                 <p className="text-xs text-slate-400 italic">
//                   All clear! No pending members.
//                 </p>
//               ) : (
//                 <ul className="space-y-1.5">
//                   {submissionDetails.pending.map((m, idx) => (
//                     <li
//                       key={idx}
//                       className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
//                     >
//                       👤 {m.name}{" "}
//                       <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.5 rounded ml-1">
//                         {m.status ? m.status.toUpperCase() : "PENDING"}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Visual Analytic Charts Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
//             <h3 className="text-sm font-extrabold text-slate-800 mb-5 flex items-center gap-1.5">
//               <span>📊</span> Category Volumes
//             </h3>
//             <div className="space-y-4">
//               {projectDistribution.length === 0 ? (
//                 <p className="text-xs text-slate-400 py-6 text-center">
//                   No structural logs found.
//                 </p>
//               ) : (
//                 projectDistribution.map((p, idx) => (
//                   <div key={idx} className="group">
//                     <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
//                       <span className="group-hover:text-blue-900 transition-colors">
//                         {p.project}
//                       </span>
//                       <span className="text-slate-400">{p.count} Logged</span>
//                     </div>
//                     <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] border border-slate-200/50">
//                       <div
//                         style={{ width: `${Math.min(p.count * 20, 100)}%` }}
//                         className="bg-gradient-to-r from-blue-950 to-blue-800 h-full rounded-full border-b-2 border-blue-950 transition-all duration-1000 ease-out"
//                       ></div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
//             <h3 className="text-sm font-extrabold text-slate-800 mb-2 flex items-center gap-1.5">
//               <span>📉</span> Status Progress
//             </h3>
//             <div className="flex-1 flex flex-col justify-center items-center py-4">
//               <div className="w-full bg-slate-100 border border-slate-200/50 rounded-2xl h-7 shadow-[inset_0_2px_5px_rgba(0,0,0,0.1)] overflow-hidden relative p-1">
//                 <div
//                   style={{ width: `${stats.compliance_rate}%` }}
//                   className="bg-gradient-to-r from-emerald-600 to-emerald-500 h-full rounded-xl border-b-2 border-emerald-800 transition-all duration-1000 ease-out"
//                 ></div>
//               </div>
//               <p className="text-sm font-extrabold text-slate-700 mt-4 tracking-tight">
//                 {stats.compliance_rate}% Documented On-Time Form Submissions
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Tabular Performance Logs Feed Container */}
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//           <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
//             <h3 className="text-sm font-extrabold text-slate-800">
//               📋 Filtered Activity Stream ({filteredReports.length})
//             </h3>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-xs border-collapse">
//               <thead>
//                 <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
//                   <th className="p-4">User Identity</th>
//                   <th className="p-4">Category</th>
//                   <th className="p-4 w-1/3">Tasks Completed</th>
//                   <th className="p-4">Blockers Declared</th>
//                   <th className="p-4 text-center">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
//                 {filteredReports.length === 0 ? (
//                   <tr>
//                     <td colSpan="5" className="p-8 text-center text-slate-400">
//                       No matching status logs found for selected filter
//                       variables.
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredReports.map((r) => {
//                     const statusLower = (r.status || "submitted").toLowerCase();
//                     return (
//                       <tr
//                         key={r.id}
//                         className="hover:bg-slate-50/80 transition-colors"
//                       >
//                         {/* Modified Identity Cell to display User Name and Email */}
//                         <td className="p-4">
//                           <div className="font-bold text-slate-800 flex items-center gap-1">
//                             👤 {r.user_name || `User #${r.user_id}`}
//                           </div>
//                           <div className="text-[10px] text-slate-400 font-normal pl-5 mt-0.5">
//                             {r.user_email || "No email available"}
//                           </div>
//                         </td>

//                         <td className="p-4">
//                           <span className="px-2 py-0.5 bg-blue-900 text-white font-bold text-[10px] rounded-md shadow-sm">
//                             {r.project_tag || "—"}
//                           </span>
//                         </td>

//                         <td className="p-4 max-w-xs truncate">
//                           {r.tasks_completed}
//                         </td>

//                         <td
//                           className={`p-4 ${r.blockers && r.blockers.toLowerCase() !== "none" && r.blockers.trim() !== "" ? "text-rose-600 font-bold" : "text-slate-500"}`}
//                         >
//                           {r.blockers || "None"}
//                         </td>

//                         {/* Status Badges updated for all status types */}
//                         <td className="p-4 text-center">
//                           <span
//                             className={`px-2 py-0.5 rounded-md font-bold text-[10px] border uppercase tracking-wide ${
//                               statusLower === "submitted"
//                                 ? "bg-emerald-50 border-emerald-200 text-emerald-700"
//                                 : statusLower === "late" ||
//                                     statusLower === "overdue"
//                                   ? "bg-rose-50 border-rose-200 text-rose-700"
//                                   : "bg-amber-50 border-amber-200 text-amber-700" /* Catch pending entries */
//                             }`}
//                           >
//                             {r.status || "submitted"}
//                           </span>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";

// Helper function to get the current week's Monday as a "YYYY-MM-DD" string
const getNormalizedMonday = () => {
  const today = new Date();
  const day = today.getDay();
  // Adjust if today is Sunday (0) vs other days
  const distanceToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(today.setDate(today.getDate() + distanceToMonday));
  return monday.toISOString().split("T")[0];
};

export default function ManagerDashboard({
  currentUser,
  onLogout,
  changePage,
}) {
  const [reports, setReports] = useState([]);
  // FIX: Dynamic default date instead of hardcoded string
  const [selectedWeek, setSelectedWeek] = useState(getNormalizedMonday());

  // Advanced Filter States
  const [searchMember, setSearchMember] = useState("");
  const [filterProject, setFilterProject] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Main Stats State
  const [stats, setStats] = useState({
    total_reports_submitted: 0,
    compliance_rate: 100,
    pending_members_count: 0,
    late_submissions_count: 0,
  });

  // Specific user lists from backend
  const [submissionDetails, setSubmissionDetails] = useState({
    submitted: [],
    late: [],
    pending: [],
  });

  useEffect(() => {
    fetchTeamReports();
    fetchDashboardStats();
  }, [selectedWeek]);

  const fetchTeamReports = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/manager/reports?week_start_date=${selectedWeek}`,
      );
      setReports(response.data);
    } catch (err) {
      console.error("Failed to fetch team reports");
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/manager/dashboard-stats?week_start_date=${selectedWeek}`,
      );

      if (response.data.stats) {
        setStats(response.data.stats);
      }

      if (response.data.submission_details) {
        setSubmissionDetails(response.data.submission_details);
      }
    } catch (err) {
      console.error("Failed to fetch dashboard stats");
    }
  };

  // Date Validation Rule
  const isDateRangeInvalid = startDate && endDate && startDate > endDate;

  // Extract unique project categories
  const uniqueProjects = [
    "All",
    ...new Set(reports.map((r) => r.project_tag).filter(Boolean)),
  ];

  // Calculate open blockers locally
  const openBlockersCount = reports.filter(
    (r) =>
      r.blockers &&
      r.blockers.toLowerCase() !== "none" &&
      r.blockers.trim() !== "",
  ).length;

  // Calculate project distribution charts locally
  const projectCounts = {};
  reports.forEach((r) => {
    if (r.project_tag) {
      projectCounts[r.project_tag] = (projectCounts[r.project_tag] || 0) + 1;
    }
  });
  const projectDistribution = Object.keys(projectCounts).map((key) => ({
    project: key,
    count: projectCounts[key],
  }));

  // Helper values for generating bar calculations safely
  const onTimeCount = submissionDetails.submitted.length;
  const lateCount = submissionDetails.late.length;
  const pendingCount = submissionDetails.pending.length;
  const grandTotalMembers = onTimeCount + lateCount + pendingCount || 1;

  // Frontend Filter Processing Logic
  const filteredReports = reports.filter((report) => {
    const searchLower = searchMember.toLowerCase();
    const matchesMember =
      report.user_id.toString().includes(searchLower) ||
      (report.user_name &&
        report.user_name.toLowerCase().includes(searchLower)) ||
      (report.user_email &&
        report.user_email.toLowerCase().includes(searchLower));

    const matchesProject =
      filterProject === "All" || report.project_tag === filterProject;

    const reportDate = report.week_start_date;
    const matchesDateRange =
      (!startDate || reportDate >= startDate) &&
      (!endDate || reportDate <= endDate);

    const currentStatus = report.status || "submitted";
    const matchesStatus =
      filterStatus === "All" ||
      currentStatus.toLowerCase() === filterStatus.toLowerCase();

    return matchesMember && matchesProject && matchesDateRange && matchesStatus;
  });

  return (
    <div className="bg-slate-50 min-h-screen font-sans antialiased pb-12">
      <Header currentUser={currentUser} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        {/* Top Control Header Panel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
              📈 Performance Control Center
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Monitor submissions, analytical charts, and review structural
              roadblocks.
            </p>
          </div>

          <button
            onClick={() => changePage("project-management")}
            className="px-5 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm rounded-xl border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all shadow-md cursor-pointer flex items-center gap-2 self-start sm:self-auto"
          >
            ⚙️ Manage Projects Page
          </button>
        </div>

        {/* Live Activity Filters */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
            Live Activity Filters
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">
                Tracking Week
              </label>
              <input
                type="date"
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">
                Team Member (ID / Name)
              </label>
              <input
                type="text"
                placeholder="Search ID, name, email..."
                value={searchMember}
                onChange={(e) => setSearchMember(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">
                Project Category
              </label>
              <select
                value={filterProject}
                onChange={(e) => setFilterProject(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 cursor-pointer font-medium"
              >
                {uniqueProjects.map((proj, i) => (
                  <option key={i} value={proj}>
                    {proj}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">
                Date Range From / To
              </label>
              <div className="grid grid-cols-2 gap-1">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={`p-2 bg-slate-50 border rounded-xl text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-900 ${isDateRangeInvalid ? "border-red-500 bg-red-50" : "border-slate-200"}`}
                />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={`p-2 bg-slate-50 border rounded-xl text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-900 ${isDateRangeInvalid ? "border-red-500 bg-red-50" : "border-slate-200"}`}
                />
              </div>
              {isDateRangeInvalid && (
                <span className="text-[10px] text-red-500 font-bold mt-0.5">
                  ✗ Range error
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">
                Submission Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 cursor-pointer font-medium"
              >
                <option value="All">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="pending">Pending</option>
                <option value="late">Late</option>
              </select>
            </div>
          </div>
        </div>

        {/* Metrics Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-900 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Submitted
            </span>
            <div className="text-3xl font-black text-slate-800 mt-1">
              {stats.total_reports_submitted}
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">
              Includes {stats.late_submissions_count} late entries
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Compliance Rate
            </span>
            <div className="text-3xl font-black text-slate-800 mt-1">
              {stats.compliance_rate}%
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">
              ({stats.pending_members_count} pending team members)
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border-l-4 border-rose-600 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Active Roadblocks
            </span>
            <div className="text-3xl font-black text-rose-600 mt-1">
              {openBlockersCount}
            </div>
          </div>
        </div>

        {/* 📊 VISUAL ANALYTICAL BAR CHARTS CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Chart 1: Submission Compliance Volume Bar Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-800 mb-1 flex items-center gap-1.5">
              📊 Submission Compliance Volume Chart
            </h3>
            <p className="text-[11px] text-slate-400 font-medium mb-6">
              Visual overview comparison of submitted versus missing logs.
            </p>

            <div className="flex items-end justify-around h-48 pt-4 px-2 border-b border-slate-200">
              {/* On-Time Bar */}
              <div className="flex flex-col items-center w-16 group">
                <span className="text-xs font-black text-emerald-600 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {onTimeCount}
                </span>
                <div
                  style={{
                    height: `${(onTimeCount / grandTotalMembers) * 100 || 5}%`,
                  }}
                  className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg shadow-sm group-hover:brightness-95 transition-all min-h-[8px]"
                ></div>
                <span className="text-[10px] font-bold text-slate-500 mt-2 whitespace-nowrap">
                  On-Time
                </span>
              </div>

              {/* Late Bar */}
              <div className="flex flex-col items-center w-16 group">
                <span className="text-xs font-black text-amber-600 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {lateCount}
                </span>
                <div
                  style={{
                    height: `${(lateCount / grandTotalMembers) * 100 || 5}%`,
                  }}
                  className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-lg shadow-sm group-hover:brightness-95 transition-all min-h-[8px]"
                ></div>
                <span className="text-[10px] font-bold text-slate-500 mt-2 whitespace-nowrap">
                  Late Logs
                </span>
              </div>

              {/* Pending Bar */}
              <div className="flex flex-col items-center w-16 group">
                <span className="text-xs font-black text-rose-600 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {pendingCount}
                </span>
                <div
                  style={{
                    height: `${(pendingCount / grandTotalMembers) * 100 || 5}%`,
                  }}
                  className="w-full bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-lg shadow-sm group-hover:brightness-95 transition-all min-h-[8px]"
                ></div>
                <span className="text-[10px] font-bold text-slate-500 mt-2 whitespace-nowrap">
                  Pending
                </span>
              </div>
            </div>
          </div>

          {/* Chart 2: Submission Status Distribution Tracker */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 mb-1 flex items-center gap-1.5">
                📉 Complete Status Distribution Metrics
              </h3>
              <p className="text-[11px] text-slate-400 font-medium mb-6">
                Current structural alignment rate metrics across team
                configurations.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center py-4">
              <div className="w-full bg-slate-100 border border-slate-200/50 rounded-2xl h-8 shadow-[inset_0_2px_5px_rgba(0,0,0,0.1)] overflow-hidden relative p-1">
                <div
                  style={{ width: `${stats.compliance_rate}%` }}
                  className="bg-gradient-to-r from-emerald-600 to-emerald-500 h-full rounded-xl border-b-2 border-emerald-800 transition-all duration-1000 ease-out"
                ></div>
              </div>
              <p className="text-xs font-extrabold text-slate-700 mt-4 tracking-tight text-center">
                🚀 {stats.compliance_rate}% Documented On-Time Form Submissions
                Tracked
              </p>
            </div>
          </div>
        </div>

        {/* Weekly Tracking Member Checklist Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <h3 className="text-sm font-extrabold text-slate-800 mb-4 flex items-center gap-1.5">
            👥 Weekly Tracking Member Checklist (Row Breakdown)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* On-Time Column */}
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3">
                ✅ On-Time Submissions ({onTimeCount})
              </h4>
              {onTimeCount === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  No submissions yet.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {submissionDetails.submitted.map((m, idx) => (
                    <li
                      key={idx}
                      className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      👤 {m.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Late Column */}
            <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-3">
                ⚠️ Late Submissions ({lateCount})
              </h4>
              {lateCount === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  No late submissions.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {submissionDetails.late.map((m, idx) => (
                    <li
                      key={idx}
                      className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      👤 {m.name}{" "}
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded ml-1">
                        LATE
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pending Column */}
            <div className="bg-rose-50/50 p-4 rounded-xl border border-rose-100">
              <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider mb-3">
                ❌ Missing / Pending ({pendingCount})
              </h4>
              {pendingCount === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  All clear! No pending members.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {submissionDetails.pending.map((m, idx) => (
                    <li
                      key={idx}
                      className="text-xs font-semibold text-slate-700 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      👤 {m.name}{" "}
                      <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.5 rounded ml-1">
                        {m.status ? m.status.toUpperCase() : "PENDING"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Project Metrics Visual Tracker */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <h3 className="text-sm font-extrabold text-slate-800 mb-5 flex items-center gap-1.5">
            <span>📊</span> Category Log Volumes
          </h3>
          <div className="space-y-4">
            {projectDistribution.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">
                No structural logs found.
              </p>
            ) : (
              projectDistribution.map((p, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                    <span className="group-hover:text-blue-900 transition-colors">
                      {p.project}
                    </span>
                    <span className="text-slate-400">{p.count} Logged</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] border border-slate-200/50">
                    <div
                      style={{ width: `${Math.min(p.count * 20, 100)}%` }}
                      className="bg-gradient-to-r from-blue-950 to-blue-800 h-full rounded-full border-b-2 border-blue-950 transition-all duration-1000 ease-out"
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Tabular Performance Logs Feed Container */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="text-sm font-extrabold text-slate-800">
              📋 Filtered Activity Stream ({filteredReports.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-4">User Identity</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 w-1/3">Tasks Completed</th>
                  <th className="p-4">Blockers Declared</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
                {filteredReports.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-400">
                      No matching status logs found for selected filter
                      variables.
                    </td>
                  </tr>
                ) : (
                  filteredReports.map((r) => {
                    const statusLower = (r.status || "submitted").toLowerCase();
                    return (
                      <tr
                        key={r.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="p-4">
                          <div className="font-bold text-slate-800 flex items-center gap-1">
                            👤 {r.user_name || `User #${r.user_id}`}
                          </div>
                          <div className="text-[10px] text-slate-400 font-normal pl-5 mt-0.5">
                            {r.user_email || "No email available"}
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="px-2 py-0.5 bg-blue-900 text-white font-bold text-[10px] rounded-md shadow-sm">
                            {r.project_tag || "—"}
                          </span>
                        </td>

                        <td className="p-4 max-w-xs truncate">
                          {r.tasks_completed}
                        </td>

                        <td
                          className={`p-4 ${r.blockers && r.blockers.toLowerCase() !== "none" && r.blockers.trim() !== "" ? "text-rose-600 font-bold" : "text-slate-500"}`}
                        >
                          {r.blockers || "None"}
                        </td>

                        <td className="p-4 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-md font-bold text-[10px] border uppercase tracking-wide ${
                              statusLower === "submitted"
                                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                : statusLower === "late" ||
                                    statusLower === "overdue"
                                  ? "bg-rose-50 border-rose-200 text-rose-700"
                                  : "bg-amber-50 border-amber-200 text-amber-700"
                            }`}
                          >
                            {r.status || "submitted"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}