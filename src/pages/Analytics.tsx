import React from 'react';
import { TrendingUp, Mail, Users, BarChart3, Calendar, Target } from 'lucide-react';

export function Analytics() {
  const metrics = [
    { name: 'Total Emails Sent', value: '2,847', change: '+12%', icon: Mail },
    { name: 'Average Open Rate', value: '34.2%', change: '+5.2%', icon: TrendingUp },
    { name: 'Average Reply Rate', value: '18.7%', change: '+3.1%', icon: Users },
    { name: 'Deliverability Score', value: '94.8%', change: '+2.1%', icon: Target },
  ];

  const recentCampaigns = [
    { name: 'SaaS Outreach Q1', openRate: 28.5, replyRate: 15.2, sent: 500 },
    { name: 'E-commerce Partnerships', openRate: 42.1, replyRate: 22.8, sent: 200 },
    { name: 'Agency Lead Generation', openRate: 31.7, replyRate: 16.4, sent: 300 },
    { name: 'Product Demo Requests', openRate: 38.9, replyRate: 19.5, sent: 150 },
  ];

  const weeklyData = [
    { week: 'Week 1', sent: 420, opened: 147, replied: 28 },
    { week: 'Week 2', week: 'Week 2', sent: 380, opened: 132, replied: 31 },
    { week: 'Week 3', sent: 520, opened: 182, replied: 42 },
    { week: 'Week 4', sent: 465, opened: 156, replied: 38 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Campaign Analytics</h1>
        <p className="text-gray-600 mt-1">
          Track performance metrics and optimize your email campaigns for better results
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.name} className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{metric.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <p className="text-sm text-green-600 font-medium">{metric.change}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Performance */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Weekly Performance
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {weeklyData.map((week, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{week.week}</span>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">
                      Sent: <span className="font-medium">{week.sent}</span>
                    </span>
                    <span className="text-blue-600">
                      Opened: <span className="font-medium">{week.opened}</span>
                    </span>
                    <span className="text-green-600">
                      Replied: <span className="font-medium">{week.replied}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Campaigns */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Top Performing Campaigns
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentCampaigns.map((campaign, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                    <span className="text-sm text-gray-500">{campaign.sent} sent</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span>Open: {campaign.openRate}%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Reply: {campaign.replyRate}%</span>
                    </div>
                  </div>
                  <div className="mt-2 bg-gray-100 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${(campaign.replyRate / 30) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Compliance & Deliverability */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Compliance & Deliverability</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">94.8%</div>
              <p className="text-sm text-gray-600">Deliverability Score</p>
              <p className="text-xs text-gray-500 mt-1">Above industry average</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">2.1</div>
              <p className="text-sm text-gray-600">Avg. Spam Score</p>
              <p className="text-xs text-gray-500 mt-1">Low risk (target: &lt;3)</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <p className="text-sm text-gray-600">CAN-SPAM Compliant</p>
              <p className="text-xs text-gray-500 mt-1">All campaigns compliant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 Optimization Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/80 rounded-lg p-4">
            <h4 className="font-medium mb-2">🎯 Improve Subject Lines</h4>
            <p className="text-sm text-gray-600">
              Your open rates could increase by personalizing subject lines with recipient company names.
            </p>
          </div>
          <div className="bg-white/80 rounded-lg p-4">
            <h4 className="font-medium mb-2">⏰ Optimize Send Times</h4>
            <p className="text-sm text-gray-600">
              Consider testing Tuesday-Thursday, 10-11 AM for better engagement rates.
            </p>
          </div>
          <div className="bg-white/80 rounded-lg p-4">
            <h4 className="font-medium mb-2">🔗 Enhance CTAs</h4>
            <p className="text-sm text-gray-600">
              Single, clear call-to-actions tend to perform 15% better than multiple options.
            </p>
          </div>
          <div className="bg-white/80 rounded-lg p-4">
            <h4 className="font-medium mb-2">📱 Mobile Optimization</h4>
            <p className="text-sm text-gray-600">
              Keep emails under 125 words for better mobile readability and engagement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}