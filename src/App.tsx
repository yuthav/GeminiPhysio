/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { TherapistPrescriptionView } from './components/TherapistPrescriptionView';
import { CameraCoachView } from './components/CameraCoachView';
import { SessionSummaryModal } from './components/SessionSummaryModal';
import { HistoryView } from './components/HistoryView';
import { AppTab, ExercisePreset, ExerciseGuide, SessionSummary } from './types';
import { EXERCISE_PRESETS, DEFAULT_DEMO_PRESCRIPTION, INITIAL_SAMPLE_HISTORY } from './data/exercises';

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<AppTab>('prescribe');

  // Exercise & Prescription State
  const [selectedPreset, setSelectedPreset] = useState<ExercisePreset>(EXERCISE_PRESETS[0]);
  const [prescriptionText, setPrescriptionText] = useState<string>(DEFAULT_DEMO_PRESCRIPTION);
  const [guide, setGuide] = useState<ExerciseGuide | null>({
    exercise: 'Wall Slides',
    goal: 'Improve shoulder mobility and scapular elevation range of motion.',
    steps: [
      'Stand facing the wall with feet hip-width apart.',
      'Place your forearms flat against the wall.',
      'Keep your back straight and core gently engaged.',
      'Slowly slide your arms upward along the wall.',
      'Move only within a comfortable pain-free range.',
      'Slowly return to the starting position.',
    ],
    prescription: '10 repetitions × 2 times/day',
    targetReps: 10,
    setsFrequency: '2 times/day',
    safety: 'Stop if you experience significant pain and follow your therapist’s guidance.',
    spokenGuidance:
      'Ready? Stand facing the wall. Place your forearms against the wall. Keep your back straight. Slowly slide your arms upward. Good. Keep going. Now slowly return.',
    criteria: [
      'Forearms maintain contact with wall',
      'Shoulders remain down (no shrugging)',
      'Torso remains upright without hyperextending back',
      'Controlled 3-second upward and downward pace',
    ],
  });
  const [isLoadingGuide, setIsLoadingGuide] = useState<boolean>(false);

  // Active Completed Summary Modal
  const [activeSummary, setActiveSummary] = useState<SessionSummary | null>(null);

  // Session History (stored in localStorage)
  const [history, setHistory] = useState<SessionSummary[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('gemini_physio_history');
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load history:', e);
      }
    }
    return INITIAL_SAMPLE_HISTORY;
  });

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gemini_physio_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history:', e);
    }
  }, [history]);

  // Handle Preset Change
  const handleSelectPreset = (preset: ExercisePreset) => {
    setSelectedPreset(preset);
    setPrescriptionText(preset.defaultPrescription);
  };

  // Generate Exercise Guide via API
  const handleGenerateGuide = async () => {
    setIsLoadingGuide(true);
    try {
      const response = await fetch('/api/gemini/generate-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prescriptionText,
          exerciseName: selectedPreset.name,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate exercise guide');
      }

      const data: ExerciseGuide = await response.json();
      setGuide(data);
    } catch (err) {
      console.error('Error generating guide:', err);
    } finally {
      setIsLoadingGuide(false);
    }
  };

  // Finish session & generate summary
  const handleFinishSession = async (sessionData: {
    completedReps: number;
    targetReps: number;
    observations: string[];
    corrections: string[];
    durationSeconds: number;
  }) => {
    try {
      const response = await fetch('/api/gemini/session-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exercise: guide?.exercise || selectedPreset.name,
          completedReps: sessionData.completedReps,
          targetReps: sessionData.targetReps,
          durationSeconds: sessionData.durationSeconds,
          observationsHistory: sessionData.observations,
          correctionsHistory: sessionData.corrections,
          prescription: guide?.prescription || selectedPreset.defaultPrescription,
        }),
      });

      let summaryData: SessionSummary;
      if (response.ok) {
        summaryData = await response.json();
      } else {
        // Fallback
        summaryData = {
          exercise: guide?.exercise || selectedPreset.name,
          completed: `${sessionData.completedReps} / ${sessionData.targetReps} repetitions`,
          completedReps: sessionData.completedReps,
          targetReps: sessionData.targetReps,
          overallForm: 'Generally good',
          completionRate: Math.round((sessionData.completedReps / sessionData.targetReps) * 100),
          durationSeconds: sessionData.durationSeconds,
          coachingObservations: [
            'Good controlled movement',
            'Slight tendency to raise shoulders',
            'Movement became faster during final repetitions',
          ],
          patientTakeaway: 'Slow down slightly and keep your shoulders relaxed during the next session.',
          therapistReview: {
            summary: `Patient completed ${sessionData.completedReps} of ${sessionData.targetReps} repetitions for ${guide?.exercise || 'Wall Slides'}.`,
            formQuality: 'Generally good form with mild shoulder shrug at end range.',
            recommendations: 'Continue current volume. Cue scapular depression before upward glide.',
            complianceGrade: 'High Compliance (80%+)',
          },
        };
      }

      const completeSummary: SessionSummary = {
        ...summaryData,
        id: `sess-${Date.now()}`,
        date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        completedReps: sessionData.completedReps,
        targetReps: sessionData.targetReps,
        durationSeconds: sessionData.durationSeconds,
      };

      setActiveSummary(completeSummary);
      setHistory((prev) => [completeSummary, ...prev]);
    } catch (err) {
      console.error('Error generating session summary:', err);
    }
  };

  // TRY DEMO one-click flow
  const handleTryDemo = () => {
    setSelectedPreset(EXERCISE_PRESETS[0]);
    setPrescriptionText(EXERCISE_PRESETS[0].defaultPrescription);
    setCurrentTab('coach');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Safety Clinical Notice */}
      <DisclaimerBanner />

      {/* Main Top Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setActiveSummary(null);
          setCurrentTab(tab);
        }}
        onTryDemo={handleTryDemo}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeSummary ? (
          <SessionSummaryModal
            summary={activeSummary}
            onClose={() => setActiveSummary(null)}
            onRestart={() => {
              setActiveSummary(null);
              setCurrentTab('prescribe');
            }}
            onGoToHistory={() => {
              setActiveSummary(null);
              setCurrentTab('history');
            }}
          />
        ) : currentTab === 'prescribe' ? (
          <TherapistPrescriptionView
            currentPrescription={prescriptionText}
            onChangePrescription={setPrescriptionText}
            selectedPreset={selectedPreset}
            onSelectPreset={handleSelectPreset}
            guide={guide}
            isLoadingGuide={isLoadingGuide}
            onGenerateGuide={handleGenerateGuide}
            onStartCoaching={() => setCurrentTab('coach')}
            onTryDemo={handleTryDemo}
          />
        ) : currentTab === 'coach' ? (
          guide ? (
            <CameraCoachView
              guide={guide}
              onFinishSession={handleFinishSession}
              onBackToPrescription={() => setCurrentTab('prescribe')}
            />
          ) : (
            <div className="text-center py-16 space-y-4">
              <p className="text-slate-600 font-medium">Please generate an exercise guide first.</p>
              <button
                onClick={() => setCurrentTab('prescribe')}
                className="px-5 py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm"
              >
                Go to Step 1: Prescription
              </button>
            </div>
          )
        ) : (
          <HistoryView
            history={history}
            onSelectSession={(session) => setActiveSummary(session)}
            onNewSession={() => {
              setActiveSummary(null);
              setCurrentTab('prescribe');
            }}
            onClearHistory={() => setHistory([])}
          />
        )}
      </main>

      {/* Bento Clinical Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-800">Gemini Physio</span>
            <span>•</span>
            <span>Multimodal Vision Physical Therapy Coach</span>
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            AI guidance only. Not a replacement for professional clinical advice. Stop if you feel pain.
          </div>
        </div>
      </footer>
    </div>
  );
}
