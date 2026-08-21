import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera,
  CameraOff,
  Video,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  RefreshCw,
  Eye,
  Sliders,
  Plus,
  Minus,
  Check,
  Flame,
  Activity,
} from 'lucide-react';
import { ExerciseGuide, CoachingFeedback, FormStatus } from '../types';
import { speakText, stopSpeaking } from '../lib/audio';

interface CameraCoachViewProps {
  guide: ExerciseGuide;
  onFinishSession: (sessionData: {
    completedReps: number;
    targetReps: number;
    observations: string[];
    corrections: string[];
    durationSeconds: number;
  }) => void;
  onBackToPrescription: () => void;
}

export const CameraCoachView: React.FC<CameraCoachViewProps> = ({
  guide,
  onFinishSession,
  onBackToPrescription,
}) => {
  // Camera & Stream State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [useRealCamera, setUseRealCamera] = useState<boolean>(true);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Exercise & Rep Tracker State
  const [isCoachingActive, setIsCoachingActive] = useState<boolean>(true);
  const [currentRep, setCurrentRep] = useState<number>(1);
  const targetReps = guide.targetReps || 10;
  const [durationSeconds, setDurationSeconds] = useState<number>(0);
  const [voiceAudioEnabled, setVoiceAudioEnabled] = useState<boolean>(true);

  // Active step index simulation
  const [activeStepIndex, setActiveStepIndex] = useState<number>(2);

  // AI Multimodal Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [lastFeedback, setLastFeedback] = useState<CoachingFeedback>({
    exercise: guide.exercise,
    repCount: 1,
    formStatus: 'good',
    confidence: 0.94,
    feedback: 'Your arms are moving smoothly. Keep your back straight.',
    observations: [
      'Forearms aligned with wall',
      'Shoulders relaxed down',
      'Stable trunk posture',
    ],
    corrections: [],
    encouragement: 'Great controlled tempo!',
  });

  const [sessionObservations, setSessionObservations] = useState<string[]>([
    'Good controlled upward arm glide with steady tempo',
  ]);
  const [sessionCorrections, setSessionCorrections] = useState<string[]>([]);

  // Simulation animation state for Demo / Fallback mode
  const [simPosePhase, setSimPosePhase] = useState<number>(0);
  const [simFormScenario, setSimFormScenario] = useState<'good' | 'correction' | 'stop'>('good');
  const animFrameIdRef = useRef<number | null>(null);

  // Timer for session duration
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isCoachingActive) {
      interval = setInterval(() => {
        setDurationSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCoachingActive]);

  // Real Camera initialization
  const startCamera = useCallback(async () => {
    try {
      setCameraError(null);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user',
          },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraActive(true);
        }
      } else {
        setCameraError('Camera API not available in this browser. Using interactive demo vision simulator.');
        setUseRealCamera(false);
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError('Camera permission was denied or unavailable. Using interactive demo vision simulator.');
      setUseRealCamera(false);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    if (useRealCamera) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [useRealCamera, startCamera, stopCamera]);

  // Simulation Canvas Drawing (Virtual Patient Pose for Wall Slides / Sit-to-Stand / Bicep Curl)
  useEffect(() => {
    if (useRealCamera) return;

    let phase = 0;
    const canvas = simCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderSimulator = () => {
      phase = (phase + 0.02) % (Math.PI * 2);
      setSimPosePhase(phase);

      const width = canvas.width;
      const height = canvas.height;

      // Dark clinical studio canvas
      ctx.fillStyle = '#050b14';
      ctx.fillRect(0, 0, width, height);

      // Grid guidelines
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Wall representation on the right
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(width * 0.72, 40, 16, height - 80);

      // Patient figure simulation
      const centerX = width * 0.45;
      const groundY = height * 0.85;
      const progress = (Math.sin(phase) + 1) / 2; // 0 to 1

      // Head
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(centerX, groundY - 260, 22, 0, Math.PI * 2);
      ctx.fill();

      // Torso / Spine line
      const spineDeviation = simFormScenario === 'stop' ? Math.sin(phase) * 20 : 0;
      ctx.strokeStyle = simFormScenario === 'stop' ? '#ef4444' : '#3b82f6';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(centerX, groundY - 238);
      ctx.lineTo(centerX + spineDeviation, groundY - 120);
      ctx.stroke();

      // Legs
      ctx.beginPath();
      ctx.moveTo(centerX + spineDeviation, groundY - 120);
      ctx.lineTo(centerX - 20, groundY);
      ctx.moveTo(centerX + spineDeviation, groundY - 120);
      ctx.lineTo(centerX + 20, groundY);
      ctx.stroke();

      // Arms (Wall slide movement)
      const shoulderY = groundY - 225;
      const armElevation = progress * 100;
      const elbowX = simFormScenario === 'correction' ? centerX + 45 : centerX + 25;
      const elbowY = shoulderY - armElevation * 0.6;
      const handX = width * 0.72 - 6;
      const handY = shoulderY - armElevation - 10;

      // Draw Left Arm & Right Arm with joint markers
      ctx.strokeStyle =
        simFormScenario === 'good' ? '#10b981' : simFormScenario === 'correction' ? '#f59e0b' : '#ef4444';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(centerX, shoulderY);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(handX, handY);
      ctx.stroke();

      // Joints
      ctx.fillStyle = '#ffffff';
      [
        { x: centerX, y: shoulderY },
        { x: elbowX, y: elbowY },
        { x: handX, y: handY },
      ].forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Overlay text on canvas
      ctx.fillStyle = '#64748b';
      ctx.font = '11px system-ui';
      ctx.fillText(`SIMULATED VISION FEED • Phase: ${(progress * 100).toFixed(0)}%`, 16, 28);

      animFrameIdRef.current = requestAnimationFrame(renderSimulator);
    };

    renderSimulator();

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [useRealCamera, simFormScenario]);

  // Capture current video frame as base64 JPEG
  const captureFrameBase64 = (): string | null => {
    let sourceCanvas: HTMLCanvasElement | null = null;

    if (useRealCamera && videoRef.current && cameraActive) {
      const video = videoRef.current;
      if (video.videoWidth === 0 || video.videoHeight === 0) return null;
      const offscreen = canvasRef.current || document.createElement('canvas');
      offscreen.width = video.videoWidth;
      offscreen.height = video.videoHeight;
      const ctx = offscreen.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, offscreen.width, offscreen.height);
        return offscreen.toDataURL('image/jpeg', 0.8);
      }
    } else if (simCanvasRef.current) {
      sourceCanvas = simCanvasRef.current;
      return sourceCanvas.toDataURL('image/jpeg', 0.8);
    }
    return null;
  };

  // Perform AI Frame Analysis
  const handleAnalyzeFrame = async (forcedScenario?: 'good' | 'correction' | 'stop') => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);

    try {
      const frameBase64 = captureFrameBase64();
      const currentScenario = forcedScenario || simFormScenario;

      const response = await fetch('/api/gemini/analyze-frame', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: frameBase64,
          exercise: guide.exercise,
          currentRep,
          targetReps,
          criteria: guide.criteria,
          previousObservations: sessionObservations,
          simulatedPhase: currentScenario,
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis request failed');
      }

      const data: CoachingFeedback = await response.json();
      setLastFeedback(data);

      if (data.observations && data.observations.length > 0) {
        setSessionObservations((prev) => Array.from(new Set([...prev, ...data.observations])));
      }
      if (data.corrections && data.corrections.length > 0) {
        setSessionCorrections((prev) => Array.from(new Set([...prev, ...data.corrections])));
      }

      if (voiceAudioEnabled && data.feedback) {
        speakText(data.feedback, { rate: 1.05 });
      }
    } catch (err) {
      console.error('Frame analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Automatic periodic analysis
  useEffect(() => {
    if (!isCoachingActive) return;

    const interval = setInterval(() => {
      handleAnalyzeFrame();
    }, 4000);

    return () => clearInterval(interval);
  }, [isCoachingActive, currentRep, voiceAudioEnabled, simFormScenario]);

  // Handle Rep Increment
  const handleNextRep = () => {
    if (currentRep < targetReps) {
      const nextRep = currentRep + 1;
      setCurrentRep(nextRep);
      handleAnalyzeFrame();
    } else {
      handleFinishSession();
    }
  };

  const handlePrevRep = () => {
    if (currentRep > 1) {
      setCurrentRep((prev) => prev - 1);
    }
  };

  const handleFinishSession = () => {
    stopSpeaking();
    stopCamera();
    onFinishSession({
      completedReps: currentRep,
      targetReps: targetReps,
      observations: sessionObservations,
      corrections: sessionCorrections,
      durationSeconds,
    });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Kinematic alignment progress values calculated based on form state
  const backAlignmentScore =
    lastFeedback.formStatus === 'good' ? 94 : lastFeedback.formStatus === 'correction' ? 76 : 48;
  const movementSpeedScore =
    lastFeedback.formStatus === 'good' ? 88 : lastFeedback.formStatus === 'correction' ? 82 : 55;
  const jointSymmetryScore =
    lastFeedback.formStatus === 'good' ? 92 : lastFeedback.formStatus === 'correction' ? 70 : 42;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Header / Session Stats Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-3xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToPrescription}
            className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition cursor-pointer"
            title="Back to Prescription Guide"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Active Session
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700">
                Live Coaching
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 leading-tight">
              {guide.exercise}
            </h2>
          </div>
        </div>

        {/* Repetition, Time, Audio Counters */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <div className="text-center">
            <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Duration</span>
            <span className="text-base font-bold text-slate-800 font-mono">
              {formatTime(durationSeconds)}
            </span>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          {/* Rep Counter */}
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Repetition</span>
              <span className="text-xl font-black text-blue-600">
                {currentRep} <span className="text-xs font-semibold text-slate-400">/ {targetReps}</span>
              </span>
            </div>
            <div className="flex flex-col space-y-1 pl-1">
              <button
                id="btn-rep-plus"
                onClick={handleNextRep}
                className="p-1 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition cursor-pointer"
                title="Count Rep"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-rep-minus"
                onClick={handlePrevRep}
                disabled={currentRep <= 1}
                className="p-1 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-30 transition cursor-pointer"
                title="Previous Rep"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Voice Coach Toggle */}
          <button
            onClick={() => setVoiceAudioEnabled(!voiceAudioEnabled)}
            className={`px-3 py-2 rounded-full border text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer ${
              voiceAudioEnabled
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}
            title="Toggle Voice Feedback"
          >
            {voiceAudioEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{voiceAudioEnabled ? 'Voice On' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* BENTO GRID: MAIN COACHING WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* BENTO CELL 1: MAIN CAMERA VIEWPORT (8 COLS) */}
        <div className="lg:col-span-8 bg-black rounded-3xl relative overflow-hidden shadow-xl ring-1 ring-slate-200 flex flex-col min-h-[440px]">
          {/* Hidden Canvas for Frame Grab */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Top Overlays */}
          <div className="absolute top-5 left-5 z-20 flex items-center gap-2.5">
            <div className="px-3 py-1 bg-red-600 text-white text-[10px] font-bold uppercase rounded-md flex items-center gap-1.5 shadow-sm">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>LIVE COACHING</span>
            </div>
            <div className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-md border border-white/20">
              {useRealCamera ? '1080P • WIDE ANGLE' : 'SIMULATED VISION'}
            </div>
            {isAnalyzing && (
              <div className="px-2.5 py-1 bg-blue-500/20 backdrop-blur-md text-blue-300 text-[10px] font-bold uppercase rounded-md border border-blue-400/30 flex items-center gap-1">
                <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                <span>AI Sync</span>
              </div>
            )}
          </div>

          {/* Rep Goal Counter Top Right Overlay */}
          <div className="absolute top-5 right-5 z-20">
            <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center gap-3 text-white shadow-lg">
              <div className="w-10 h-10 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-emerald-500/20">
                <span className="font-bold text-lg">{currentRep}</span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">Repetition</p>
                <p className="text-sm font-bold text-white">Goal: {targetReps}</p>
              </div>
            </div>
          </div>

          {/* Video or Simulator Stream Viewport */}
          <div className="relative flex-1 w-full flex items-center justify-center bg-slate-950 overflow-hidden min-h-[360px]">
            {useRealCamera ? (
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : (
              <canvas
                ref={simCanvasRef}
                width={640}
                height={400}
                className="w-full h-full object-contain"
              />
            )}

            {/* Camera Error / Permission Fallback Alert */}
            {cameraError && useRealCamera && (
              <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center p-6 text-center space-y-3 z-20">
                <ShieldAlert className="w-10 h-10 text-amber-400" />
                <p className="text-sm font-semibold text-white max-w-md">{cameraError}</p>
                <button
                  onClick={() => setUseRealCamera(false)}
                  className="px-4 py-2 rounded-full bg-blue-600 text-white font-semibold text-xs hover:bg-blue-500 transition cursor-pointer"
                >
                  Switch to Interactive Demo Simulator
                </button>
              </div>
            )}

            {/* Subtle Guideline Pose Wireframe (when in Good Form) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 opacity-40 pointer-events-none">
              <svg width="280" height="280" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="20" r="4" fill="#3B82F6" />
                <line x1="50" y1="24" x2="50" y2="50" stroke="#3B82F6" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="50" y1="30" x2="30" y2="15" stroke="#3B82F6" strokeWidth="1.5" />
                <line x1="50" y1="30" x2="70" y2="15" stroke="#3B82F6" strokeWidth="1.5" />
                <circle cx="30" cy="15" r="2.5" fill="#60A5FA" />
                <circle cx="70" cy="15" r="2.5" fill="#60A5FA" />
              </svg>
            </div>

            {/* Gradient Overlay for bottom text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none z-10" />

            {/* Exercise Title Bottom Left Overlay */}
            <div className="absolute bottom-5 left-5 z-20">
              <h2 className="text-white text-2xl sm:text-3xl font-bold tracking-tight">{guide.exercise}</h2>
              <p className="text-blue-300 font-medium text-xs sm:text-sm mt-0.5">
                Target: {guide.goal || 'Mobility & Range of Motion'}
              </p>
            </div>
          </div>

          {/* Bottom Bar inside Video Card for Camera Modes & Fast Form Testing */}
          <div className="p-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20">
            <button
              onClick={() => setUseRealCamera(!useRealCamera)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              {useRealCamera ? <Video className="w-3.5 h-3.5 text-emerald-400" /> : <Sliders className="w-3.5 h-3.5 text-blue-400" />}
              <span>{useRealCamera ? 'Camera: WebCam' : 'Camera: Vision Simulator'}</span>
            </button>

            <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 px-1.5">Sim Scenario:</span>
              <button
                onClick={() => {
                  setSimFormScenario('good');
                  handleAnalyzeFrame('good');
                }}
                className={`px-2 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                  simFormScenario === 'good' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                🟢 Good
              </button>
              <button
                onClick={() => {
                  setSimFormScenario('correction');
                  handleAnalyzeFrame('correction');
                }}
                className={`px-2 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                  simFormScenario === 'correction' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                🟡 Correction
              </button>
              <button
                onClick={() => {
                  setSimFormScenario('stop');
                  handleAnalyzeFrame('stop');
                }}
                className={`px-2 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                  simFormScenario === 'stop' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                🔴 Check
              </button>
            </div>
          </div>
        </div>

        {/* BENTO RIGHT SIDE COLUMN (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* BENTO CELL 2: CURRENT FORM KINEMATICS */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Current Form</h3>
                <p className="text-xs text-slate-500">Live AI Kinematic Tracking</p>
              </div>

              {lastFeedback.formStatus === 'good' && (
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md">
                  GOOD
                </span>
              )}
              {lastFeedback.formStatus === 'correction' && (
                <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-md">
                  CORRECTION
                </span>
              )}
              {lastFeedback.formStatus === 'stop' && (
                <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-[11px] font-bold rounded-md">
                  CHECK POSTURE
                </span>
              )}
              {lastFeedback.formStatus === 'uncertain' && (
                <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[11px] font-bold rounded-md">
                  ALIGN CAMERA
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              {/* Back Alignment Indicator */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500 font-medium">Back Alignment</span>
                  <span className="font-bold text-slate-800">
                    {lastFeedback.formStatus === 'good' ? 'Straight' : lastFeedback.formStatus === 'correction' ? 'Mild Arch' : 'Compensating'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      backAlignmentScore > 80 ? 'bg-emerald-500' : backAlignmentScore > 60 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${backAlignmentScore}%` }}
                  />
                </div>
              </div>

              {/* Movement Speed */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500 font-medium">Movement Speed</span>
                  <span className="font-bold text-slate-800">
                    {lastFeedback.formStatus === 'good' ? 'Controlled' : 'Slightly Fast'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${movementSpeedScore}%` }}
                  />
                </div>
              </div>

              {/* Scapular / Shoulder Elevation */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500 font-medium">Shoulder Relaxation</span>
                  <span className="font-bold text-slate-800">
                    {lastFeedback.formStatus === 'good' ? 'Depressed' : 'Elevated'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      jointSymmetryScore > 80 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${jointSymmetryScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* BENTO CELL 3: STEP-BY-STEP SEQUENCE */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base">Step-by-Step</h3>
              <span className="text-xs text-slate-400 font-medium">Prescribed Guide</span>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
              {guide.steps.map((step, idx) => {
                const isPast = idx < activeStepIndex;
                const isCurrent = idx === activeStepIndex;

                return (
                  <div key={idx} className="flex gap-3 items-start">
                    <div
                      className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs font-bold transition ${
                        isCurrent
                          ? 'bg-blue-600 text-white'
                          : isPast
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {isPast ? <Check className="w-3 h-3" /> : idx + 1}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isCurrent
                          ? 'text-slate-900 font-bold'
                          : isPast
                          ? 'text-slate-400 line-through'
                          : 'text-slate-500'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BENTO CELL 4: FULL-WIDTH LIVE FEEDBACK RIBBON (12 COLS) */}
        <div className="col-span-12 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 text-blue-600">
              <Volume2 className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-0.5">
                Gemini Live Feedback
              </p>
              <p className="text-base sm:text-lg text-slate-800 font-semibold leading-tight">
                &ldquo;{lastFeedback.feedback}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              id="btn-analyze-now"
              onClick={() => handleAnalyzeFrame()}
              disabled={isAnalyzing}
              className="px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 inline mr-1 text-blue-600" />
              <span>Analyze Frame</span>
            </button>

            <button
              id="btn-next-rep"
              onClick={handleNextRep}
              className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition active:scale-95 cursor-pointer"
            >
              <span>{currentRep >= targetReps ? 'Finish & Summary' : `Complete Rep (${currentRep}/${targetReps})`}</span>
            </button>

            <button
              id="btn-finish-session"
              onClick={handleFinishSession}
              className="px-4 py-2.5 bg-rose-50 text-rose-600 font-bold rounded-2xl hover:bg-rose-100 transition text-xs sm:text-sm cursor-pointer"
            >
              Finish Session
            </button>
          </div>
        </div>

        {/* BENTO CELL 5: PRESCRIBED CRITERIA TILES */}
        <div className="col-span-12 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-base">Prescribed Movement Criteria</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">Vision Evaluation Parameters</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {guide.criteria.map((criterion, idx) => {
              const hasWarning = lastFeedback.formStatus === 'correction' && idx === 0;
              const hasFail = lastFeedback.formStatus === 'stop' && idx === 1;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border text-xs space-y-1.5 transition ${
                    hasFail
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : hasWarning
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-slate-400 text-[11px]">Criterion {idx + 1}</span>
                    {hasFail ? (
                      <span className="text-rose-600 font-bold">Needs Care</span>
                    ) : hasWarning ? (
                      <span className="text-amber-600 font-bold">Minor Deviation</span>
                    ) : (
                      <span className="text-emerald-600 font-bold">Aligned</span>
                    )}
                  </div>
                  <p className="font-medium leading-relaxed">{criterion}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
