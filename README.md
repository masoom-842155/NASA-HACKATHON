# 🚀 NASA AI Bioscience Explorer

A Next.js 14 web application that leverages Gemini AI to explore, summarize, and visualize NASA bioscience research data with a futuristic deep-space NASA-style interface.

## 🌌 Features

- **AI-Powered Analysis**: Gemini AI analyzes NASA bioscience research and provides intelligent summaries
- **Interactive Dashboard**: Browse and filter research publications with advanced search capabilities
- **Knowledge Graph**: Visualize relationships between missions, organisms, and research findings
- **NASA Deep Space Theme**: Immersive dark UI with animated starfield background and glassmorphism effects
- **Responsive Design**: Fully responsive interface optimized for all devices
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **AI Integration**: Google Gemini AI
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🎨 Design System

### Color Palette
- **Deep Space Blue**: #0B3D91
- **Jet Black**: #000814
- **Pure White**: #FFFFFF
- **Plasma Orange**: #E03C31 (accent/glow)

### Typography
- **Titles**: Orbitron (futuristic, space-themed)
- **Body**: Exo 2 (clean, modern)

### Visual Style
- Dark, cinematic UI with glowing lines and soft shadows
- Animated starfield background with parallax motion
- Glassmorphism cards with backdrop blur effects
- Smooth fade/slide transitions with Framer Motion
- Hover effects with glows and scale-ups

## 📁 Project Structure

```
src/
├── app/
│   ├── dashboard/          # Research dashboard
│   ├── knowledge-graph/    # Interactive knowledge graph
│   ├── about/             # About page
│   ├── error/             # Error page
│   ├── not-found.tsx      # 404 page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── BackgroundStars.tsx # Animated starfield
│   ├── Navbar.tsx         # Navigation component
│   ├── DashboardCard.tsx  # Publication cards
│   ├── SidebarFilters.tsx # Filter sidebar
│   └── InsightModal.tsx    # AI insights modal
└── lib/
    ├── gemini.ts          # Gemini AI integration
    └── api.ts             # Mock data and API helpers
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Gemini API key
- Clerk account for authentication

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nasa-ai-bioscience-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Option 1: Use the setup script (recommended)
npm run setup-env

# Option 2: Manual setup
cp env.template .env.local

# Edit .env.local with your actual API keys
# Required variables:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_clerk_secret_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

**Environment Variables Setup:**
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Your Clerk publishable key (starts with `pk_`)
- `CLERK_SECRET_KEY`: Your Clerk secret key (starts with `sk_`)
- `NEXT_PUBLIC_GEMINI_API_KEY`: Your Google Gemini API key
- `GEMINI_API_KEY`: Your Google Gemini API key (server-side)
- Optional Clerk URLs for custom routing

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Environment Management

The application uses T3 Env for robust environment variable management:

- **Type Safety**: All environment variables are typed with Zod schemas
- **Runtime Validation**: Variables are validated at startup
- **Better DX**: IntelliSense and autocomplete for env vars
- **Error Handling**: Clear error messages for missing/invalid variables
- **Build-time Checks**: Prevents deployment with invalid configuration

### T3 Env Configuration:
```typescript
// src/env.js - Centralized environment variable management
export const env = createEnv({
  server: {
    CLERK_SECRET_KEY: z.string().min(1),
    GEMINI_API_KEY: z.string().min(1),
  },
  client: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1),
    NEXT_PUBLIC_GEMINI_API_KEY: z.string().min(1),
    // ... other client variables
  },
  runtimeEnv: {
    // Manual destructuring for edge runtime compatibility
  }
});
```

## 🔐 Authentication

The application uses Clerk for secure user authentication with the following features:

- **Secure Sign-in/Sign-up**: Modern authentication with social providers
- **Protected Routes**: Dashboard and profile pages require authentication
- **User Management**: Complete user profile management
- **Session Management**: Secure session handling
- **NASA-themed UI**: Custom styled authentication components

### Authentication Flow:
1. **Public Access**: Landing page, about page, and knowledge graph are publicly accessible
2. **Protected Access**: Dashboard and profile require authentication
3. **User Experience**: Personalized welcome messages and user-specific content

## 🧠 Gemini AI Integration

The application uses Google's Gemini AI to analyze NASA bioscience research abstracts and generate intelligent summaries. The AI integration includes:

- **Abstract Analysis**: Processes research abstracts to extract key information
- **Intelligent Summarization**: Generates human-readable summaries of complex research
- **Impact Assessment**: Evaluates research implications for space exploration
- **Tag Generation**: Automatically categorizes research with relevant tags

### Example AI Prompt:
```
You are an expert in space biosciences and AI research analysis.
Analyze this NASA bioscience study abstract and provide a comprehensive summary.

