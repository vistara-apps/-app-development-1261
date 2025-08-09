import React, { useState } from 'react';
import { Send, Users, Calendar, BarChart, Plus, Play, Pause, Eye } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  subject: string;
  recipients: number;
  sent: number;
  opened: number;
  replied: number;
  createdAt: Date;
  startedAt?: Date;
}

export function Campaigns() {
  const [campaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Q1 SaaS Outreach',
      status: 'active',
      subject: 'Quick question about your tech stack',
      recipients: 500,
      sent: 342,
      opened: 89,
      replied: 23,
      createdAt: new Date('2024-01-15'),
      startedAt: new Date('2024-01-16'),
    },
    {
      id: '2',
      name: 'E-commerce Partnership',
      status: 'completed',
      subject: 'Partnership opportunity for {{companyName}}',
      recipients: 200,
      sent: 200,
      opened: 67,
      replied: 15,
      createdAt: new Date('2024-01-10'),
      startedAt: new Date('2024-01-12'),
    },
    {
      id: '3',
      name: 'Agency Lead Gen',
      status: 'draft',
      subject: 'Scale your {{serviceArea}} with proven strategies',
      recipients: 150,
      sent: 0,
      opened: 0,
      replied: 0,
      createdAt: new Date('2024-01-20'),
    },
  ]);

  const getStatusBadge = (status: Campaign['status']) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-800',
      active: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-blue-100 text-blue-800',
    };

    return (
      <span className={`px-2 py-1 text-xs rounded-full font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getReplyRate = (replied: number, sent: number) => {
    if (sent === 0) return '0%';
    return `${((replied / sent) * 100).toFixed(1)}%`;
  };

  const getOpenRate = (opened: number, sent: number) => {
    if (sent === 0) return '0%';
    return `${((opened / sent) * 100).toFixed(1)}%`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Email Campaigns</h1>
          <p className="text-gray-600 mt-1">
            Manage and track your cold email campaigns with real-time analytics
          </p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2 animate-fast">
          <Plus className="h-4 w-4" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Campaigns</p>
              <p className="text-2xl font-bold text-gray-900">{campaigns.length}</p>
            </div>
            <Send className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Recipients</p>
              <p className="text-2xl font-bold text-gray-900">
                {campaigns.reduce((sum, c) => sum + c.recipients, 0).toLocaleString()}
              </p>
            </div>
            <Users className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Emails Sent</p>
              <p className="text-2xl font-bold text-gray-900">
                {campaigns.reduce((sum, c) => sum + c.sent, 0).toLocaleString()}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Reply Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {(() => {
                  const totalSent = campaigns.reduce((sum, c) => sum + c.sent, 0);
                  const totalReplied = campaigns.reduce((sum, c) => sum + c.replied, 0);
                  return totalSent > 0 ? `${((totalReplied / totalSent) * 100).toFixed(1)}%` : '0%';
                })()}
              </p>
            </div>
            <BarChart className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">All Campaigns</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recipients
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Open Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reply Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">{campaign.subject}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(campaign.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.recipients.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.sent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {getOpenRate(campaign.opened, campaign.sent)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`font-medium ${
                      parseFloat(getReplyRate(campaign.replied, campaign.sent)) > 20 
                        ? 'text-green-600' 
                        : parseFloat(getReplyRate(campaign.replied, campaign.sent)) > 10
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}>
                      {getReplyRate(campaign.replied, campaign.sent)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary hover:text-primary/80">
                        <Eye className="h-4 w-4" />
                      </button>
                      {campaign.status === 'active' ? (
                        <button className="text-yellow-600 hover:text-yellow-700">
                          <Pause className="h-4 w-4" />
                        </button>
                      ) : campaign.status === 'draft' || campaign.status === 'paused' ? (
                        <button className="text-green-600 hover:text-green-700">
                          <Play className="h-4 w-4" />
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}