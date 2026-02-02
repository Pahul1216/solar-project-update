import React from 'react';
import {
  Home,
  LayoutDashboard,
  BarChart3,
  Activity,
  Coins,
  Users,
  Settings,
  Shield,
  Wrench,
  Sun,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const menuItems = [
    { id: 'home', icon: Home, label: t('home'), roles: ['school', 'sme', 'technician'] },
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard'), roles: ['school', 'sme', 'technician', 'government'] },
    { id: 'analytics', icon: BarChart3, label: t('analytics'), roles: ['school', 'sme'] },
    { id: 'health', icon: Activity, label: t('health'), roles: ['school', 'sme', 'technician'] },
    { id: 'tokens', icon: Coins, label: 'Billing & Credits', roles: ['school', 'sme'] },
    { id: 'community', icon: Users, label: t('community'), roles: ['school', 'sme', 'government'] },
    { id: 'applications', icon: Shield, label: 'Applications', roles: ['government'] },
    { id: 'registry', icon: Users, label: 'User Registry', roles: ['government'] },
    { id: 'budget', icon: Coins, label: 'Budget & Finance', roles: ['government'] },
    { id: 'admin', icon: Shield, label: t('adminPanel'), roles: ['government'] },
    { id: 'technician', icon: Wrench, label: t('technicianPanel'), roles: ['technician'] },
    { id: 'settings', icon: Settings, label: t('settings'), roles: ['school', 'sme', 'technician', 'government'] },
  ];

  const filteredItems = menuItems.filter((item) => item.roles.includes(user?.role || 'school'));

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900 dark:text-white">PowerTrack</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Smart Solar Insights</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="text-xs text-center text-gray-500 dark:text-gray-400">
          {t('createdBy')} <span className="text-blue-500">PowerTrack Team</span>
        </div>
      </div>
    </aside>
  );
};