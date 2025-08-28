import React, { useState } from 'react';
import { CheckCircleIcon, ClockIcon, ExclamationTriangleIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

interface OnboardingTask {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  assignedTo: string;
}

interface OnboardingEmployee {
  id: number;
  name: string;
  role: string;
  startDate: string;
  progress: number;
  status: 'onboarding' | 'completed' | 'delayed';
  tasks: OnboardingTask[];
}

const Onboarding: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<OnboardingEmployee | null>(null);
  const [showAIChat, setShowAIChat] = useState(false);

  const onboardingEmployees: OnboardingEmployee[] = [
    {
      id: 1,
      name: "Mike Johnson",
      role: "UX Designer",
      startDate: "2024-01-20",
      progress: 65,
      status: 'onboarding',
      tasks: [
        {
          id: 1,
          title: "Complete HR Forms",
          description: "Fill out all required HR documentation including tax forms, benefits enrollment, and emergency contacts",
          status: 'completed',
          priority: 'high',
          dueDate: "2024-01-22",
          assignedTo: "HR Team"
        },
        {
          id: 2,
          title: "IT Setup",
          description: "Get laptop, email account, and access to necessary software and systems",
          status: 'in_progress',
          priority: 'high',
          dueDate: "2024-01-23",
          assignedTo: "IT Team"
        },
        {
          id: 3,
          title: "Department Introduction",
          description: "Meet with team members and understand department processes",
          status: 'pending',
          priority: 'medium',
          dueDate: "2024-01-25",
          assignedTo: "Team Lead"
        }
      ]
    },
    {
      id: 2,
      name: "Sarah Wilson",
      role: "Marketing Specialist",
      startDate: "2024-01-25",
      progress: 25,
      status: 'onboarding',
      tasks: [
        {
          id: 4,
          title: "Complete HR Forms",
          description: "Fill out all required HR documentation",
          status: 'completed',
          priority: 'high',
          dueDate: "2024-01-26",
          assignedTo: "HR Team"
        },
        {
          id: 5,
          title: "Brand Guidelines Training",
          description: "Learn company brand standards and marketing guidelines",
          status: 'pending',
          priority: 'medium',
          dueDate: "2024-01-28",
          assignedTo: "Marketing Lead"
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'onboarding':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'in_progress':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'pending':
        return <ExclamationTriangleIcon className="h-5 w-5 text-gray-400" />;
      default:
        return <ExclamationTriangleIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Onboarding</h1>
          <p className="text-gray-600 mt-2">Track and manage new employee onboarding processes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAIChat(!showAIChat)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-700 transition-colors"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" />
          <span>AI Assistant</span>
        </motion.button>
      </div>

      {/* AI Chat Panel */}
      {showAIChat && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-purple-600 font-semibold text-sm">AI</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Onboarding Assistant</h3>
              <p className="text-sm text-gray-600">Ask me anything about onboarding processes!</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              👋 Hi! I'm here to help with onboarding. I can assist with:
            </p>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              <li>• Creating onboarding checklists</li>
              <li>• Tracking progress and deadlines</li>
              <li>• Answering policy questions</li>
              <li>• Suggesting best practices</li>
            </ul>
          </div>
        </motion.div>
      )}

      {/* Onboarding Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClockIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Onboarding</p>
              <p className="text-2xl font-semibold text-gray-900">
                {onboardingEmployees.filter(e => e.status === 'onboarding').length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">
                {onboardingEmployees.filter(e => e.status === 'completed').length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
              <p className="text-2xl font-semibold text-gray-900">
                {onboardingEmployees.reduce((acc, emp) => 
                  acc + emp.tasks.filter(task => task.status === 'pending').length, 0
                )}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <ChatBubbleLeftRightIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">AI Assisted</p>
              <p className="text-2xl font-semibold text-gray-900">100%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Onboarding Employees List */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Current Onboarding</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {onboardingEmployees.map((employee) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => setSelectedEmployee(employee)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-lg">
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{employee.name}</h4>
                    <p className="text-sm text-gray-600">{employee.role}</p>
                    <p className="text-xs text-gray-500">Start Date: {new Date(employee.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(employee.status)}`}>
                      {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                    </span>
                  </div>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${employee.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{employee.progress}% Complete</p>
                </div>
              </div>

              {/* Tasks Preview */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {employee.tasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    {getTaskStatusIcon(task.status)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                      <p className="text-xs text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
                {employee.tasks.length > 3 && (
                  <div className="flex items-center justify-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">+{employee.tasks.length - 3} more tasks</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Task Management Section */}
      {selectedEmployee && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Onboarding Tasks - {selectedEmployee.name}
            </h3>
            <button
              onClick={() => setSelectedEmployee(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-4">
            {selectedEmployee.tasks.map((task) => (
              <div key={task.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                {getTaskStatusIcon(task.status)}
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{task.title}</h4>
                  <p className="text-sm text-gray-600">{task.description}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-gray-500">Assigned to: {task.assignedTo}</span>
                    <span className="text-xs text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <select 
                    value={task.status}
                    onChange={(e) => {
                      // Handle status update
                    }}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Onboarding;
