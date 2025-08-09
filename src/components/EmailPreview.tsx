import React from 'react';
import { Mail, AlertTriangle, CheckCircle, BarChart } from 'lucide-react';

interface EmailData {
  subject: string;
  body: string;
  spamScore: number;
  qualityScore: number;
  tone: string;
}

interface EmailPreviewProps {
  variant?: 'compact' | 'expanded';
  emailData: EmailData;
}

export function EmailPreview({ variant = 'expanded', emailData }: EmailPreviewProps) {
  const isCompact = variant === 'compact';
  
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSpamRiskLevel = (score: number) => {
    if (score <= 3) return { level: 'Low', color: 'text-green-600', icon: CheckCircle };
    if (score <= 6) return { level: 'Medium', color: 'text-yellow-600', icon: AlertTriangle };
    return { level: 'High', color: 'text-red-600', icon: AlertTriangle };
  };

  const spamRisk = getSpamRiskLevel(emailData.spamScore);
  const SpamIcon = spamRisk.icon;

  return (
    <div className="bg-white border rounded-lg shadow-card overflow-hidden">
      {/* Email Preview Header */}
      <div className="bg-gray-50 px-4 py-3 border-b">
        <div className="flex items-center">
          <Mail className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-sm font-medium text-gray-700">Email Preview</span>
        </div>
      </div>

      {/* Email Content */}
      <div className="p-4">
        <div className="space-y-4">
          {/* Subject Line */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject Line
            </label>
            <div className="bg-gray-50 p-3 rounded border">
              <p className="text-sm font-medium">{emailData.subject}</p>
            </div>
          </div>

          {/* Email Body */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Body
            </label>
            <div className="bg-gray-50 p-4 rounded border min-h-32">
              <div className="prose prose-sm max-w-none">
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {emailData.body}
                </p>
              </div>
            </div>
          </div>

          {/* Scores and Metrics */}
          {!isCompact && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
              {/* Spam Score */}
              <div className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Spam Risk</p>
                    <div className="flex items-center mt-1">
                      <SpamIcon className={`h-4 w-4 mr-1 ${spamRisk.color}`} />
                      <span className={`text-sm font-medium ${spamRisk.color}`}>
                        {spamRisk.level}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(10 - emailData.spamScore)}`}>
                      {emailData.spamScore.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-500">/ 10</div>
                  </div>
                </div>
              </div>

              {/* Quality Score */}
              <div className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Quality Score</p>
                    <div className="flex items-center mt-1">
                      <BarChart className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm text-gray-600">Engagement</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(emailData.qualityScore)}`}>
                      {emailData.qualityScore.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-500">/ 10</div>
                  </div>
                </div>
              </div>

              {/* Tone */}
              <div className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Tone</p>
                    <div className="flex items-center mt-1">
                      <div className="w-3 h-3 bg-accent rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">Voice Match</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-medium text-gray-900 capitalize">
                      {emailData.tone}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}