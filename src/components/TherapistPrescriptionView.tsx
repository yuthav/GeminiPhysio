import React, { useState } from 'react';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  RefreshCw,
  FileText,
  Activity,
  Dumbbell,
  UserCheck,
  MoveUp,
  ShieldCheck,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { ExercisePreset, ExerciseGuide } from '../types';
import { EXERCISE_PRESETS } from '../data/exercises';
import { speakText, stopSpeaking } from '../lib/audio';

interface TherapistPrescriptionViewProps {
  currentPrescription: string;
  onChangePrescription: (text: string) => void;
  selectedPreset: ExercisePreset;
  onSelectPreset: (preset: ExercisePreset) => void;
  guide: ExerciseGuide | null;
  isLoadingGuide: boolean;
  onGenerateGuide: () => void;
  onStartCoaching: () => void;
  onTryDemo: () => void;
}

export const TherapistPrescriptionView: React.FC<TherapistPrescriptionViewProps> = ({
  currentPrescription,
  onChangePrescription,
  selectedPreset,
  onSelectPreset,
  guide,
  isLoadingGuide,
  onGenerateGuide,
  onStartCoaching,
  onTryDemo,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const handleToggleVoice = () => {
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
    } else {
      const textToSpeak =
        guide?.spokenGuidance ||
        (guide
          ? `Ready? Let's begin ${guide.exercise}. Goal is to ${guide.goal}. How to perform: ${guide.steps.join('. ')}. Remember: ${guide.safety}.`
          : 'Ready? Stand facing the wall. Place your forearms against the wall. Keep your back straight. Slowly slide your arms upward. Good. Keep going. Now slowly return.');

      setIsPlayingAudio(true);
      speakText(textToSpeak, {
        onEnd: () => setIsPlayingAudio(false),
      });
    }
  };

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'MoveUp':
        return <MoveUp className="w-4 h-4" />;
      case 'UserCheck':
        return <UserCheck className="w-4 h-4" />;
      case 'Dumbbell':
        return <Dumbbell className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-7xl mx-auto">
      {/* BENTO HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>AI-Powered Remote Physical Therapy</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Gemini <span className="text-blue-600">Physio Coach</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              Your therapist prescribes the correct clinical exercise protocol. Gemini watches your form and provides live visual and audio coaching in real-time.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="btn-hero-start"
                onClick={() => {
                  if (guide) {
                    onStartCoaching();
                  } else {
                    onGenerateGuide();
                  }
                }}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-xs active:scale-[0.98] transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{guide ? 'Start AI Coaching' : 'Start Exercise'}</span>
              </button>

              <button
                id="btn-hero-try-demo"
                onClick={onTryDemo}
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 shadow-xs active:scale-[0.98] transition cursor-pointer"
              >
                <Zap className="w-4 h-4 text-blue-600" />
                <span>Try Demo Flow</span>
              </button>
            </div>
          </div>

          {/* Quick Bento Stats Pill Group */}
          <div className="grid grid-cols-2 gap-3 lg:w-72 shrink-0">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Mode</span>
              <span className="text-sm font-bold text-slate-800">Multimodal Vision</span>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Dosage</span>
              <span className="text-sm font-bold text-blue-600">10 Reps × 2/day</span>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 col-span-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-600" /> Clinical Safety Protocol
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                ACTIVE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID: PRESCRIPTION & GUIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Therapist Prescription Input (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold">1</span>
                <h2 className="text-lg font-bold text-slate-900">Therapist Prescription</h2>
              </div>
              <span className="text-xs text-slate-400 font-medium">Step 1</span>
            </div>

            {/* Exercise Preset Selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Clinical Exercise Presets:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {EXERCISE_PRESETS.map((preset) => {
                  const isSelected = selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      id={`preset-btn-${preset.id}`}
                      onClick={() => onSelectPreset(preset)}
                      className={`flex flex-col items-center text-center p-3 rounded-2xl border text-xs font-semibold transition cursor-pointer ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/80 text-blue-900 shadow-xs ring-1 ring-blue-600'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`p-2 rounded-xl mb-1.5 ${isSelected ? 'bg-blue-200/80 text-blue-800' : 'bg-slate-100 text-slate-500'}`}>
                        {getPresetIcon(preset.iconName)}
                      </div>
                      <span className="leading-tight">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Natural Language Prescription Input Area */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="therapist-input" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Therapist Clinical Notes:
                </label>
                <button
                  onClick={() => onChangePrescription(selectedPreset.defaultPrescription)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                >
                  Reset preset text
                </button>
              </div>

              <div className="relative">
                <textarea
                  id="therapist-input"
                  rows={6}
                  value={currentPrescription}
                  onChange={(e) => onChangePrescription(e.target.value)}
                  placeholder="e.g. Patient has limited shoulder mobility. Perform wall slides. Stand facing the wall with forearms against the wall. Slowly slide arms upward keeping back straight..."
                  className="w-full rounded-2xl border border-slate-300 p-3.5 text-sm text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition resize-none leading-relaxed bg-slate-50/50"
                />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Free-form natural language notes are parsed by Gemini into structured movement goals, numbered cues, and vision verification points.
              </p>
            </div>

            {/* Generate Exercise Guide Button */}
            <div>
              <button
                id="btn-generate-guide"
                onClick={onGenerateGuide}
                disabled={isLoadingGuide || !currentPrescription.trim()}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs transition cursor-pointer"
              >
                {isLoadingGuide ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Gemini is generating guide...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-blue-200" />
                    <span>Generate Patient Guide</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Generated Patient-Friendly Exercise Guide Bento Card (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {guide ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
              {/* Header Title */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600">
                    Patient Exercise Guide
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                    {guide.exercise}
                  </h2>
                </div>
                <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
                  <Flame className="w-4 h-4 text-blue-600" />
                  <span>{guide.prescription}</span>
                </div>
              </div>

              {/* Goal Bento Tile */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Clinical Goal
                </span>
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                  {guide.goal}
                </p>
              </div>

              {/* How to Perform: Numbered Steps in Bento arrangement */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Step-by-Step Instructions
                </span>
                <div className="space-y-2.5">
                  {guide.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-sm text-slate-700 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Movement Criteria Gemini will watch for */}
              {guide.criteria && guide.criteria.length > 0 && (
                <div className="bg-blue-50/60 rounded-2xl p-4 border border-blue-200/70 space-y-2.5">
                  <span className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center">
                    <Activity className="w-4 h-4 mr-1.5 text-blue-600" />
                    AI Vision Coaching Focus:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {guide.criteria.map((crit, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 bg-white/80 p-2 rounded-xl border border-blue-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="font-medium">{crit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Safety Precaution */}
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200/80 flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 space-y-0.5">
                  <span className="font-bold block">Safety Precaution</span>
                  <p className="leading-relaxed">{guide.safety}</p>
                </div>
              </div>

              {/* Action Buttons: Read Aloud & Start Coaching */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  id="btn-read-aloud"
                  onClick={handleToggleVoice}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <VolumeX className="w-4 h-4 text-rose-600" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-blue-600" />
                      <span>Read Instructions Aloud</span>
                    </>
                  )}
                </button>

                <button
                  id="btn-start-ai-coaching"
                  onClick={onStartCoaching}
                  className="w-full sm:flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-blue-600 text-white text-sm sm:text-base font-bold hover:bg-blue-700 shadow-xs active:scale-[0.98] transition cursor-pointer"
                >
                  <span>Start AI Coaching</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Placeholder State before Guide is generated */
            <div className="h-full min-h-[380px] rounded-3xl border-2 border-dashed border-slate-200 bg-white p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs">
                <FileText className="w-7 h-7" />
              </div>
              <div className="max-w-md space-y-1">
                <h3 className="text-base font-bold text-slate-800">No Exercise Guide Generated Yet</h3>
                <p className="text-xs text-slate-500">
                  Click <strong className="text-slate-700">"Generate Patient Guide"</strong> or select one of the presets to generate structured instructions and AI vision criteria.
                </p>
              </div>
              <button
                onClick={onGenerateGuide}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Auto-Generate Now</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
