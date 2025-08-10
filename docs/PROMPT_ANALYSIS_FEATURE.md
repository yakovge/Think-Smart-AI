# AI-Powered Prompt Analysis Feature

## Overview
The Prompt Master section now includes an advanced AI-powered analysis feature that uses Claude AI to evaluate and improve user prompts. The system provides detailed grading, suggestions, and even generates improved versions of prompts.

## Features

### 1. Dual Analysis Modes
- **Claude AI Mode**: Uses Claude API for sophisticated analysis (when API key is configured)
- **Built-in Mode**: Falls back to intelligent pattern-matching algorithm (always available)

### 2. Comprehensive Scoring System
The analyzer evaluates prompts across six dimensions:
- **Clarity** (0-100): How clear and understandable the prompt is
- **Specificity** (0-100): How specific the requirements are
- **Context** (0-100): How well the context and purpose are defined
- **Constraints** (0-100): How well constraints and limitations are specified
- **Tone** (0-100): How well the desired tone is conveyed
- **Structure** (0-100): How well-organized the prompt is

### 3. Letter Grade System
Prompts receive letter grades based on their overall score:
- A+ (95-100): Exceptional
- A (90-94): Excellent
- A- (87-89): Very Good
- B+ (83-86): Good
- B (80-82): Above Average
- B- (77-79): Satisfactory
- C+ (73-76): Acceptable
- C (70-72): Average
- C- (67-69): Below Average
- D+ (63-66): Poor
- D (60-62): Very Poor
- F (Below 60): Failing

### 4. Intelligent Feedback
The system provides:
- **Strengths**: What the prompt does well
- **Improvements**: Areas needing enhancement
- **Suggestions**: Specific actionable recommendations
- **Improved Prompt**: AI-generated better version (Claude API only)
- **Reasoning**: Explanation of the analysis

### 5. Category Detection
Automatically categorizes prompts into:
- Writing
- Analysis
- Creative
- Technical
- Research

Each category has customized scoring weights and best practices.

## Technical Implementation

### API Route
- **Endpoint**: `/api/analyze-prompt`
- **Method**: POST
- **Payload**: `{ prompt: string, category?: string }`
- **Response**: Complete analysis with scores, feedback, and grade

### Claude Integration
- Uses Claude 3 Haiku model (fast and cost-effective)
- Graceful fallback to built-in analysis if API unavailable
- Automatic API status detection
- Rate limiting and error handling

### Built-in Analysis Algorithm
The fallback algorithm uses sophisticated pattern matching to evaluate:
- Word count and complexity
- Presence of specific requirements
- Format specifications
- Audience targeting
- Constraint definitions
- Organizational structure

## Configuration

### Environment Variables
```env
# Required for Claude AI features
ANTHROPIC_API_KEY=your_api_key_here

# Optional: Model selection
CLAUDE_MODEL=claude-3-haiku-20240307
```

### Getting an API Key
1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Create an account or sign in
3. Generate an API key
4. Add to `.env.local` file

## Usage

### For Users
1. Navigate to the Prompt Master section
2. Enter your prompt in the text area
3. Toggle "Use AI Analysis" for Claude-powered analysis
4. Click "Analyze Prompt"
5. Review scores, grade, and feedback
6. Use the improved prompt suggestion if available
7. Iterate to improve your prompt

### For Developers
```javascript
// Import the analysis function
import { analyzePromptWithAI } from '@/utils/ai-agent'

// Analyze a prompt
const result = await analyzePromptWithAI(
  "Your prompt here",
  true // Use real API (false for mock)
)

// Access results
console.log(result.grade)        // Letter grade
console.log(result.overall)      // Overall score
console.log(result.suggestions)  // Array of suggestions
console.log(result.improvedPrompt) // Better version
```

## Testing

### Unit Tests
```bash
# Run prompt analysis tests
npm test -- __tests__/prompt-analysis.test.ts
```

### API Tests
```bash
# Run API route tests
npm test -- __tests__/api/analyze-prompt.test.ts
```

### Manual Testing
1. Test without API key (fallback mode)
2. Test with invalid API key (error handling)
3. Test with valid API key (full features)
4. Test various prompt types and lengths
5. Verify grade calculations
6. Check UI responsiveness

## Performance Considerations

### Caching
- No caching implemented (each analysis is unique)
- Consider adding Redis cache for repeated prompts

### Rate Limiting
- Claude API has rate limits
- Fallback prevents service interruption
- Consider implementing request queuing for high traffic

### Cost Optimization
- Uses Claude 3 Haiku (most cost-effective)
- Fallback algorithm has zero cost
- Monitor API usage in Anthropic console

## Future Enhancements

### Planned Features
1. **Prompt History**: Save and compare previous analyses
2. **Batch Analysis**: Analyze multiple prompts at once
3. **Custom Rubrics**: User-defined scoring criteria
4. **Export Reports**: PDF/CSV export of analyses
5. **Team Features**: Share prompts and analyses
6. **A/B Testing**: Compare prompt variations
7. **Multi-language**: Support for non-English prompts

### API Improvements
1. **Multiple Models**: Support for GPT-4, Gemini, etc.
2. **Custom Fine-tuning**: Domain-specific analysis
3. **Webhook Integration**: Real-time notifications
4. **Analytics Dashboard**: Usage statistics

## Troubleshooting

### Common Issues

#### API Key Not Working
- Verify key in Anthropic console
- Check for typos in `.env.local`
- Ensure no spaces around the key
- Restart development server

#### Fallback Always Active
- Check browser console for errors
- Verify API route is accessible
- Check network tab for 401/500 errors

#### Grades Don't Match Scores
- Grade boundaries are fixed
- Check the calculation in route.ts
- Verify overall score calculation

## Security Considerations

### API Key Protection
- Never commit `.env.local` to git
- Use environment variables in production
- Implement rate limiting
- Monitor for unusual usage

### Input Validation
- Prompts are sanitized
- Maximum length enforced
- No code execution
- XSS prevention

## Support

### Documentation
- This file: Feature overview
- README.md: General project info
- CLAUDE.md: Development guide

### Getting Help
- GitHub Issues: Bug reports
- GitHub Discussions: Questions
- API Docs: [Anthropic Documentation](https://docs.anthropic.com/)