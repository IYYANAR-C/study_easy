import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, BookOpen, BrainCircuit } from 'lucide-react';
import { Logo } from '../ui/Logo';

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-surface-canvas">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#2E1065] via-[#5B21B6] to-[#7C3AED] text-white p-10 xl:p-12 flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.28) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(196,181,253,0.4) 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10">
          <Link to="/">
            <Logo light />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs font-medium text-brand-100">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered PDF Learning Workspace
          </div>
          <h2 className="text-3xl xl:text-4xl font-extrabold font-display leading-tight tracking-tight">
            Turn dense PDFs into mastery in minutes.
          </h2>
          <p className="text-brand-100/90 text-sm leading-relaxed max-w-md">
            Upload lecture notes, textbooks, or research papers. Learn Easy transforms every page
            into interactive explanations, quizzes, flashcards, and visual mind maps.
          </p>

          <div className="space-y-3 pt-2">
            {[
              { icon: BookOpen, text: 'Context-grounded AI tutor inside your PDF viewer' },
              { icon: BrainCircuit, text: 'Instant quizzes, flashcards & concept mind maps' },
              { icon: CheckCircle2, text: 'Personalized study streaks & exam readiness analytics' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-3 text-sm text-white/90">
                  <div className="h-8 w-8 rounded-lg bg-white/12 border border-white/15 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-brand-200" />
                  </div>
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-5">
          <p className="text-sm text-white/95 leading-relaxed">
            “Learn Easy cut my midterm prep time in half. Explaining formulas straight from my
            professor’s slides feels like having a tutor beside me 24/7.”
          </p>
          <div className="flex items-center gap-3 mt-4">
            <div className="h-9 w-9 rounded-full bg-white text-brand-700 font-bold text-xs flex items-center justify-center">
              SR
            </div>
            <div>
              <p className="text-sm font-semibold">Sofia Ramirez</p>
              <p className="text-xs text-brand-200">Biomedical Engineering · Stanford</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center items-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[440px]">
          <div className="lg:hidden mb-8 flex justify-center">
            <Link to="/">
              <Logo />
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="card-surface rounded-3xl p-7 sm:p-9"
          >
            <div className="mb-7">
              <h1 className="text-2xl font-bold font-display text-ink-primary">{title}</h1>
              {subtitle && <p className="text-sm text-ink-muted mt-1.5">{subtitle}</p>}
            </div>
            {children}
          </motion.div>
          {footer && <div className="mt-6 text-center text-sm text-ink-muted">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
