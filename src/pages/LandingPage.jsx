import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  FileText,
  HelpCircle,
  Layers,
  Network,
  Sparkles,
  UploadCloud,
  Zap,
  ShieldCheck,
  CalendarClock,
} from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Logo } from '../components/ui/Logo';

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Interactive PDF Reader',
    description: 'Highlight any paragraph or formula for instant plain-English explanations grounded directly in your document.',
    to: '/reader',
  },
  {
    icon: FileText,
    title: 'AI Summary Studio',
    description: 'Condense 60-page lecture packets into concise executive briefs, bullet cheat sheets, or ELI5 study guides.',
    to: '/summaries',
  },
  {
    icon: HelpCircle,
    title: 'Adaptive Quiz Generator',
    description: 'Generate practice MCQs by difficulty with step-by-step explanations and instant mastery scoring.',
    to: '/quizzes',
  },
  {
    icon: Layers,
    title: 'Spaced Flashcards',
    description: 'Flip 3D review cards and rate confidence so Learn Easy schedules your next review right before forgetting.',
    to: '/flashcards',
  },
  {
    icon: Network,
    title: 'Visual Mind Maps',
    description: 'See how concepts connect across chapters with an interactive clickable hierarchy explorer.',
    to: '/mindmap',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Planner',
    description: 'Track study hours, quiz accuracy trends, subject mastery, and stay ahead with a weekly study schedule.',
    to: '/analytics',
  },
];

const STEPS = [
  {
    step: '01',
    icon: UploadCloud,
    title: 'Upload your study PDF',
    description: 'Drop lecture slides, textbook chapters, or research papers. Learn Easy indexes every page in seconds.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Explore with your AI tutor',
    description: 'Ask questions, explain highlighted formulas, generate crisp summaries, and map out core relationships.',
  },
  {
    step: '03',
    icon: Brain,
    title: 'Practice & retain faster',
    description: 'Test yourself with generated quizzes and spaced flashcards while tracking progress toward exam readiness.',
  },
];

const PREVIEW_TABS = [
  {
    id: 'explain',
    label: 'Explain PDF',
    title: 'Instant context-aware explanation',
    prompt: '“Why does ReLU help deep networks train better than Sigmoid?”',
    answer:
      'ReLU keeps a constant derivative of 1 for positive values, so gradients stay healthy when flowing backward through dozens of layers. Sigmoid caps at 0.25, which shrinks early-layer updates toward zero.',
    bullets: ['No saturation on positive inputs', 'Faster matrix compute on GPUs', 'Pair with He initialization'],
  },
  {
    id: 'quiz',
    label: 'Auto Quiz',
    title: 'One-click exam check from Page 3',
    prompt: 'Q1: Which calculus rule powers backpropagation across layers?',
    answer: 'Correct Answer: Chain Rule — applied recursively from the output loss scalar backward to every weight matrix.',
    bullets: ['Difficulty: Medium', 'Grounded in Ch. 3 · p. 3', 'Instant mastery tracking'],
  },
  {
    id: 'summary',
    label: 'Smart Summary',
    title: 'Executive notes in seconds',
    prompt: 'Introduction to Neural Networks.pdf · 42 pages → 3 min brief',
    answer:
      'Neural networks combine weighted sums with nonlinear activations, learn via chain-rule backpropagation, and generalize through dropout and early stopping.',
    bullets: ['4 key takeaways extracted', 'Glossary auto-indexed', 'Export-ready bullet sheet'],
  },
];

