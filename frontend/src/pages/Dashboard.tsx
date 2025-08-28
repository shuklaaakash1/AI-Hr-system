import React from 'react';
import { Link } from 'react-router-dom';
import {
  UsersIcon,
  UserPlusIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Dashboard: React.FC = () => {
  // Mock data for demonstration
  const stats = [
    { name: 'Total Employees', value: '156', change: '+12%', changeType: 'positive' },
    { name: 'New Hires This Month', value: '8', change: '+3', changeType: 'positive' },
    { name: 'Onboarding Active', value: '12', change: '5 completing', changeType: 'neutral' },
    { name: 'Retention Risk', value: '3', change: '-2', changeType: 'positive' },
  ];

  const aiInsights = [
    {
      type: 'warning',
      title: 'High Retention Risk Detected',
      description: '3 employees showing signs of potential departure',
      action: 'Review Risk Analysis'
    },
    {
      type: 'success',
      title: 'Onboarding Success',
      description: '8 new employees completed onboarding successfully',
      action: 'View Details'
    },
    {
      type: 'info',
      title: 'Performance Insights',
      description: 'AI detected improvement opportunities for 15 employees',
      action: 'Generate Report'
    }
  ];

  const quickActions = [
    { name: 'Add Employee', href: '/employees', icon: UserPlusIcon, color: 'blue' },
    { name: 'View Analytics', href: '/analytics', icon: ChartBarIcon, color: 'green' },
    { name: 'AI Chat', href: '/ai-chat', icon: UsersIcon, color: 'purple' },
    { name: 'Onboarding', href: '/onboarding', icon: ClockIcon, color: 'orange' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome to your AI-powered HR management system. Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`text-sm ${
                stat.changeType === 'positive' ? 'text-green-600' : 
                stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Insights */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              🤖 AI Insights
            </h2>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border border-gray-200">
                  <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                    insight.type === 'warning' ? 'bg-yellow-400' :
                    insight.type === 'success' ? 'bg-green-400' : 'bg-blue-400'
                  }`} />
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{insight.title}</h3>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                    <button className="text-sm text-blue-600 hover:text-blue-800 mt-1">
                      {insight.action} →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <Link
                  key={action.name}
                  to={action.href}
                  className={`p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-${action.color}-300 hover:bg-${action.color}-50 transition-colors group`}
                >
                  <div className="text-center">
                    <action.icon className={`mx-auto h-8 w-8 text-${action.color}-600 group-hover:text-${action.color}-700`} />
                    <p className="mt-2 text-sm font-medium text-gray-900">{action.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-gray-600">New employee Sarah Johnson completed onboarding</span>
              <span className="text-xs text-gray-400">2 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-gray-600">AI generated performance report for Q4</span>
              <span className="text-xs text-gray-400">4 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-sm text-gray-600">Retention risk alert for 3 employees</span>
              <span className="text-xs text-gray-400">6 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span className="text-sm text-gray-600">AI chatbot handled 15 employee queries</span>
              <span className="text-xs text-gray-400">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