[Abstract content]

Please extract and return the following information in JSON format:
- title: A clear, descriptive title for the study
- mission: The NASA mission or expedition name
- year: The year of the study
- organism: The primary organism or subject studied
- summary: A 3-sentence summary of the key findings
- impact: How this research impacts future Moon/Mars human exploration
- keyFindings: Array of 3-5 key findings from the study
- tags: Array of relevant research tags
```

## 📱 Pages

### 🏠 Landing Page (`/`)
- Hero section with NASA Space Apps 2025 branding
- Feature showcase with animated cards
- Dynamic call-to-action buttons based on authentication status
- Personalized welcome messages for signed-in users
- Animated starfield background

### 📊 Dashboard (`/dashboard`) - **Protected**
- Research publication grid with filtering
- Advanced search capabilities
- Sidebar filters for missions, organisms, years, and tags
- AI-powered insights modal
- Requires authentication to access

### 🕸️ Knowledge Graph (`/knowledge-graph`)
- Interactive network visualization
- Node relationships between publications, missions, and organisms
- Hover tooltips and selection interactions
- Graph statistics and legend
- Publicly accessible

### 👤 Profile (`/profile`) - **Protected**
- User profile management with Clerk
- Mission statistics and achievements
- Account settings and preferences
- Requires authentication to access

### 🔐 Authentication Pages
- **Sign In (`/sign-in`)**: NASA-themed sign-in page
- **Sign Up (`/sign-up`)**: Registration with benefits overview
- Custom styled Clerk components with space theme

### ℹ️ About (`/about`)
- Project mission and NASA Space Apps context
- Technology stack overview
- Credits and acknowledgments
- Links to NASA resources
- Publicly accessible

### 🚨 Error Pages
- "Lost in Space" themed 404 page
- Animated space elements
- Navigation options to return to main sections

## 🎯 Key Components

### BackgroundStars
Animated starfield background with:
- Multiple layers of moving stars
- Shooting star animations
- Parallax motion effects
- Performance-optimized rendering

### DashboardCard
Publication cards featuring:
- Glassmorphism design
- Hover animations
- Tag display
- AI summary indicators

### InsightModal
AI-powered insights modal with:
- Comprehensive research analysis
- Key findings visualization
- Related research suggestions
- Impact assessment

### KnowledgeGraph
Interactive network visualization with:
- SVG-based node rendering
- Animated edge connections
- Interactive node selection
- Responsive design

## 🚀 Deployment

The application is optimized for deployment on Vercel:

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables:
- `NEXT_PUBLIC_GEMINI_API_KEY`: Your Google Gemini API key
- `GEMINI_API_KEY`: Your Google Gemini API key (server-side)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Your Clerk publishable key
- `CLERK_SECRET_KEY`: Your Clerk secret key
- Optional Clerk URLs for custom routing

**T3 Env Benefits:**
- ✅ Type-safe environment variables
- ✅ Runtime validation
- ✅ Better error messages
- ✅ Automatic validation on build

## 🤝 Contributing

This project was developed for NASA Space Apps 2025. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **NASA**: For providing open access to bioscience research data
- **Google**: For Gemini AI technology
- **NASA Space Apps**: For the hackathon platform
- **Open Source Community**: For the amazing tools and libraries

## 🔗 Links

- [NASA Space Apps Challenge](https://www.spaceappschallenge.org/)
- [NASA Open Data Portal](https://data.nasa.gov/)
- [Google Gemini AI](https://ai.google.dev/)
- [Next.js Documentation](https://nextjs.org/docs)

---

Built with ❤️ for NASA Space Apps 2025 • Powered by Gemini AI • Ready for the future of space exploration