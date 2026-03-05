import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Users, Trophy, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function AppLayout() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'pt' : i18n.language === 'pt' ? 'es' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/compare', icon: Users, label: t('compare') },
    { path: '/league', icon: Trophy, label: t('league') },
  ];

  return (
    <div className="flex h-screen bg-[#0a1428] text-white overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#09101d] border-r border-[#1e2328] transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 flex flex-col",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#1e2328]">
          <div className="flex items-center space-x-2">
            <Trophy className="w-8 h-8 text-[#c8aa6e]" />
            <span className="text-xl font-bold font-serif tracking-wider text-[#c8aa6e]">LoLTracker</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-[#1e2328] text-[#c8aa6e]"
                    : "text-gray-400 hover:bg-[#1e2328]/50 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1e2328]">
          <button
            onClick={toggleLanguage}
            className="flex items-center w-full space-x-3 px-4 py-3 text-gray-400 hover:text-white rounded-lg hover:bg-[#1e2328]/50 transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="font-medium uppercase">{i18n.language}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-[#09101d] border-b border-[#1e2328]">
          <div className="flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-[#c8aa6e]" />
            <span className="text-lg font-bold font-serif tracking-wider text-[#c8aa6e]">LoLTracker</span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
