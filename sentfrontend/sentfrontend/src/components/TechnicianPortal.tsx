import React, { useState } from 'react';
import {
  Home,
  AlertTriangle,
  CheckSquare,
  Wrench,
  MessageSquare,
  Calendar,
  Package,
  User,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  LogOut,
  Users,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { TechnicianHome } from './TechnicianHome';
import { UnassignedAlertsPage } from './UnassignedAlertsPage';
import { MyTasksPage } from './MyTasksPage';
import { TechnicianSystemDetail } from './TechnicianSystemDetail';
import { TechnicianSupportInbox } from './TechnicianSupportInbox';
import { MaintenanceScheduler } from './MaintenanceScheduler';
import { InventoryPartsPage } from './InventoryPartsPage';
import { TechnicianProfilePage } from './TechnicianProfilePage';
import { TechnicianAdminView } from './TechnicianAdminView';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

type TechnicianView =
  | 'home'
  | 'unassigned-alerts'
  | 'my-tasks'
  | 'system-detail'
  | 'support-inbox'
  | 'maintenance'
  | 'inventory'
  | 'profile'
  | 'admin';

export const TechnicianPortal: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<TechnicianView>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(4);
  const { darkMode, toggleDarkMode } = useTheme();
  const { t, language, setLanguage } = useLanguage();

  const navigationItems = [
    { id: 'home' as TechnicianView, label: 'Home', icon: Home },
    { id: 'unassigned-alerts' as TechnicianView, label: 'Unassigned Alerts', icon: AlertTriangle, badge: 3 },
    { id: 'my-tasks' as TechnicianView, label: 'My Tasks', icon: CheckSquare, badge: 3 },
    { id: 'system-detail' as TechnicianView, label: 'System Details', icon: Wrench },
    { id: 'support-inbox' as TechnicianView, label: 'Support Inbox', icon: MessageSquare, badge: 2 },
    { id: 'maintenance' as TechnicianView, label: 'Maintenance', icon: Calendar },
    { id: 'inventory' as TechnicianView, label: 'Inventory', icon: Package },
    { id: 'profile' as TechnicianView, label: 'My Profile', icon: User },
    { id: 'admin' as TechnicianView, label: 'Team View', icon: Users },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <TechnicianHome />;
      case 'unassigned-alerts':
        return <UnassignedAlertsPage />;
      case 'my-tasks':
        return <MyTasksPage />;
      case 'system-detail':
        return <TechnicianSystemDetail />;
      case 'support-inbox':
        return <TechnicianSupportInbox />;
      case 'maintenance':
        return <MaintenanceScheduler />;
      case 'inventory':
        return <InventoryPartsPage />;
      case 'profile':
        return <TechnicianProfilePage />;
      case 'admin':
        return <TechnicianAdminView />;
      default:
        return <TechnicianHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-50">
        <div className="h-full px-4 flex items-center justify-between">
          {/* Left: Logo and Menu Toggle */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white">⚡</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm text-gray-900 dark:text-white">PowerTrack</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Technician Portal</p>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="hidden sm:flex"
            >
              {language === 'en' ? '🇮🇩 ID' : '🇬🇧 EN'}
            </Button>
            <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <div className="relative">
              <Button variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </Button>
              {unreadNotifications > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white">{unreadNotifications}</span>
                </div>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={onLogout} className="hidden sm:flex">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 transition-transform lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto p-4">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm flex-1 text-left">{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">{item.badge}</Badge>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 pt-16">
        <div className="p-4 md:p-6 lg:p-8">
          {renderContent()}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};
