import React from 'react';
import { Home, Map, Library, BarChart3, Swords, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Screen } from '@/src/types';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function Layout({ children, activeScreen, onScreenChange }: LayoutProps) {
  const navItems = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'path', label: 'Lộ trình', icon: Map },
    { id: 'library', label: 'Thư viện', icon: Library },
    { id: 'reports', label: 'Báo cáo', icon: BarChart3 },
    { id: 'arena', label: 'Đấu trường', icon: Swords },
    { id: 'profile', label: 'Tôi', icon: User },
  ] as const;

  return (
    <div className="min-h-screen bg-background pb-32">
      <main className="max-w-md mx-auto">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-6 pt-2 bg-white/80 backdrop-blur-2xl rounded-t-[2rem] border-t border-white/20 shadow-[0_-10px_30px_rgba(0,168,107,0.1)]">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300 ease-out p-2 active:scale-90",
                isActive 
                  ? "bg-gradient-to-br from-emerald-600 to-teal-500 text-white rounded-2xl shadow-lg shadow-emerald-200/50 -translate-y-1" 
                  : "text-slate-400 hover:text-emerald-500"
              )}
            >
              <Icon className={cn("w-6 h-6 mb-1", isActive && "fill-current")} />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
