import React, { useState } from 'react';
import {
  History,
  Calendar,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  Clipboard,
  Check,
  Plus,
  Activity,
  Flame,
  Award,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SessionSummary } from '../types';

interface HistoryViewProps {
  history: SessionSummary[];
  onSelectSession: (session: SessionSummary) => void;
  onNewSession: () => void;
  onClearHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onSelectSession,
  onNewSession,
  onClearHistory,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (session: SessionSummary, e: React.MouseEvent) => {
    e.stopPropagation();
    const note = `[GEMINI PHYSIO COACH - CLINICAL REPORT]
Date: ${session.date || 'Recent'}
Exercise: ${session.exercise}
Adherence: ${session.completed} (${session.completionRate}%)
Overall Form: ${session.overallForm}
Therapist Summary: ${session.therapistReview.summary}
Recommendations: ${session.therapistReview.recommendations}`;

    navigator.clipboard.writeText(note);
    setCopiedId(session.id || 'current');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Header Bento Tile */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Exercise Session History
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
              {history.length} {history.length === 1 ? 'Session' : 'Sessions'}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Clinical adherence logs and multimodal kinematic observations.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Log</span>
            </button>
          )}

          <button
            onClick={onNewSession}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Start New Exercise</span>
          </button>
        </div>
      </div>

      {/* History Bento Cards List or Empty State */}
      {history.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {history.map((session, index) => (
            <div
              key={session.id || index}
              onClick={() => onSelectSession(session)}
              className="bg-white rounded-3xl border border-slate-200 hover:border-blue-300 p-6 shadow-xs hover:shadow-md transition cursor-pointer group space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{session.date || 'Today'}</span>
                    <span>•</span>
                    <span>Duration: {session.durationSeconds}s</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">
                    {session.exercise}
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{session.completed}</span>
                  </span>

                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                    {session.overallForm}
                  </span>
                </div>
              </div>

              {/* Patient takeaway snippet */}
              <div className="bg-slate-50 rounded-2xl p-4 text-xs sm:text-sm text-slate-700 flex items-start justify-between gap-3 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block mb-0.5">Takeaway for Next Session:</span>
                  <p className="italic text-slate-600">“{session.patientTakeaway}”</p>
                </div>

                <button
                  onClick={(e) => handleCopy(session, e)}
                  className="shrink-0 p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition cursor-pointer"
                  title="Copy Report"
                >
                  {copiedId === (session.id || 'current') ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Clipboard className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Therapist note snippet */}
              <div className="pt-1 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center font-semibold">
                  <Stethoscope className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
                  Therapist Note: {session.therapistReview.complianceGrade}
                </span>
                <span className="inline-flex items-center text-blue-600 font-bold group-hover:translate-x-1 transition">
                  <span>View Clinical Report</span>
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
            <History className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-bold text-slate-800">No Exercise Sessions Logged</h3>
            <p className="text-xs text-slate-500">
              When you complete an AI-coached exercise with Gemini, your adherence, kinematics observations, and therapist review reports will be logged here.
            </p>
          </div>
          <button
            onClick={onNewSession}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start First Exercise Session</span>
          </button>
        </div>
      )}
    </div>
  );
};
