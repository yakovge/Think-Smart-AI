# AI Agent Setup Guide

This guide explains how to set up and use the AI-powered prompt analysis system in ThinkSmart.AI.

## What We've Built

We've replaced the old rule-based prompt grading algorithm with an intelligent AI agent that:

1. **Analyzes prompts comprehensively** using GPT-4
2. **Provides detailed scoring** across 6 dimensions (clarity, specificity, context, constraints, tone, structure)
3. **Suggests specific improvements** with reasoning
4. **Generates improved prompts** that users can use directly
5. **Falls back gracefully** to the old algorithm if AI analysis fails

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install openai
```

### 2. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to "API Keys" section
4. Create a new API key
5. Copy the key (it starts with `sk-`)

### 3. Set Environment Variables

Create a `.env.local` file in your project root:

```env
# Required for AI analysis
NEXT_PUBLIC_OPENAI_API_KEY=sk-your-actual-api-key-here

# Other optional variables
NEXT_PUBLIC_APP_NAME=ThinkSmart.AI
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Restart Your Development Server

```bash
npm run dev
```

## How It Works

### AI Analysis Process

1. **User submits a prompt** with AI analysis enabled
2. **System sends prompt to GPT-4** with detailed instructions
3. **AI analyzes the prompt** across 6 dimensions
4. **AI generates scores, feedback, and improved prompt**
5. **Results are displayed** with the option to use the improved prompt

### Fallback System

If AI analysis fails (API issues, rate limits, etc.), the system automatically falls back to the original rule-based algorithm, ensuring the app always works.

## Key Features

### 1. AI Toggle
- Users can choose between AI analysis and basic algorithm
- Visual indicator shows when AI is active
- Loading states during AI analysis

### 2. Comprehensive Analysis
- **Clarity**: How clear and understandable the prompt is
- **Specificity**: How specific and detailed the requirements are
- **Context**: How well context, audience, and purpose are defined
- **Constraints**: How well constraints and limitations are specified
- **Tone**: How appropriate the tone is for the intended purpose
- **Structure**: How well-organized and structured the prompt is

### 3. AI-Improved Prompts
- The AI generates significantly better versions of user prompts
- Users can copy and use improved prompts directly
- Reasoning is provided for each improvement

### 4. Category-Specific Guidance
- 5 prompt categories: Writing, Analysis, Creative, Technical, Research
- Best practices and examples for each category
- AI considers category-specific requirements when analyzing

## Code Structure

### Main Files

- `utils/ai-agent.ts` - AI agent service and interfaces
- `app/prompts/page.tsx` - Updated prompts page with AI integration

### Key Functions

- `analyzePromptWithAI()` - Main AI analysis function
- `analyzePromptBasic()` - Fallback algorithm
- `getPromptCategories()` - Category definitions and best practices

### Interfaces

```typescript
interface AIAnalysisResult {
  clarity: number;
  specificity: number;
  context: number;
  constraints: number;
  tone: number;
  structure: number;
  overall: number;
  category: string;
  feedback: string[];
  suggestions: string[];
  strengths: string[];
  improvements: string[];
  confidence: number;
  improvedPrompt: string;
  reasoning: string;
}
```

## Usage Examples

### Basic Usage

1. Navigate to the Prompts page
2. Enable "Use AI Analysis" toggle
3. Enter your prompt
4. Click "Analyze Prompt"
5. Review the AI analysis and improved prompt
6. Use the improved prompt if desired

### Example Prompts to Test

**Poor Prompt:**
```
Write about climate change
```

**Good Prompt:**
```
Write a 1000-word academic essay analyzing the economic impacts of climate change on coastal communities. Include at least 3 peer-reviewed sources, focus on three specific economic sectors, and use APA citation style. Maintain an objective, scholarly tone suitable for university-level readers.
```

## Troubleshooting

### Common Issues

1. **"AI analysis failed" error**
   - Check your OpenAI API key
   - Verify you have sufficient API credits
   - Check your internet connection

2. **Slow analysis**
   - AI analysis takes 2-5 seconds typically
   - Check OpenAI API status
   - Consider using basic algorithm for faster results

3. **API rate limits**
   - OpenAI has rate limits based on your plan
   - Consider upgrading your OpenAI plan
   - Use basic algorithm as fallback

### Debug Mode

Check the browser console for detailed error messages and API responses.

## Cost Considerations

- **OpenAI API costs** depend on your usage
- **GPT-4** costs approximately $0.03 per 1K input tokens
- **Typical prompt analysis** costs $0.01-0.05 per analysis
- **Consider setting usage limits** in your OpenAI dashboard

## Security Notes

⚠️ **Important**: The current implementation uses `dangerouslyAllowBrowser: true` which exposes your API key to the client. For production:

1. **Move API calls to server-side** (API routes)
2. **Implement rate limiting**
3. **Add user authentication**
4. **Monitor API usage**

## Future Enhancements

1. **Multiple AI models** (Claude, Gemini)
2. **Custom scoring weights** per user
3. **Prompt templates** and saved prompts
4. **Collaborative prompt improvement**
5. **A/B testing** of different prompt versions

## Learning Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [Best Practices for Prompt Engineering](https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-openai-api)

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review browser console for errors
3. Verify your OpenAI API key and credits
4. Test with the basic algorithm first

---

**Happy Prompt Engineering! 🚀**
