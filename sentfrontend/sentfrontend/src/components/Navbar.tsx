import React, { useState } from 'react';
import { Bell, Moon, Sun as SunIcon, User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useNotifications } from '../contexts/NotificationContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';

interface NavbarProps {
  onShowNotifications: () => void;
  onToggleMobileSidebar?: () => void;
}

export const Navbar = ({ onShowNotifications, onToggleMobileSidebar }: NavbarProps) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { unreadCount, notifications, markAsRead } = useNotifications();

  const getInitials = (name: string) => {
    // Handle case where name is undefined, null, or empty
    if (!name) return 'U';
    
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 border-red-300 dark:bg-red-900/30 dark:border-red-700';
      case 'warning':
        return 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700';
      default:
        return 'bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-700';
    }
  };

  // Get language name for display
  const getLanguageName = (langCode: string) => {
    switch (langCode) {
      case 'en': return 'English';
      case 'id': return 'Bahasa Indonesia';
      case 'su': return 'Basa Sunda';
      case 'jv': return 'Basa Jawa';
      default: return 'English';
    }
  };

  return (
    <header className="h-14 sm:h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
        {/* Mobile Menu Button */}
        {onToggleMobileSidebar && (
          <button
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        
        <div className="min-w-0 flex-1">
          <h2 className="text-gray-900 dark:text-white truncate text-sm sm:text-base">{user?.organization || 'Organization'}</h2>
        </div>
        <Badge variant="outline" className="capitalize hidden sm:inline-flex">
          {user?.role}
        </Badge>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        {/* Notifications */}
        <Sheet>
          <SheetTrigger asChild>
            <button className="relative h-8 w-8 sm:h-10 sm:w-10 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center" onClick={onShowNotifications}>
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{t('notifications')}</SheetTitle>
              <SheetDescription>View all system notifications and alerts</SheetDescription>
            </SheetHeader>
            <div className="py-4">
              <ScrollArea className="h-[calc(100vh-120px)]">
                <div className="space-y-3">
                  {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                      No notifications
                    </p>
                  ) : (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${getSeverityColor(
                          notification.severity
                        )} ${!notification.read ? 'border-l-4' : ''}`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 dark:text-white">
                              {notification.title}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                              {notification.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>
          </SheetContent>
        </Sheet>

        {/* Theme Toggle */}
        <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center" onClick={toggleTheme}>
          {theme === 'light' ? <Moon className="w-4 h-4 sm:w-5 sm:h-5" /> : <SunIcon className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>

        {/* Language Selector Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="h-8 w-8 sm:h-10 sm:w-10 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center">
              <span className="text-xs font-medium">{language.toUpperCase()}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => setLanguage('en')}
              className={language === 'en' ? 'bg-gray-100 dark:bg-gray-800' : ''}
            >
              English
              {language === 'en' && (
                <span className="ml-auto text-xs text-gray-500">✓</span>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setLanguage('id')}
              className={language === 'id' ? 'bg-gray-100 dark:bg-gray-800' : ''}
            >
              Bahasa Indonesia
              {language === 'id' && (
                <span className="ml-auto text-xs text-gray-500">✓</span>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setLanguage('su')}
              className={language === 'su' ? 'bg-gray-100 dark:bg-gray-800' : ''}
            >
              Basa Sunda
              {language === 'su' && (
                <span className="ml-auto text-xs text-gray-500">✓</span>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setLanguage('jv')}
              className={language === 'jv' ? 'bg-gray-100 dark:bg-gray-800' : ''}
            >
              Basa Jawa
              {language === 'jv' && (
                <span className="ml-auto text-xs text-gray-500">✓</span>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-full h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs sm:text-sm">
                  {user ? getInitials(user.name) : 'U'}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p>{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="w-4 h-4 mr-2" />
              {t('profile')}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout} className="text-red-600 dark:text-red-400">
              <LogOut className="w-4 h-4 mr-2" />
              {t('logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};