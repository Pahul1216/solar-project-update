import React from 'react';
import { Building, Shield, Users, Leaf } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import type { UserRole } from '../contexts/AuthContext';

interface UserTypeSelectionProps {
  onSelectUserType: (role: UserRole) => void;
}

export const UserTypeSelection: React.FC<UserTypeSelectionProps> = ({ onSelectUserType }) => {
  const userTypes = [
    {
      role: 'school' as UserRole,
      title: 'School / SME',
      description: 'Monitor your solar installation and track energy generation',
      icon: Users,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950',
    },
    {
      role: 'government' as UserRole,
      title: 'Government Official',
      description: 'Manage registrations, oversee regional solar programs and check community impact',
      icon: Shield,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950',
    },
    {
      role: 'technician' as UserRole,
      title: 'Technician / Admin',
      description: 'Manage installations and provide technical support',
      icon: Building,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950',
    },
    {
      role: 'community' as UserRole,
      title: 'Youth Leader / Community',
      description: 'Start fundraisers, green bonds, and request mini-grids for your locality',
      icon: Leaf,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm">
              Official
            </div>
          </div>
          <h1 className="mb-3 md:text-[36px] font-extrabold bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight font-[Racing_Sans_One] not-italic no-underline text-[48px]">
            PowerTrack
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Smart transparent solar monitoring, reporting & sharing system for West Java
          </p>
        </div>

        {/* User Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {userTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Card
                key={type.role}
                className="border-2 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group"
                onClick={() => onSelectUserType(type.role)}
              >
                <CardContent className="p-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${type.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-center text-gray-900 dark:text-white mb-3">
                    {type.title}
                  </h3>
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    {type.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-12">
          Empowering schools, SMEs, government officers, and community leaders across West Java
        </p>
      </div>
    </div>
  );
};