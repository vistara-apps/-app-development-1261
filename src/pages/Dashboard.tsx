import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PenTool, 
  Send, 
  BarChart3, 
  TrendingUp, 
  Mail, 
  Users,
  ArrowRight,
  Zap
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    { name: 'Emails Rewritten', value: '2,847', change: '+12%', icon: PenTool },
    { name: 'Campaigns Active', value: '18', change: '+3', icon: Send },
    { name: 'Avg. Reply Rate', value: '24.3%', change: '+5.2%', icon: BarChart3 },
    { name: 'Deliverability Score', value: '94.8%', change: '+2.1%', icon: TrendingUp },
  ];

  const recentActivity = [
    { type: 'rewrite', message: 'SaaS outreach email rewritten', time: '2 minutes ago' },
    { type: 'campaign', message: 'Q1 Partnership campaign started', time: '1 hour ago' },
    { type: 'template', message: 'New e-commerce template created', time: '3 hours ago' },
    { type: 'analytics', message: 'Weekly report generated', time: '1 day ago' },
  ];

  const quickActions = [
    {
      title: 'Rewrite Email',
      description: 'Optimize your draft for better deliverability',
      icon: PenTool,
      href: '/rewriter',
      color: 'bg-primary',
    },
    {
      title: 'Browse Templates',
      description: 'Start with proven high-converting templates',
      icon: Mail,
      href: '/templates',
      color: 'bg-accent',
    },
    {
      title: 'View Analytics',
      description: 'Track performance and optimize campaigns',
      icon: BarChart3,
      href: '/analytics',
      color: 'bg-purple-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back to ReplyForge AI</h1>
            <p className="text-lg opacity-90">
              Your AI-powered email optimization platform is ready to boost your reply rates.
            </p>
          </div>
          <Zap className="h-16 w-16 opacity-80" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.href}
              className="group bg-white rounded-lg p-6 shadow-card hover:shadow-lg animate-fast"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${action.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 animate-fast" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
              <p className="text-gray-600">{action.description}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity & Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pro Tips */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Pro Tips</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="bg-accent/10 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">📈 Boost Reply Rates</h4>
                <p className="text-sm text-gray-600">
                  Personalize the first line with specific details about their company or recent achievements.
                </p>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">🎯 Avoid Spam Filters</h4>
                <p className="text-sm text-gray-600">
                  Keep subject lines under 50 characters and avoid words like "free," "urgent," or "guarantee."
                </p>
              </div>
              <div className="bg-purple-100 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">⏰ Best Send Times</h4>
                <p className="text-sm text-gray-600">
                  Tuesday-Thursday, 10-11 AM or 2-3 PM in your recipient's timezone typically perform best.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}