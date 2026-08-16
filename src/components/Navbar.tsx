import React from 'react';
import { Compass, Sparkles, Network, BookMarked, FileText, Settings, LayoutDashboard, Search, Database, HardDriveUpload } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeInvestigationTitle?: string;
  isDemo?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  activeInvestigationTitle,
  isDemo,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new-investigation', label: 'New Investigation', icon: Search },
    { id: 'blindspot-map', label: 'Blindspot Map', icon: Network },
    { id: 'my-discoveries', label: 'My Discoveries', icon: BookMarked },
    { id: 'research-library', label: 'Research Library', icon: HardDriveUpload },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'arch', label: 'Graph Arch', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 text-slate-100 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('homepage')}>
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/10 geometric-corner-tl group-hover:border-cyan-400 transition-colors">
              <Compass className="w-5 h-5 text-cyan-400 transition-transform group-hover:rotate-45 duration-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-bold tracking-widest bg-gradient-to-r from-slate-100 via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                  BLINDSPOT CARTOGRAPHER
                </span>
                {isDemo && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold tracking-wider uppercase">
                    DEMO DATA
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 font-sans tracking-wide hidden sm:block">
                Mapping the gaps in human knowledge
              </p>
            </div>
          </div>

          {/* Current Active Investigation Context */}
          {activeInvestigationTitle && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-xs text-slate-300 max-w-xs truncate font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-500 uppercase text-[10px]">Active:</span>
              <span className="font-medium text-cyan-300 truncate">{activeInvestigationTitle}</span>
            </div>
          )}

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/10 font-mono'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Scrollable Sub-nav */}
      <div className="md:hidden flex items-center overflow-x-auto px-4 py-2 border-t border-slate-900 bg-slate-950/95 scrollbar-none space-x-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 bg-slate-900/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
