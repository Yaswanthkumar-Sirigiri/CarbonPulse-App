import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calculator, 
  History, 
  Bot, 
  Trophy, 
  User, 
  Info,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/calculator', label: 'Calculator', icon: Calculator },
  { path: '/log', label: 'Activity Log', icon: History },
  { path: '/advisor', label: 'AI Advisor', icon: Bot },
  { path: '/community', label: 'Community', icon: Trophy },
  { path: '/profile', label: 'Eco Profile', icon: User },
  { path: '/about', label: 'Methodology', icon: Info },
];

export const Sidebar = ({ collapsed, setCollapsed }) => {
  return (
    <aside className={`border-r border-gray-200/80 dark:border-gray-800/80 glass-effect transition-all duration-300 flex flex-col justify-between h-[calc(100vh-73px)] ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="py-6 flex-grow overflow-y-auto px-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-sm transition-theme ${
                    isActive
                      ? 'bg-forest-600 text-white shadow-md shadow-forest-600/20'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-700 dark:hover:text-gray-200'
                  }`
                }
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200/60 dark:border-gray-800/60 flex items-center justify-center">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 w-full flex items-center justify-center gap-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-theme"
          aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-xs font-semibold">Minimize Sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
