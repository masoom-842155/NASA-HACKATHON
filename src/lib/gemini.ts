import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '@/env';

// Use server-side environment variable for API key (more secure)
const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export interface BioscienceSummary {
  title: string;
  mission: string;
  year: number;
  organism: string;
  summary: string;
  impact: string;
  keyFindings: string[];
  tags: string[];
}

export async function analyzeBioscienceAbstract(abstract: string): Promise<BioscienceSummary> {
  try {
    // Validate API key exists
    if (!env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
You are an expert in space biosciences and AI research analysis.
Analyze this NASA bioscience study abstract and provide a comprehensive summary.

Abstract: ${abstract}

Please extract and return the following information in JSON format:
- title: A clear, descriptive title for the study
- mission: The NASA mission or expedition name
- year: The year of the study
- organism: The primary organism or subject studied
- summary: A 3-sentence summary of the key findings
- impact: How this research impacts future Moon/Mars human exploration
- keyFindings: Array of 3-5 key findings from the study
- tags: Array of relevant research tags (e.g., "microgravity", "plant biology", "radiation")

Output only valid JSON, no additional text.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response');
    }
    
    const parsed = JSON.parse(jsonMatch[0]);
    
    // Validate required fields
    if (!parsed.title || !parsed.mission || !parsed.summary) {
      throw new Error('Invalid response format');
    }
    
    return {
      title: parsed.title,
      mission: parsed.mission,
      year: parsed.year || new Date().getFullYear(),
      organism: parsed.organism || 'Unknown',
      summary: parsed.summary,
      impact: parsed.impact || 'Research contributes to space exploration knowledge.',
      keyFindings: parsed.keyFindings || [],
      tags: parsed.tags || []
    };
  } catch (error) {
    console.error('Error analyzing abstract with Gemini:', error);
    
    // Return a fallback response
    return {
      title: 'NASA Bioscience Study',
      mission: 'Unknown Mission',
      year: new Date().getFullYear(),
      organism: 'Unknown',
      summary: 'This study provides valuable insights into space biology and its implications for human space exploration.',
      impact: 'Research contributes to our understanding of biological systems in space environments.',
      keyFindings: [
        'Study conducted in space environment',
        'Biological responses observed',
        'Implications for space exploration'
      ],
      tags: ['bioscience', 'space research']
    };
  }
}

export async function generateResearchInsights(publication: Record<string, unknown>): Promise<string> {
  try {
    // Validate API key exists
    if (!env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
Analyze this NASA bioscience publication and provide detailed insights:

Title: ${publication.title}
Mission: ${publication.mission}
Year: ${publication.year}
Organism: ${publication.organism}
Summary: ${publication.summary}

Provide a comprehensive analysis focusing on:
1. Scientific significance
2. Implications for human space exploration
3. Potential applications for Moon/Mars missions
4. Future research directions

Format as a detailed paragraph with clear insights.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating insights:', error);
    return 'AI analysis temporarily unavailable. Please try again later.';
  }
}
