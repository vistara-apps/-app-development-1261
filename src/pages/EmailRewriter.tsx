import React, { useState } from 'react';
import { AgentChat } from '../components/AgentChat';
import { EmailPreview } from '../components/EmailPreview';
import { analyzeAndRewriteEmail, EmailAnalysis } from '../services/openai';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Sparkles, Copy, Download, Save, Zap } from 'lucide-react';

export function EmailRewriter() {
  const [originalSubject, setOriginalSubject] = useState('');
  const [originalBody, setOriginalBody] = useState('');
  const [targetPersona, setTargetPersona] = useState('');
  const [industry, setIndustry] = useState('');
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleRewrite = async () => {
    if (!originalSubject.trim() || !originalBody.trim()) {
      alert('Please enter both subject and body content');
      return;
    }

    if (!hasPaid) {
      try {
        await createSession('$2');
        setHasPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        alert('Payment required to use the rewriter. Please connect your wallet and try again.');
        return;
      }
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeAndRewriteEmail(
        originalSubject,
        originalBody,
        targetPersona || undefined,
        industry || undefined
      );
      setAnalysis(result);
    } catch (error) {
      console.error('Error rewriting email:', error);
      alert('Failed to rewrite email. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = () => {
    if (!analysis) return;
    const emailText = `Subject: ${analysis.rewrittenSubject}\n\n${analysis.rewrittenBody}`;
    navigator.clipboard.writeText(emailText);
    alert('Email copied to clipboard!');
  };

  const handleSave = () => {
    if (!analysis) return;
    // In a real app, this would save to the backend
    alert('Email saved to your drafts!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">SpamGuard Rewrite Engine</h1>
          <p className="text-gray-600 mt-1">
            Transform your cold emails to bypass spam filters and maximize reply rates
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Zap className="h-4 w-4" />
          <span>Powered by AI</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-card p-6">
            <h2 className="text-xl font-semibold mb-4">Original Email</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject Line *
                </label>
                <input
                  type="text"
                  value={originalSubject}
                  onChange={(e) => setOriginalSubject(e.target.value)}
                  placeholder="Enter your email subject line..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Body *
                </label>
                <textarea
                  value={originalBody}
                  onChange={(e) => setOriginalBody(e.target.value)}
                  placeholder="Paste your email content here..."
                  rows={8}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Persona (Optional)
                  </label>
                  <input
                    type="text"
                    value={targetPersona}
                    onChange={(e) => setTargetPersona(e.target.value)}
                    placeholder="e.g., CEO, Marketing Director"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry (Optional)
                  </label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g., SaaS, E-commerce, Healthcare"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <button
                onClick={handleRewrite}
                disabled={isAnalyzing || !originalSubject.trim() || !originalBody.trim()}
                className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 animate-fast"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Rewriting...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>{hasPaid ? 'Rewrite Email' : 'Rewrite Email ($2)'}</span>
                  </>
                )}
              </button>

              {!hasPaid && (
                <p className="text-sm text-gray-500 text-center">
                  🔒 Connect wallet to unlock AI rewriting. Pay only $2 per rewrite.
                </p>
              )}
            </div>
          </div>

          {/* AI Chat Assistant */}
          <AgentChat variant="compact" />
        </div>

        {/* Preview Section */}
        <div className="space-y-6">
          {analysis ? (
            <div className="space-y-4">
              <EmailPreview
                emailData={{
                  subject: analysis.rewrittenSubject,
                  body: analysis.rewrittenBody,
                  spamScore: analysis.spamScore,
                  qualityScore: analysis.qualityScore,
                  tone: analysis.tone,
                }}
              />

              {/* Improvements */}
              <div className="bg-white rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold mb-4">Key Improvements</h3>
                <ul className="space-y-2">
                  {analysis.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 flex items-center justify-center space-x-2 animate-fast"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 bg-accent text-white py-2 px-4 rounded-md hover:bg-accent/90 flex items-center justify-center space-x-2 animate-fast"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-card p-12 text-center">
              <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Optimize</h3>
              <p className="text-gray-500">
                Enter your email content and click "Rewrite Email" to see the AI-optimized version
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}