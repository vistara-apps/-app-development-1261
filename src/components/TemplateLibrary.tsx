import React, { useState } from 'react';
import { Search, FileText, Star, Plus, Grid, List } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  content: string;
  tags: string[];
  rating: number;
  usage: number;
  createdAt: Date;
}

interface TemplateLibraryProps {
  variant?: 'list' | 'grid';
  onTemplateSelect?: (template: Template) => void;
}

export function TemplateLibrary({ variant = 'grid', onTemplateSelect }: TemplateLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>(variant);

  // Mock template data
  const templates: Template[] = [
    {
      id: '1',
      name: 'SaaS Cold Outreach',
      content: 'Hi {{firstName}},\n\nI noticed you\'re using {{currentTool}} for {{useCase}}. We\'ve helped similar companies like {{competitor}} increase their {{metric}} by {{percentage}}%.\n\nWould you be interested in a quick 15-minute demo to see how we could help {{companyName}}?\n\nBest regards,\n{{senderName}}',
      tags: ['saas', 'demo', 'cold'],
      rating: 4.8,
      usage: 142,
      createdAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      name: 'E-commerce Partnership',
      content: 'Hello {{firstName}},\n\nI\'ve been following {{companyName}}\'s growth in the {{industry}} space. Impressive work!\n\nWe\'ve recently launched a partnership program that could be a great fit for your business model. Companies like yours have seen an average of {{roi}}% ROI within the first quarter.\n\nWould you be open to exploring this opportunity?\n\n{{senderName}}',
      tags: ['ecommerce', 'partnership', 'roi'],
      rating: 4.6,
      usage: 89,
      createdAt: new Date('2024-01-10'),
    },
    {
      id: '3',
      name: 'Agency Service Offer',
      content: 'Hi {{firstName}},\n\nI came across {{companyName}} and was impressed by your {{recentAchievement}}.\n\nWe specialize in helping {{industryType}} companies scale their {{serviceArea}} through our proven {{methodology}} approach. Our clients typically see {{improvement}} within {{timeframe}}.\n\nInterested in learning more?\n\n{{senderName}}',
      tags: ['agency', 'service', 'scaling'],
      rating: 4.7,
      usage: 156,
      createdAt: new Date('2024-01-08'),
    },
  ];

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleTemplateClick = (template: Template) => {
    if (onTemplateSelect) {
      onTemplateSelect(template);
    }
  };

  return (
    <div className="bg-white border rounded-lg shadow-card">
      {/* Header */}
      <div className="px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Template Library</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search templates by name or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Templates */}
      <div className="p-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Add New Template Card */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center hover:border-primary hover:bg-primary/5 cursor-pointer animate-fast">
              <Plus className="h-8 w-8 text-gray-400 mb-2" />
              <span className="text-sm font-medium text-gray-600">Create New Template</span>
            </div>

            {/* Template Cards */}
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleTemplateClick(template)}
                className="border rounded-lg p-4 hover:shadow-lg cursor-pointer animate-fast bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-primary mr-2" />
                    <h4 className="font-medium text-gray-900 truncate">{template.name}</h4>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm text-gray-600">{template.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {template.content.substring(0, 120)}...
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{template.usage} uses</span>
                  <span>{template.createdAt.toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Add New Template Row */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center hover:border-primary hover:bg-primary/5 cursor-pointer animate-fast">
              <Plus className="h-6 w-6 text-gray-400 mr-3" />
              <span className="font-medium text-gray-600">Create New Template</span>
            </div>

            {/* Template Rows */}
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleTemplateClick(template)}
                className="border rounded-lg p-4 hover:shadow-lg cursor-pointer animate-fast bg-white"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1 min-w-0">
                    <FileText className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{template.name}</h4>
                      <p className="text-sm text-gray-600 truncate mt-1">
                        {template.content.substring(0, 100)}...
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {template.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 ml-4 flex-shrink-0">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                    <div className="text-sm text-gray-500">{template.usage} uses</div>
                    <div className="text-sm text-gray-500">{template.createdAt.toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredTemplates.length === 0 && searchTerm && (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No templates found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}