import React, { useState } from 'react';
import { TemplateLibrary } from '../components/TemplateLibrary';
import { generateEmailTemplate } from '../services/openai';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Plus, Sparkles, Save } from 'lucide-react';

export function Templates() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const [formData, setFormData] = useState({
    persona: '',
    industry: '',
    objective: '',
  });
  const [generatedTemplate, setGeneratedTemplate] = useState<{subject: string; body: string} | null>(null);
  const { createSession } = usePaymentContext();

  const handleCreateTemplate = async () => {
    if (!formData.persona || !formData.industry || !formData.objective) {
      alert('Please fill in all fields');
      return;
    }

    if (!hasPaid) {
      try {
        await createSession('$3');
        setHasPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        alert('Payment required to generate templates. Please connect your wallet and try again.');
        return;
      }
    }

    setIsGenerating(true);
    try {
      const template = await generateEmailTemplate(
        formData.persona,
        formData.industry,
        formData.objective
      );
      setGeneratedTemplate(template);
    } catch (error) {
      console.error('Error generating template:', error);
      alert('Failed to generate template. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveTemplate = () => {
    if (!generatedTemplate) return;
    // In a real app, this would save to the backend
    alert('Template saved successfully!');
    setShowCreateModal(false);
    setGeneratedTemplate(null);
    setFormData({ persona: '', industry: '', objective: '' });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Email Templates</h1>
          <p className="text-gray-600 mt-1">
            High-converting email templates optimized for your industry and use case
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2 animate-fast"
        >
          <Plus className="h-4 w-4" />
          <span>Create Template</span>
        </button>
      </div>

      {/* Template Library */}
      <TemplateLibrary variant="grid" />

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold">Generate AI Template</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              {!generatedTemplate ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Persona *
                    </label>
                    <input
                      type="text"
                      value={formData.persona}
                      onChange={(e) => setFormData(prev => ({ ...prev, persona: e.target.value }))}
                      placeholder="e.g., CEO, CTO, Marketing Director, HR Manager"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Industry *
                    </label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                      placeholder="e.g., SaaS, E-commerce, Healthcare, Manufacturing"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Objective *
                    </label>
                    <textarea
                      value={formData.objective}
                      onChange={(e) => setFormData(prev => ({ ...prev, objective: e.target.value }))}
                      placeholder="e.g., Schedule a demo, Partnership discussion, Guest post opportunity, Product feedback"
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    />
                  </div>

                  <button
                    onClick={handleCreateTemplate}
                    disabled={isGenerating}
                    className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 animate-fast"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        <span>{hasPaid ? 'Generate Template' : 'Generate Template ($3)'}</span>
                      </>
                    )}
                  </button>

                  {!hasPaid && (
                    <p className="text-sm text-gray-500 text-center">
                      🔒 Connect wallet to unlock AI template generation. Pay only $3 per template.
                    </p>
                  )}
                </>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Generated Subject Line
                    </label>
                    <div className="bg-gray-50 p-3 rounded border">
                      <p className="font-medium">{generatedTemplate.subject}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Generated Email Body
                    </label>
                    <div className="bg-gray-50 p-4 rounded border">
                      <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">
                        {generatedTemplate.body}
                      </pre>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => setGeneratedTemplate(null)}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 animate-fast"
                    >
                      Generate New
                    </button>
                    <button
                      onClick={handleSaveTemplate}
                      className="flex-1 bg-accent text-white py-2 px-4 rounded-md hover:bg-accent/90 flex items-center justify-center space-x-2 animate-fast"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Template</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}