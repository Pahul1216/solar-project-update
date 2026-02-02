import React, { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { AuthProvider, useAuth, type UserRole } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { DeviceSocketProvider } from './components/DeviceSocketProvider';
import { Toaster } from './components/ui/sonner';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { WalkthroughOverlay } from './components/WalkthroughOverlay';
import { LandingPage } from './pages/LandingPage';
import { UserTypeSelection } from './pages/UserTypeSelection';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { GovernmentDashboard } from './pages/GovernmentDashboard';
import { ApplicationsDistribution } from './pages/ApplicationsDistribution';
import { UserRegistry } from './pages/UserRegistry';
import { BudgetFinance } from './pages/BudgetFinance';
import { Analytics } from './pages/Analytics';
import { HealthMaintenance } from './pages/HealthMaintenance';
import { BillingCredits } from './pages/BillingCredits';
import { Community } from './pages/Community';
import { Settings } from './pages/Settings';
import { AdminPanel } from './pages/AdminPanel';
import { TechnicianPanel } from './pages/TechnicianPanel';
import { CommunityPortal } from './pages/CommunityPortal';
import DeviceList from './pages/DeviceList';
import ChatBot from './components/ChatBot';
import { Sheet, SheetContent } from './components/ui/sheet';

type Page = 'home' | 'dashboard' | 'analytics' | 'health' | 'tokens' | 'community' | 'applications' | 'registry' | 'budget' | 'admin' | 'technician' | 'settings' | 'devices';

const AppContent = () => {
  const { isAuthenticated, showWalkthrough, user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard' as Page);
  const [showUserTypeSelection, setShowUserTypeSelection] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedRole, setSelectedRole] = useState('school' as UserRole);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentDeviceId, setCurrentDeviceId] = useState<string | undefined>(undefined);

  // Reset to dashboard when user role changes
  useEffect(() => {
    if (user) {
      setCurrentPage('dashboard');
    }
  }, [user]);

  const handleGetStarted = () => {
    setShowUserTypeSelection(true);
  };

  const handleSelectUserType = (role: UserRole) => {
    setSelectedRole(role);
    setShowUserTypeSelection(false);
    setShowAuth(true);
  };

  const handleSelectRole = (role: 'school' | 'government' | 'admin') => {
    // Map 'admin' to 'technician' since that's what we use in our system
    const mappedRole = role === 'admin' ? 'technician' : role;
    setSelectedRole(mappedRole);
    setShowAuth(true);
  };

  const handleBackToLanding = () => {
    setShowAuth(false);
    setShowUserTypeSelection(false);
  };

  const handleViewDevice = (deviceId: string) => {
    setCurrentDeviceId(deviceId);
    setCurrentPage('devices');
  };

  const renderPage = () => {
    // Government users get different views
    if (user?.role === 'government') {
      switch (currentPage) {
        case 'dashboard':
          return <GovernmentDashboard />;
        case 'applications':
          return <ApplicationsDistribution />;
        case 'registry':
          return <UserRegistry />;
        case 'budget':
          return <BudgetFinance />;
        case 'community':
          return <Community />;
        case 'admin':
          return <AdminPanel />;
        case 'devices':
          return <DeviceList onViewDevice={handleViewDevice} currentDeviceId={currentDeviceId || ''} />;
        case 'settings':
          return <Settings />;
        default:
          return <GovernmentDashboard />;
      }
    }

    // School/SME users get standard views
    switch (currentPage) {
      case 'home':
        return <LandingPage onGetStarted={handleGetStarted} />;
      case 'dashboard':
        return <Dashboard onNavigate={(page) => setCurrentPage(page as Page)} />;
      case 'analytics':
        return <Analytics />;
      case 'health':
        return <HealthMaintenance />;
      case 'tokens':
        return <BillingCredits />;
      case 'community':
        return <Community />;
      case 'admin':
        return <AdminPanel />;
      case 'devices':
        return <DeviceList onViewDevice={handleViewDevice} currentDeviceId={currentDeviceId || ''} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    if (showAuth) {
      return <AuthPage selectedRole={selectedRole} onBack={handleBackToLanding} />;
    }
    if (showUserTypeSelection) {
      return <UserTypeSelection onSelectUserType={handleSelectUserType} />;
    }
    return <LandingPage onGetStarted={handleGetStarted} onSelectRole={handleSelectRole} />;
  }

  // Technician users get the TechnicianPanel
  if (user?.role === 'technician') {
    return (
      <>
        <TechnicianPanel />
        {showWalkthrough && <WalkthroughOverlay />}
        <Toaster />
      </>
    );
  }

  // Community users get the CommunityPortal
  if (user?.role === 'community') {
    return (
      <>
        <CommunityPortal />
        {showWalkthrough && <WalkthroughOverlay />}
        <Toaster />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar currentPage={currentPage} onNavigate={(page) => setCurrentPage(page as Page)} />
      </div>
      
      {/* Mobile Sidebar */}
      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar 
            currentPage={currentPage} 
            onNavigate={(page) => {
              setCurrentPage(page as Page);
              setMobileSidebarOpen(false);
            }} 
          />
        </SheetContent>
      </Sheet>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar 
          onShowNotifications={() => setShowNotifications(!showNotifications)}
          onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-7xl">
            {renderPage()}
          </div>
        </main>
      </div>
      {showWalkthrough && <WalkthroughOverlay />}
      <Toaster />
      <ChatBot />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <NotificationProvider>
            <DeviceSocketProvider>
              <AppContent />
            </DeviceSocketProvider>
          </NotificationProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};