import React, { useState } from 'react';
import { 
  ChartBarIcon, 
  UserGroupIcon, 
  ArrowUpIcon, 
  ExclamationTriangleIcon,
  HeartIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from 'framer-motion';

interface SentimentData {
  month: string;
  positive: number;
  neutral: number;
  negative: number;
}

interface RetentionData {
  department: string;
  lowRisk: number;
  mediumRisk: number;
  highRisk: number;
}

interface PerformanceData {
  employee: string;
  performance: number;
  engagement: number;
  retention: number;
}

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('sentiment');

  // Sample data for charts
  const sentimentData: SentimentData[] = [
    { month: 'Jan', positive: 75, neutral: 20, negative: 5 },
    { month: 'Feb', positive: 78, neutral: 18, negative: 4 },
    { month: 'Mar', positive: 82, neutral: 15, negative: 3 },
    { month: 'Apr', positive: 79, neutral: 17, negative: 4 },
    { month: 'May', positive: 85, neutral: 12, negative: 3 },
    { month: 'Jun', positive: 88, neutral: 10, negative: 2 },
  ];

  const retentionData: RetentionData[] = [
    { department: 'Engineering', lowRisk: 65, mediumRisk: 25, highRisk: 10 },
    { department: 'Product', lowRisk: 70, mediumRisk: 20, highRisk: 10 },
    { department: 'Design', lowRisk: 80, mediumRisk: 15, highRisk: 5 },
    { department: 'Marketing', lowRisk: 60, mediumRisk: 30, highRisk: 10 },
    { department: 'Sales', lowRisk: 55, mediumRisk: 30, highRisk: 15 },
  ];

  const performanceData: PerformanceData[] = [
    { employee: 'John Doe', performance: 85, engagement: 90, retention: 95 },
    { employee: 'Jane Smith', performance: 92, engagement: 88, retention: 90 },
    { employee: 'Mike Johnson', performance: 78, engagement: 85, retention: 80 },
    { employee: 'Sarah Wilson', performance: 88, engagement: 92, retention: 88 },
    { employee: 'David Brown', performance: 75, engagement: 78, retention: 75 },
  ];

  const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  const metrics = [
    {
      title: 'Employee Satisfaction',
      value: '87%',
      change: '+5%',
      changeType: 'positive',
      icon: HeartIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Retention Rate',
      value: '92%',
      change: '+3%',
      changeType: 'positive',
      icon: UserGroupIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Onboarding Success',
      value: '94%',
      change: '+7%',
      changeType: 'positive',
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Time to Productivity',
      value: '3.2 weeks',
      change: '-0.5 weeks',
      changeType: 'positive',
      icon: ClockIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Analytics</h1>
          <p className="text-gray-600 mt-2">AI-powered insights into employee engagement and retention</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="sentiment">Employee Sentiment</option>
            <option value="retention">Retention Risk</option>
            <option value="performance">Performance Metrics</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-sm border"
          >
            <div className="flex items-center">
              <div className={`p-2 ${metric.bgColor} rounded-lg`}>
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-2xl font-semibold text-gray-900">{metric.value}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-sm ${
                    metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">vs last period</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employee Sentiment Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Employee Sentiment Trend</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Positive</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Neutral</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Negative</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="positive" stackId="1" stroke="#10B981" fill="#10B981" />
              <Area type="monotone" dataKey="neutral" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
              <Area type="monotone" dataKey="negative" stackId="1" stroke="#EF4444" fill="#EF4444" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Retention Risk by Department */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Retention Risk by Department</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Low Risk</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Medium Risk</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">High Risk</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="lowRisk" stackId="a" fill="#10B981" />
              <Bar dataKey="mediumRisk" stackId="a" fill="#F59E0B" />
              <Bar dataKey="highRisk" stackId="a" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-lg shadow-sm border"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-6">Employee Performance Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="employee" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="performance" fill="#3B82F6" name="Performance" />
            <Bar dataKey="engagement" fill="#10B981" name="Engagement" />
            <Bar dataKey="retention" fill="#8B5CF6" name="Retention" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-lg text-white"
      >
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-white bg-opacity-20 rounded-lg">
            <ChartBarIcon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-medium mb-2">AI-Powered Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium mb-2">🎯 Key Findings:</p>
                <ul className="space-y-1 opacity-90">
                  <li>• Engineering team shows highest retention risk (15%)</li>
                  <li>• Employee sentiment improved 13% over 6 months</li>
                  <li>• Onboarding success rate correlates with 3-month retention</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-2">💡 Recommendations:</p>
                <ul className="space-y-1 opacity-90">
                  <li>• Implement mentorship program for Engineering</li>
                  <li>• Enhance onboarding feedback collection</li>
                  <li>• Schedule quarterly engagement surveys</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Generate Report</h4>
              <p className="text-sm text-gray-600">Create detailed analytics report</p>
            </div>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Risk Alerts</h4>
              <p className="text-sm text-gray-600">View high-risk employees</p>
            </div>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <HeartIcon className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Engagement Survey</h4>
              <p className="text-sm text-gray-600">Launch pulse survey</p>
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

export default Analytics;
