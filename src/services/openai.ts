import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export interface EmailAnalysis {
  spamScore: number;
  qualityScore: number;
  tone: string;
  improvements: string[];
  rewrittenSubject: string;
  rewrittenBody: string;
}

export async function analyzeAndRewriteEmail(
  subject: string,
  body: string,
  targetPersona?: string,
  industry?: string
): Promise<EmailAnalysis> {
  const prompt = `You are an expert email copywriter and deliverability specialist. Analyze the following cold email and provide a comprehensive rewrite that:

1. Reduces spam triggers and improves deliverability
2. Maintains the sender's authentic voice
3. Optimizes for engagement and reply rates
4. Personalizes for the target persona/industry if provided

Original Email:
Subject: ${subject}
Body: ${body}

${targetPersona ? `Target Persona: ${targetPersona}` : ''}
${industry ? `Industry: ${industry}` : ''}

Please respond with a JSON object containing:
- spamScore (1-10, where 10 is highest spam risk)
- qualityScore (1-10, where 10 is highest quality)
- tone (professional/casual/friendly/etc)
- improvements (array of key improvements made)
- rewrittenSubject (optimized subject line)
- rewrittenBody (optimized email body)

Focus on making the email feel personal, valuable, and non-salesy while maintaining professionalism.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert email deliverability and copywriting specialist. Always respond with valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from AI');
    }

    // Parse the JSON response
    const analysis = JSON.parse(response) as EmailAnalysis;
    return analysis;
  } catch (error) {
    console.error('Error analyzing email:', error);
    // Return fallback analysis
    return {
      spamScore: 5.0,
      qualityScore: 6.0,
      tone: 'professional',
      improvements: ['Analyzed with fallback due to API error'],
      rewrittenSubject: subject,
      rewrittenBody: body,
    };
  }
}

export async function generateEmailTemplate(
  persona: string,
  industry: string,
  objective: string
): Promise<{ subject: string; body: string }> {
  const prompt = `Create a high-converting cold email template for:
  
Persona: ${persona}
Industry: ${industry}  
Objective: ${objective}

The email should:
- Have a compelling, non-spammy subject line
- Be personalized but use placeholder variables like {{firstName}}, {{companyName}}
- Focus on value proposition over features
- Include a clear, single call-to-action
- Be concise (under 150 words)
- Avoid spam trigger words

Return as JSON with 'subject' and 'body' fields.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert cold email copywriter. Always respond with valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from AI');
    }

    return JSON.parse(response);
  } catch (error) {
    console.error('Error generating template:', error);
    return {
      subject: 'Quick question about {{companyName}}',
      body: 'Hi {{firstName}},\n\nI noticed {{companyName}} is doing great work in {{industry}}. We help similar companies achieve {{benefit}}.\n\nWould you be interested in a brief chat?\n\nBest,\n{{senderName}}'
    };
  }
}