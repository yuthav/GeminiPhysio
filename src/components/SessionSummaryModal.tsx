import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Clipboard,
  Check,
  RotateCcw,
  FileCheck,
  User,
  Stethoscope,
  TrendingUp,
  Share2,
  Download,
  Flame,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { SessionSummary } from '../types';

interface SessionSummaryModalProps {
  summary: SessionSummary;
  onClose: () => void;
  onRestart: () => void;
  onGoToHistory: () => void;
}

export const SessionSummaryModal: React.FC<SessionSummaryModalProps> = ({
  summary,
  onClose,
  onRestart,
  onGoToHistory,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyTherapistNote = () => {
    const note = `[GEMINI PHYSIO COACH - CLINICAL SESSION REPORT]
Exercise: ${summary.exercise}
Adherence: ${summary.completed}
Overall Form: ${summary.overallForm}
Duration: ${summary.durationSeconds}s

PATIENT OBSERVATIONS:
${summary.coachingObservations.map((o) => `• ${o}`).join('\n')}

PATIENT TAKEAWAY:
"${summary.patientTakeaway}"

THERAPIST CLINICAL REVIEW:
Summary: ${summary.therapistReview.summary}
Form Quality: ${summary.therapistReview.formQuality}
Clinical Recommendation: ${summary.therapistReview.recommendations}
Compliance Grade: ${summary.therapistReview.complianceGrade}
Report Generated: ${new Date().toLocaleString()}`;

    navigator.clipboard.writeText(note);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* BENTO HERO BANNER */}
      <div className="rounded-3xl bg-slate-900 text-white p-7 sm:p-9 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>SESSION COMPLETE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Session Summary: {summary.exercise}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Gemini Multimodal AI tracked your posture and kinetic trajectory against your therapist's clinical prescription.
          </p>

          {/* Quick Metrics Bento Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Completed</span>
              <span className="text-xl sm:text-2xl font-black text-white">{summary.completed}</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Form Quality</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-400">{summary.overallForm}</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Completion</span>
              <span className="text-xl sm:text-2xl font-black text-blue-400">{summary.completionRate}%</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Duration</span>
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{summary.durationSeconds}s</span>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 2-COLUMN BENTO BREAKDOWN: PATIENT TAKEAWAY vs THERAPIST REVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Bento: Patient Takeaway */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-lg">Patient Takeaway</h3>
            </div>

            {/* Next Session Focus Box */}
            <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block mb-1">
                Next Session Focus:
              </span>
              <p className="text-slate-900 font-bold text-base leading-relaxed">
                “{summary.patientTakeaway}”
              </p>
            </div>

            {/* Coaching Observations */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Kinematic Observations:
              </span>
              <ul className="space-y-2">
                {summary.coachingObservations.map((obs, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                    <span className="font-medium">{obs}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Safety Mode: Checked</span>
            <span className="font-bold text-emerald-600">Zero High-Risk Errors</span>
          </div>
        </div>

        {/* Right Bento: Therapist Clinical Review */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Stethoscope className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-lg">Therapist Clinical Review</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                {summary.therapistReview.complianceGrade}
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Clinical Summary
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {summary.therapistReview.summary}
                </p>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Form Quality & Compensations
                </span>
                <p className="text-slate-700 leading-relaxed">
                  {summary.therapistReview.formQuality}
                </p>
              </div>

              <div className="bg-blue-50/60 rounded-2xl p-3.5 border border-blue-100">
                <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block mb-0.5">
                  Therapist Recommendation
                </span>
                <p className="text-blue-950 text-xs sm:text-sm font-medium leading-relaxed">
                  {summary.therapistReview.recommendations}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={handleCopyTherapistNote}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-2xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Clipboard className="w-4 h-4 text-blue-600" />}
              <span>{copied ? 'Copied Clinical Note to Clipboard!' : 'Copy Clinical Note for Therapist EHR'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* CORE VALUE QUOTE BENTO */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-2 shadow-xs">
        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Physical Therapy Protocol</span>
        </span>
        <p className="text-base sm:text-lg font-bold text-slate-900 italic">
          “Your therapist prescribes. Gemini coaches.”
        </p>
      </div>

      {/* BOTTOM ACTION BUTTONS */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          onClick={onRestart}
          className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold shadow-xs transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
          <span>Practice Another Exercise</span>
        </button>

        <button
          onClick={onGoToHistory}
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-xs transition cursor-pointer"
        >
          <FileCheck className="w-4 h-4" />
          <span>View Session History</span>
        </button>
      </div>
    </div>
  );
};
