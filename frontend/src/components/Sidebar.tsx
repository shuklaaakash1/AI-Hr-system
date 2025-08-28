import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  UsersIcon,
  UserPlusIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Employees', href: '/employees', icon: UsersIcon },
    { name: 'Onboarding', href: '/onboarding', icon: UserPlusIcon },
    { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
    { name: 'AI Chat', href: '/ai-chat', icon: ChatBubbleLeftRightIcon },
    { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 ${
                    isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* AI System Status */}
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <div className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="ml-2 text-sm font-medium text-blue-900">
              AI System Active
            </span>
          </div>
          <p className="mt-2 text-xs text-blue-700">
            All AI services running smoothly
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <button className="w-full px-3 py-2 text-sm text-left text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              + Add Employee
            </button>
            <button className="w-full px-3 py-2 text-sm text-left text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              📊 Generate Report
            </button>
            <button className="w-full px-3 py-2 text-sm text-left text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              🤖 AI Training
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
