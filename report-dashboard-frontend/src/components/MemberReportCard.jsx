import React from "react";

export default function MemberReportCard({ report, onStartEditing }) {
  
  const currentTime = new Date();
  const deadlineTime = new Date(report.deadline); // Make sure backend sends report.deadline
  
  const isBeforeDeadline = currentTime < deadlineTime;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
      <div>
        <h4 className="font-bold text-slate-800">Weekly Report - {report.week_start_date}</h4>
        <p className="text-xs text-slate-500">Deadline: {deadlineTime.toLocaleString()}</p>
      </div>

      {/* 3D Button with active validation state */}
      {isBeforeDeadline ? (
        <button
          onClick={() => onStartEditing(report)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-xs rounded-lg border-b-2 border-amber-700 active:border-b-0 active:translate-y-[2px] transition-all cursor-pointer"
        >
          ✏️ Edit Report
        </button>
      ) : (
        <span className="px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[11px] rounded-lg uppercase tracking-wider">
          🔒 Locked (Past Deadline)
        </span>
      )}
    </div>
  );
}