import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FilePlus, List, LogOut, Moon, Sun, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  const loc = useLocation();
  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/new', icon: FilePlus, label: 'New Complaint' },
    { to: '/complaints', icon: List, label: 'All Complaints' }
  ];
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <aside className="w-64 hidden md:flex flex-col bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
        <div className="p-5 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
          <Shield className="text-brand-600" />
          <div>
            <div className="font-bold">SCMS</div>
            <div className="text-xs text-slate-500">AI Complaint Portal</div>
          </div>
        </div>
        <nav className="p-3 flex-1 space-y-1">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={`flex items-center gap-3 px-3 py-2 rounded-lg ${loc.pathname === l.to ? 'bg-brand-50 text-brand-700 dark:bg-slate-700' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
              <l.icon size={18} />{l.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-200 dark:border-slate-700 text-sm">
          <div className="px-2 py-1">{user?.name}</div>
          <div className="px-2 text-xs text-slate-500">{user?.email}</div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 px-5 flex items-center justify-between bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <h1 className="font-semibold">AI Smart Complaint Management System</h1>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="btn-ghost p-2">{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
            <button onClick={() => { logout(); nav('/login'); }} className="btn-ghost"><LogOut size={16} />Logout</button>
          </div>
        </header>
        <main className="p-6 flex-1 overflow-auto"><Outlet /></main>
      </div>
    </div>
  );
}
