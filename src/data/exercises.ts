import { ExercisePreset } from '../types';

export const EXERCISE_PRESETS: ExercisePreset[] = [
  {
    id: 'wall-slides',
    name: 'Wall Slides',
    category: 'Shoulder & Upper Back',
    defaultPrescription: 'Patient has limited right shoulder mobility. Perform wall slides. Stand facing the wall with your forearms against the wall. Slowly slide both arms upward while keeping your back straight. Stop if you feel pain. Perform 10 repetitions, twice a day.',
    targetReps: 10,
    frequency: '2 times / day',
    focusPoints: [
      'Arm movement & symmetry',
      'Shoulder position (avoid shrugging)',
      'Controlled cadence & straight back'
    ],
    description: 'Improves active shoulder elevation and scapular mobility against a flat vertical plane.',
    iconName: 'MoveUp',
    simulatedPose: 'wall-slides',
  },
  {
    id: 'sit-to-stand',
    name: 'Sit-to-Stand',
    category: 'Lower Body & Functional Mobility',
    defaultPrescription: 'Patient recovering from lower extremity rehab. Perform sit-to-stand chair squats. Sit upright in a sturdy chair with feet flat, shoulder-width apart. Stand up smoothly without using arm momentum, knees tracking over toes. Slowly lower back down with control. Perform 8 repetitions, twice a day.',
    targetReps: 8,
    frequency: '2 times / day',
    focusPoints: [
      'Foot placement & hip-width stance',
      'Controlled descent onto chair',
      'Knee alignment tracking over toes',
      'Upright trunk & spine'
    ],
    description: 'Builds quadriceps, gluteal strength, and functional chair-transfer mechanics.',
    iconName: 'UserCheck',
    simulatedPose: 'sit-to-stand',
  },
  {
    id: 'bicep-curl',
    name: 'Bicep Curl',
    category: 'Elbow & Arm Rehab',
    defaultPrescription: 'Patient building elbow flexion stability and tendon recovery. Stand tall holding light resistance. Keep elbows pinned close to your torso. Slowly curl hands upward toward shoulders without swinging back. Slowly lower down to full extension. Perform 10 repetitions, twice a day.',
    targetReps: 10,
    frequency: '2 times / day',
    focusPoints: [
      'Elbow stability (keep pinned at sides)',
      'Controlled eccentric descent',
      'Full pain-free range of motion',
      'No torso or back swaying'
    ],
    description: 'Isolates elbow flexors with controlled tempo to promote tendon remodeling and muscular endurance.',
    iconName: 'Dumbbell',
    simulatedPose: 'bicep-curl',
  },
];

export const DEFAULT_DEMO_PRESCRIPTION = EXERCISE_PRESETS[0].defaultPrescription;

export const INITIAL_SAMPLE_HISTORY = [
  {
    id: 'hist-1',
    date: 'Yesterday, 4:15 PM',
    exercise: 'Wall Slides',
    completed: '10 / 10 repetitions',
    completedReps: 10,
    targetReps: 10,
    overallForm: 'Excellent',
    completionRate: 100,
    durationSeconds: 94,
    coachingObservations: [
      'Maintained consistent forearm contact with wall throughout',
      'Good shoulder depression observed on repetitions 1 through 8',
      'Controlled 3-second descent on all reps'
    ],
    patientTakeaway: 'Great consistency. Keep reminding yourself to exhale as your arms reach peak height.',
    therapistReview: {
      summary: 'Patient achieved full 10/10 prescribed reps for Wall Slides with high adherence to kinetic pacing.',
      formQuality: 'Symmetric scapular upward rotation without compensatory lumbar extension.',
      recommendations: 'Progression ready: Patient may trial lightweight resistance loop on wrists if pain-free.',
      complianceGrade: 'Full Adherence (100%)'
    }
  }
];
