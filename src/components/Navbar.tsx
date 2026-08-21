import React from 'react';
import { Activity, Camera, ClipboardList, History, Sparkles, Volume2 } from 'lucide-react';
import { AppTab } from '../types';

interface NavbarProps {
  currentTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onTryDemo: () => void;
  isAiReady?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onTryDemo,
  isAiReady = true,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Product Name */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none"
            onClick={() => onSelectTab('prescribe')}
          >
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xs">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Gemini <span className="text-blue-600">Physio</span>
              </span>
            </div>
          </div>

          {/* Navigation Tabs - Bento header style */}
          <nav className="flex items-center space-x-1 sm:space-x-8 h-full">
            <button
              id="nav-tab-prescribe"
              onClick={() => onSelectTab('prescribe')}
              className={`h-16 px-2 text-sm font-semibold border-b-2 flex items-center space-x-2 transition-colors cursor-pointer ${
                currentTab === 'prescribe'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Prescription</span>
            </button>

            <button
              id="nav-tab-coach"
              onClick={() => onSelectTab('coach')}
              className={`h-16 px-2 text-sm font-semibold border-b-2 flex items-center space-x-2 transition-colors cursor-pointer ${
                currentTab === 'coach'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>AI Coach</span>
            </button>

            <button
              id="nav-tab-history"
              onClick={() => onSelectTab('history')}
              className={`h-16 px-2 text-sm font-semibold border-b-2 flex items-center space-x-2 transition-colors cursor-pointer ${
                currentTab === 'history'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <History className="w-4 h-4" />
              <span>History</span>
            </button>
          </nav>

          {/* Right Action: Try Demo */}
          <div className="flex items-center space-x-3">
            <button
              id="btn-try-demo-nav"
              onClick={onTryDemo}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition shadow-xs active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-200" />
              <span>TRY DEMO</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
