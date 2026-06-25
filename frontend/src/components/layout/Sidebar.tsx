'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { authApi } from '@/lib/api/auth';
import { LayoutDashboard, Map as MapIcon, Bot, Target, Award, BarChart3, LogOut, BookOpen } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Roadmap', path: '/roadmap', icon: MapIcon },
  { name: 'Skill Gap', path: '/skills', icon: Target },
  { name: 'Resources', path: '/resources', icon: BookOpen },
  { name: 'AI Coach', path: '/coach', icon: Bot },
  { name: 'Gamification', path: '/gamification', icon: Award },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
];

export function Sidebar() {
  const { logout, user } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      console.error(e);
    }
    logout();
    router.push('/login');
  };

  return (
    <aside className="w-64 bg-deepBlue text-white flex flex-col hidden md:flex h-full">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-emeraldSuccess">CareerTwin</h2>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-purpleAccent/20 text-purple-300 border-l-4 border-purpleAccent' 
                  : 'hover:bg-white/5 text-slate-300'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-emeraldSuccess/20 flex items-center justify-center text-emeraldSuccess font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-sm font-medium">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-400">Level {user?.level || 1}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2 w-full text-left text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export function MobileHeader() {
  const { logout } = useAuthStore();
  const router = useRouter();
  
  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      console.error(e);
    }
    logout();
    router.push('/login');
  };

  return (
    <header className="md:hidden bg-deepBlue text-white p-4 flex justify-between items-center">
      <h2 className="text-xl font-bold text-emeraldSuccess">CareerTwin</h2>
      <button onClick={handleLogout} className="text-slate-300 hover:text-white">
        <LogOut size={20} />
      </button>
    </header>
  );
}
