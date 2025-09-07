import React, { useState } from 'react';
import { Copy, FileText, Zap, Download, Eye, EyeOff, Loader } from 'lucide-react';

export default function LaTeXResumeTailor() {
  const [latexResume, setLatexResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [focusAreas, setFocusAreas] = useState('');
  const [tailoredResume, setTailoredResume] = useState('');
  const [changesSummary, setChangesSummary] = useState('');
  const [integratedKeywords, setIntegratedKeywords] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [activeTab, setActiveTab] = useState('tailored');


  const tailorResume = async () => {
    if (!latexResume.trim() || !jobDescription.trim()) {
      alert('Please provide both your LaTeX resume and the job description.');
      return;
    }

    setIsProcessing(true);
    setTailoredResume('');
    setChangesSummary('');
    setIntegratedKeywords([]);

    try {
      const prompt = `You are an expert resume writer specializing in ATS-optimized, job-specific resume customization. Your task is to update ONLY the text content of the provided LaTeX resume while preserving all formatting, structure, and LaTeX commands.

CORE PRINCIPLES:
1. Preserve LaTeX Structure: Keep all LaTeX commands, environments, formatting, and document structure intact
2. Update Text Only: Modify only the actual content (text) within LaTeX commands
3. ATS Optimization: Ensure keywords from the job description are naturally integrated
4. Quantify Impact: Include metrics and numbers wherever possible
5. Relevance Focus: Prioritize experiences and skills most relevant to the target role

DETAILED INSTRUCTIONS:

Professional Summary/Objective:
- Rewrite to directly address the job requirements
- Include 2-3 key skills/technologies mentioned in the JD
- Keep to 2-3 sentences maximum
- Use action-oriented language that mirrors the job posting tone

Skills Section:
- Technical Skills: Prioritize programming languages, frameworks, and tools mentioned in the JD
- Soft Skills: Include leadership, communication, and collaboration skills if emphasized in the JD
- Certifications: Highlight relevant certifications that match job requirements
- Reorder skills to match the priority/frequency mentioned in the job description

Experience Section:
For each role, optimize:
- Job titles: Keep original titles but ensure they're clear and relevant
- Bullet points: 
  - Start with strong action verbs (developed, implemented, led, optimized, etc.)
  - Include specific metrics (improved performance by X%, managed team of Y people, processed Z transactions)
  - Incorporate relevant keywords from the JD naturally
  - Focus on achievements that demonstrate skills required for the target role
  - Limit to 3-4 most impactful bullet points per role

Projects Section:
- Highlight projects that use technologies/methodologies mentioned in the JD
- Include project outcomes and technical stack
- Emphasize problem-solving approaches that align with the role

Education Section:
- Keep degree information as-is
- Add relevant coursework only if it directly relates to the job requirements
- Include academic achievements if they strengthen your candidacy for this specific role

KEYWORD INTEGRATION STRATEGY:
- Primary Keywords: Must appear in professional summary and at least 2 other sections
- Secondary Keywords: Integrate naturally in experience descriptions
- Avoid Keyword Stuffing: Ensure all keywords fit naturally and contextually

FORMATTING REMINDERS:
- Maintain consistent verb tense (past tense for previous roles, present for current)
- Keep LaTeX syntax exactly as provided
- Preserve spacing, indentation, and special characters
- Do not modify any \\ commands, {} brackets, or document class settings

Current LaTeX Resume:
${latexResume}

Target Job Description:
${jobDescription}

${focusAreas ? `Specific Focus Areas: ${focusAreas}` : ''}

Please respond with a JSON object in the following exact format:
{
  "tailored_resume": "Complete updated LaTeX resume code with all modifications",
  "changes_summary": "Brief summary of key changes made (3-4 bullet points)",
  "integrated_keywords": ["keyword1", "keyword2", "keyword3", "etc"]
}

Your entire response MUST be a single, valid JSON object. Do not include any text outside of the JSON structure, including backticks or markdown formatting. Start your response directly with { and end with }.`;

      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      
      if (!apiKey) {
        throw new Error("OpenAI API key not found. Please check your .env file.");
      }

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-5",
          max_tokens: 4000,
          messages: [
            { role: "user", content: prompt }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
        throw new Error("Invalid API response format");
      }
      
      let responseText = data.choices[0].message.content;
      
      // Clean up the response to extract JSON
      responseText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      
      const result = JSON.parse(responseText);
      
      setTailoredResume(result.tailored_resume);
      setChangesSummary(result.changes_summary);
      setIntegratedKeywords(result.integrated_keywords || []);
      setActiveTab('tailored');
      
    } catch (error) {
      console.error("Error tailoring resume:", error);
      
      if (error.message.includes('401') || error.message.includes('403')) {
        alert("API authentication failed. Please check your OpenAI API key in the .env file.");
      } else if (error.message.includes('429')) {
        alert("API rate limit exceeded. Please try again in a few moments.");
      } else if (error.message.includes('JSON')) {
        alert("Error parsing API response. The AI service may be experiencing issues.");
      } else {
        alert(`Error processing your resume: ${error.message}. Please check your inputs and try again.`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">LaTeX Resume Tailor</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            AI-powered resume optimization that preserves your LaTeX formatting while tailoring content for specific job descriptions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <FileText className="h-6 w-6 text-indigo-600 mr-2" />
                Your LaTeX Resume
              </h2>
              <textarea
                value={latexResume}
                onChange={(e) => setLatexResume(e.target.value)}
                placeholder="Paste your complete LaTeX resume code here..."
                className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <FileText className="h-6 w-6 text-green-600 mr-2" />
                Job Description
              </h2>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the complete job posting here..."
                className="w-full h-48 p-4 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Focus Areas (Optional)
              </h2>
              <input
                type="text"
                value={focusAreas}
                onChange={(e) => setFocusAreas(e.target.value)}
                placeholder="e.g., machine learning, Python experience, leadership skills..."
                className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={tailorResume}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader className="h-5 w-5 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="h-5 w-5 mr-2" />
                  Tailor Resume
                </>
              )}
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {tailoredResume && (
              <>
                {/* Analysis Summary */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Analysis Summary</h2>
                  
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-700 mb-2">Key Changes Made:</h3>
                    <p className="text-gray-600 text-sm">{changesSummary}</p>
                  </div>

                  {integratedKeywords.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">Integrated Keywords:</h3>
                      <div className="flex flex-wrap gap-2">
                        {integratedKeywords.map((keyword, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tailored Resume Output */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                      <FileText className="h-6 w-6 text-purple-600 mr-2" />
                      Tailored Resume
                    </h2>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setShowComparison(!showComparison)}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        title="Toggle Comparison View"
                      >
                        {showComparison ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => copyToClipboard(tailoredResume)}
                        className="p-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded-lg transition-colors"
                        title="Copy to Clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => downloadFile(tailoredResume, 'tailored_resume.tex')}
                        className="p-2 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors"
                        title="Download as .tex file"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {showComparison && latexResume ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold text-gray-700 mb-2 text-sm">Original Resume:</h3>
                        <textarea
                          value={latexResume}
                          readOnly
                          className="w-full h-96 p-3 border border-gray-300 rounded-lg font-mono text-xs bg-gray-50 resize-none"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-700 mb-2 text-sm">Tailored Resume:</h3>
                        <textarea
                          value={tailoredResume}
                          readOnly
                          className="w-full h-96 p-3 border border-green-300 rounded-lg font-mono text-xs bg-green-50 resize-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <textarea
                      value={tailoredResume}
                      readOnly
                      className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50 resize-none"
                    />
                  )}
                </div>
              </>
            )}

            {!tailoredResume && !isProcessing && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Ready to Optimize</h3>
                <p className="text-gray-500">
                  Paste your LaTeX resume and job description, then click "Tailor Resume" to get started.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Features Overview */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Preserve Format</h3>
              <p className="text-gray-600 text-sm">Maintains all LaTeX commands and document structure while updating only the content</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">ATS Optimized</h3>
              <p className="text-gray-600 text-sm">Integrates relevant keywords naturally and quantifies achievements for maximum impact</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibent text-gray-800 mb-2">Smart Analysis</h3>
              <p className="text-gray-600 text-sm">Provides detailed summary of changes and highlights integrated keywords for transparency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}