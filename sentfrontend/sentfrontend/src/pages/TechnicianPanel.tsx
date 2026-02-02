import React, { useState } from 'react';
import { Home, AlertTriangle, MessageSquare, User, Activity, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { TechnicianHome } from '../components/TechnicianHome';
import { TechnicianAlerts } from '../components/TechnicianAlerts';
import { TechnicianSystemDetail } from '../components/TechnicianSystemDetail';
import { TechnicianSupport } from '../components/TechnicianSupport';
import { TechnicianProfile } from '../components/TechnicianProfile';

type TechnicianView = 'home' | 'alerts' | 'system' | 'support' | 'profile';

export const TechnicianPanel: React.FC = () => {
  const [currentView, setCurrentView] = useState<TechnicianView>('home');
  const { logout } = useAuth();

  const views = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'alerts' as const, label: 'Alerts', icon: AlertTriangle },
    { id: 'system' as const, label: 'System Detail', icon: Activity },
    { id: 'support' as const, label: 'Support', icon: MessageSquare },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <TechnicianHome />;
      case 'alerts':
        return <TechnicianAlerts />;
      case 'system':
        return <TechnicianSystemDetail />;
      case 'support':
        return <TechnicianSupport />;
      case 'profile':
        return <TechnicianProfile />;
      default:
        return <TechnicianHome />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b-2 border-gray-200 dark:border-gray-700 pb-4 justify-between">
        <div className="flex flex-wrap gap-2">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <Button
                key={view.id}
                variant={currentView === view.id ? 'default' : 'outline'}
                onClick={() => setCurrentView(view.id)}
                className={
                  currentView === view.id
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white'
                    : ''
                }
              >
                <Icon className="w-4 h-4 mr-2" />
                {view.label}
              </Button>
            );
          })}
        </div>
        <Button
          variant="outline"
          onClick={logout}
          className="flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>

      {/* Content Area */}
      {renderView()}
    </div>
  );
};