export function LandingPage() {
  const [activeTab, setActiveTab] = useState(PREVIEW_TABS[0].id);
  const currentPreview = PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];

  return (
    <div className="min-h-screen bg-surface-canvas text-ink-primary overflow-x-clip">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 bg-soft-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex mb-5"
            >
              <Badge variant="brand" className="px-3.5 py-1 text-xs shadow-sm">
                <Sparkles className="h-3.5 w-3.5 mr-0.5" />
                Meet Learn Easy · AI-Powered PDF Learning Assistant
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05 }}
              className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold font-display tracking-tight leading-[1.08] text-ink-primary"
            >
              Transform static PDFs into{' '}
              <span className="bg-gradient-to-r from-brand-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                interactive learning
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mx-auto"
            >
              Upload lecture notes, textbooks, or research papers. Chat with your documents,
              generate summaries, practice with AI quizzes, flip 3D flashcards, and visualize
              every concept—inside one calm, focused workspace.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.18 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <Link to="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto px-7">
                  Open Student Dashboard
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </Link>
              <Link to="/reader" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto px-7">
                  <BookOpen className="h-4.5 w-4.5 text-brand-600" />
                  Try Interactive PDF Reader
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-brand-600" />
                Instant summaries & quizzes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
                Built for focused exam prep
              </span>
            </motion.div>
          </div>

          {/* Interactive Workspace Showcase */}
          <motion.div
            id="preview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-14 max-w-5xl mx-auto"
          >
            <div className="rounded-3xl p-2.5 bg-white/70 border border-brand-200/70 shadow-elevated backdrop-blur-sm">
              <div className="rounded-2xl bg-white border border-surface-border overflow-hidden">
                {/* Browser chrome */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-surface-border bg-surface-canvas/70">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-300" />
                    <span className="h-3 w-3 rounded-full bg-amber-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-300" />
                    <span className="ml-2 text-xs font-medium text-ink-muted">
                      Introduction to Neural Networks.pdf
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-surface-border">
                    {PREVIEW_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          activeTab === tab.id
                            ? 'bg-brand-600 text-white shadow-sm'
                            : 'text-ink-muted hover:text-ink-primary'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-surface-border">
                  {/* Mock PDF pane */}
                  <div className="md:col-span-7 p-6 sm:p-8 bg-surface-canvas/40">
                    <Badge variant="soft" className="mb-3">
                      Chapter 2 · Nonlinearity
                    </Badge>
                    <h3 className="text-xl font-bold font-display text-ink-primary">
                      Activation Functions & Expressive Power
                    </h3>
                    <div className="mt-4 space-y-3 text-sm text-ink-secondary leading-relaxed">
                      <p>
                        If every neuron used the identity function, even a 100-layer network would
                        collapse into a single linear transformation. Nonlinear activations unlock
                        universal approximation across real-world tasks.
                      </p>
                      <p className="rounded-xl bg-brand-100/70 border border-brand-200 px-3.5 py-2.5 text-ink-primary font-medium">
                        ReLU (f(z) = max(0, z)) preserves strong gradients for positive inputs,
                        dramatically speeding up convergence in deep architectures.
                      </p>
                      <p className="text-ink-muted text-xs pt-1">
                        Click the tabs above to preview how Learn Easy responds to this exact page.
                      </p>
                    </div>
                  </div>

                  {/* Mock AI panel */}
                  <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-brand-700 mb-3">
                        <div className="h-6 w-6 rounded-lg bg-brand-100 flex items-center justify-center">
                          <Sparkles className="h-3.5 w-3.5 text-brand-600" />
                        </div>
                        {currentPreview.title}
                      </div>
                      <div className="rounded-xl bg-surface-muted border border-surface-border px-3.5 py-2.5 text-xs font-medium text-ink-primary">
                        {currentPreview.prompt}
                      </div>
                      <div className="mt-3 rounded-xl bg-brand-50/70 border border-brand-100 px-3.5 py-3 text-sm text-ink-secondary leading-relaxed">
                        {currentPreview.answer}
                      </div>
                      <ul className="mt-4 space-y-1.5">
                        {currentPreview.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2 text-xs text-ink-secondary">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-600 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/reader" className="mt-5 inline-flex">
                      <Button variant="secondary" size="sm" className="w-full justify-center">
                        Open Live Reader
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 border-y border-surface-border bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '2.4M+', label: 'PDF pages summarized' },
            { value: '94%', label: 'Average recall boost' },
            { value: '3.2x', label: 'Faster exam preparation' },
            { value: '48K+', label: 'Active university students' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold font-display text-brand-600 tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm text-ink-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <Badge variant="soft" className="mb-3">
              Complete Learning Toolkit
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-ink-primary">
              Everything you need to master any PDF
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Stop juggling five disconnected study apps. Learn Easy combines reading, synthesis,
              active recall, and scheduling in one cohesive workspace.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                >
                  <Link
                    to={feature.to}
                    className="group block h-full bg-white border border-surface-border rounded-2xl p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 hover:border-brand-200 transition-all duration-200"
                  >
                    <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold font-display text-ink-primary">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                      {feature.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:gap-2 transition-all">
                      Explore tool
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white border-y border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <Badge variant="soft" className="mb-3">
              Simple Workflow
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-ink-primary">
              From upload to exam confidence in 3 steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-surface-canvas border border-surface-border p-7"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="h-12 w-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-soft">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="text-3xl font-extrabold font-display text-brand-200 tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold font-display text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3B0764] via-[#6D28D9] to-[#7C3AED] text-white px-7 py-14 sm:px-14 text-center shadow-elevated">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.3) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(221,214,254,0.35) 0%, transparent 48%)',
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-medium mb-4">
                <CalendarClock className="h-3.5 w-3.5" />
                Ready for your next exam week
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight">
                Study smarter with every page you read
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brand-100 leading-relaxed">
                Jump into the interactive workspace now—pre-loaded with realistic lecture PDFs,
                summaries, quizzes, flashcards, and mind maps.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/signup">
                  <Button variant="white" size="lg">
                    Create Free Account
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="text-white hover:bg-white/15 hover:text-white border border-white/25"
                  >
                    Launch Demo Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-surface-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-surface-border/70">
            <div className="lg:col-span-2">
              <Logo />
              <p className="text-sm text-ink-muted mt-3 max-w-sm leading-relaxed">
                AI-powered PDF learning assistant that helps students read deeply, test actively,
                and retain more in less time.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-primary mb-3">
                Platform
              </h4>
              <ul className="space-y-2 text-sm text-ink-muted">
                <li><Link to="/dashboard" className="hover:text-brand-600 transition-colors">Student Dashboard</Link></li>
                <li><Link to="/library" className="hover:text-brand-600 transition-colors">PDF Library</Link></li>
                <li><Link to="/reader" className="hover:text-brand-600 transition-colors">PDF Reader</Link></li>
                <li><Link to="/summaries" className="hover:text-brand-600 transition-colors">AI Summaries</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-primary mb-3">
                Study Tools
              </h4>
              <ul className="space-y-2 text-sm text-ink-muted">
                <li><Link to="/quizzes" className="hover:text-brand-600 transition-colors">Quiz Generator</Link></li>
                <li><Link to="/flashcards" className="hover:text-brand-600 transition-colors">Flashcards</Link></li>
                <li><Link to="/mindmap" className="hover:text-brand-600 transition-colors">Mind Maps</Link></li>
                <li><Link to="/planner" className="hover:text-brand-600 transition-colors">Study Planner</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
            <p>© {new Date().getFullYear()} Learn Easy. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/login" className="hover:text-brand-600 transition-colors">Log in</Link>
              <Link to="/signup" className="hover:text-brand-600 transition-colors">Sign up</Link>
              <Link to="/analytics" className="hover:text-brand-600 transition-colors">Analytics</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
