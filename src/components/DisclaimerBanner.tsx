import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <aside aria-label="Clinical Notice" className="bg-amber-50/90 border-b border-amber-200/80 px-4 py-2 text-center text-xs text-amber-900 flex items-center justify-center space-x-2">
      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
      <p className="font-normal">
        <strong className="font-semibold">Clinical Notice:</strong> Gemini Physio Coach provides AI-assisted exercise guidance and does not replace professional medical advice. Always follow your licensed physical therapist's instructions and stop if you feel pain.
      </p>
    </aside>
  );
};
