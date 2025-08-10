# ThinkSmart.AI - Educational AI Learning Platform

A powerful, engaging web application that teaches teens and kids to use AI wisely, critically, and effectively.

## 🚀 Features

### Core Learning Modules
- **🎥 Video Lessons** - Interactive lessons on AI prompting, hallucinations, ethics, and deepfakes
- **✅ Fact-Checking Challenge** - AI-powered game to distinguish truth from fiction across 10 progressive levels
- **🕵️‍♀️ Deepfake Detective** - Train your eye to spot AI-generated images
- **🎯 Prompt Master Zone** - Learn to write effective AI prompts with AI analysis and grading
- **🧩 AI Escape Room** - Solve puzzles using AI knowledge
- **📊 Progress Dashboard** - Track your learning journey

### Educational Framework
- **Critical Thinking First** - Every feature promotes analysis and skepticism
- **Gamified Learning** - Scores, badges, and achievements
- **Accessibility Focused** - Dyslexia-friendly fonts, captions, mobile-responsive
- **Safety First** - Child-friendly, no real-time public chat

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
ThinkSmartAI/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Progress tracking
│   ├── deepfake/         # Deepfake detection game
│   ├── escape-room/      # AI escape room puzzles
│   ├── lessons/          # Video lessons
│   └── globals.css       # Global styles
├── components/            # Reusable components
│   ├── common/           # Shared components
│   └── ui/              # UI components
├── data/                 # Static data
│   ├── lessons.ts        # Lesson content
│   └── deepfake-images.ts # Deepfake image data
├── lib/                  # Utilities and store
│   └── store.ts         # Zustand state management
├── types/                # TypeScript definitions
├── utils/                # Helper functions
└── public/               # Static assets
    └── images/
        └── deepfake/     # Deepfake images
```

## 🎮 Deepfake Detective Game

### How to Add Images

The deepfake detection game uses images stored in `public/images/deepfake/`. To add new images:

1. **Save your image** as a JPG file (e.g., `person-3.jpg`)
2. **Place it** in the `public/images/deepfake/` folder
3. **The game will automatically** detect and use the image

### Current Images
- `person-1.jpg` - AI-generated person (easy)
- `person-2.jpg` - Real person (easy) 
- `person-3.jpg` - AI-generated person with necklace anomaly (medium)
- `person-4.jpg` - AI-generated person with perfect teeth (medium)
- `object-1.jpg` - AI-generated object (medium)
- `scene-1.jpg` - AI-generated scene (hard)

### Image Requirements
- **Format**: JPG files
- **Naming**: Must match the IDs in `data/deepfake-images.ts`
- **Size**: Recommended max 800px width for performance
- **Content**: Should demonstrate clear deepfake indicators

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd ThinkSmartAI

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_APP_NAME=ThinkSmart.AI
NEXT_PUBLIC_APP_VERSION=1.0.0

# Optional: Claude API for AI-powered prompt analysis
# Get your API key from https://console.anthropic.com/
ANTHROPIC_API_KEY=your_claude_api_key_here
```

**Note:** The Claude API key is optional. Without it, the prompt analyzer will use a built-in algorithm. With the API key, you'll get more advanced AI-powered analysis with better suggestions and grading.

## 🎯 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
npm run format       # Format code with Prettier
npm run analyze      # Analyze bundle size
```

### Code Quality
- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Error boundaries** for graceful error handling

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)
- **Neutral**: Gray scale

### Typography
- **Primary**: Inter (dyslexia-friendly)
- **Fallback**: system-ui, sans-serif

### Aceessibility
- **Font**: Dyslexia-friendly Inter font
- **Motion**: Respects `prefers-reduced-motion`
- **Focus**: Clear focus indicators
- **Contrast**: WCAG AA compliant

## 📊 Performance

### Optimizations
- **Image optimization** with Next.js Image component
- **Code splitting** for faster initial loads
- **Bundle analysis** with @next/bundle-analyzer
- **Spatial partitioning** for particle animations (O(n) vs O(n²))

### Monitoring
- **Core Web Vitals** tracking
- **Error boundaries** for graceful failures
- **Performance metrics** collection: LCP, FID, CLS

## 🧪 Testing

### Test Setup
- **Jest** for unit testing
- **React Testing Library** for component testing
- **TypeScript** for type checking

### Running Tests
```bash
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker
```bash
# Build image
docker build -t thinksmart-ai .

# Run container
docker run -p 3000:3000 thinksmart-ai
```

### Environment Variables
Set these in your deployment platform:
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_APP_VERSION`

## 🤝 Contributing

### Development Workflow
1. **Fork** the repository
2. **Create** a feature branch
- **Make** your changes
4. **Test** thoroughly
5. **Submit** a pull request

### Code Standards
- **TypeScript** for all new code
- **ESLint** rules must pass
- **Prettier** formatting required
- **Error boundaries** for new components
- **Accessibility** considerations

## 📈 Roadmap

### Phase 1: Core Features ✅
- [x] Video lessons with quizzes
- [x] Deepfake detection game
- [x] Interactive AI scenarios
- [x] Progress dashboard
- [x] AI escape room

### Phase 2: Advanced Features 🚧
- [ ] Prompt Master Zone
- [ ] Build-Your-Bot feature
- [ ] Global Challenge Mode
- [ ] Advanced analytics

### Phase 3: Scale & Polish
- [ ] User authentication
- [ ] Cloud deployment
- [ ] Mobile app
- [ ] Classroom integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **TailwindCSS** for the utility-first CSS
- **Framer Motion** for smooth animations
- **Educational community** for feedback and testing

## 🆘 Support

### Common Issues

**Images not showing in Deepfake Detective:**
1. Check that image files exist in `public/images/deepfake/`
2. Verify file names match the IDs in `data/deepfake-images.ts`
3. Ensure images are JPG format

**Development server won't start:**
1. Delete `.next` folder: `rm -rf .next`
2. Reinstall dependencies: `npm install`
3. Clear npm cache: `npm cache clean --force`

**TypeScript errors:**
1. Run `npm run type-check`
2. Check for missing dependencies
3. Verify import paths

### Getting Help
- **Issues**: Create a GitHub issue
- **Discussions**: Use GitHub Discussions
- **Documentation**: Check this README first

---

**Built with ❤️ for the next generation of AI-savvy learners** 