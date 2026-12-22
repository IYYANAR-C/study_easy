import { Link, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  Flame,
  HelpCircle,
  Layers,
  Network,
  Sparkles,
  TrendingUp,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { useAppState } from '../../context/AppStateContext';
import { WEEKLY_ACTIVITY_DATA } from '../../data/mockData';
import { formatRelativeDate } from '../../utils/cn';

const QUICK_ACTIONS = [
  { to: '/library', label: 'Upload PDF', desc: 'Add lecture notes', icon: Upload, tone: 'bg-brand-600 text-white' },
  { to: '/summaries', label: 'Summarize', desc: 'Extract key notes', icon: FileText, tone: 'bg-brand-50 text-brand-700' },
  { to: '/quizzes', label: 'New Quiz', desc: 'Test your recall', icon: HelpCircle, tone: 'bg-purple-50 text-purple-700' },
  { to: '/flashcards', label: 'Flashcards', desc: 'Review due deck', icon: Layers, tone: 'bg-fuchsia-50 text-fuchsia-700' },
  { to: '/mindmap', label: 'Mind Map', desc: 'Visualize topics', icon: Network, tone: 'bg-indigo-50 text-indigo-700' },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, documents, quizzes, flashcards, tasks, setActiveDocId } = useAppState();

  const dueCards = flashcards.filter((c) => c.mastery !== 'mastered').length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const avgQuizScore =
    quizzes.filter((q) => q.bestScore != null).length > 0
      ? Math.round(
          quizzes
            .filter((q) => q.bestScore != null)
            .reduce((acc, q) => acc + q.bestScore, 0) /
            quizzes.filter((q) => q.bestScore != null).length
        )
      : 0;

  const stats = [
    {
      label: 'Study Documents',
      value: documents.length,
      change: '+2 this week',
      icon: BookOpen,
      iconClass: 'bg-brand-50 text-brand-600',
    },
    {
      label: 'Hours Studied',
      value: `${user.completedHours}h`,
      change: `Goal: ${user.weeklyGoalHours}h / wk`,
      icon: Clock,
      iconClass: 'bg-purple-50 text-purple-600',
    },
    {
      label: 'Avg. Quiz Score',
      value: `${avgQuizScore}%`,
      change: '+6% vs last week',
      icon: TrendingUp,
      iconClass: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Cards Due Today',
      value: dueCards,
      change: `${completedTasks}/${tasks.length} tasks done`,
      icon: Layers,
      iconClass: 'bg-amber-50 text-amber-600',
    },
  ];

  const openDocument = (docId) => {
    setActiveDocId(docId);
    navigate(`/reader/${docId}`);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] text-white p-6 sm:p-8 shadow-elevated">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 88% 20%, rgba(255,255,255,0.34) 0%, transparent 45%), radial-gradient(circle at 12% 90%, rgba(196,181,253,0.4) 0%, transparent 48%)',
          }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-medium text-brand-100">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              {user.streakDays}-day learning streak · Keep it glowing!
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              Welcome back, {user.name.split(' ')[0]}
            </h1>
            <p className="text-sm text-brand-100 leading-relaxed">
              You have <strong className="text-white">{dueCards} flashcards</strong> ready for
              spaced review and <strong className="text-white">{tasks.length - completedTasks} study tasks</strong> remaining this week.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/library">
              <Button variant="white" size="md">
                <Upload className="h-4 w-4" />
                Upload New PDF
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="md"
              onClick={() => openDocument(documents[0]?.id)}
              className="text-white border border-white/25 hover:bg-white/15 hover:text-white"
            >
              <Sparkles className="h-4 w-4" />
              Resume Reading
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} hover className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-ink-muted">{item.label}</p>
                  <p className="text-2xl font-extrabold font-display text-ink-primary mt-1.5 tabular-nums">
                    {item.value}
                  </p>
                </div>
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconClass}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="text-xs text-ink-muted mt-3 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-500" />
                {item.change}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink-primary font-display">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                to={action.to}
                className="group flex items-center gap-3 p-3.5 bg-white border border-surface-border rounded-2xl shadow-card hover:border-brand-300 hover:shadow-soft hover:-translate-y-0.5 transition-all"
              >
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${action.tone}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-primary truncate">{action.label}</p>
                  <p className="text-[11px] text-ink-muted truncate">{action.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Chart + Recent Quizzes */}
      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Learning Activity</CardTitle>
              <CardDescription>Daily active study minutes across reading, quizzes & cards</CardDescription>
            </div>
            <Link to="/analytics">
              <Button variant="ghost" size="xs">
                Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="purpleArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEBF9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E9E4F5',
                      borderRadius: '12px',
                      boxShadow: '0 8px 24px -10px rgba(124,58,237,0.2)',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${value} min`, 'Study time']}
                  />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#7C3AED"
                    strokeWidth={2.5}
                    fill="url(#purpleArea)"
                    activeDot={{ r: 5, fill: '#7C3AED', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Recent Quizzes</CardTitle>
              <CardDescription>Jump back in or beat your best score</CardDescription>
            </div>
            <Link to="/quizzes">
              <Button variant="ghost" size="xs">
                View all
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="flex-1 space-y-3">
            {quizzes.slice(0, 4).map((quiz) => (
              <div
                key={quiz.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-canvas border border-surface-border hover:border-brand-200 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink-primary truncate">{quiz.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-ink-muted">{quiz.questions.length} Qs</span>
                    <span className="text-ink-muted/50">•</span>
                    <Badge
                      variant={
                        quiz.difficulty === 'Easy'
                          ? 'success'
                          : quiz.difficulty === 'Hard'
                            ? 'danger'
                            : 'brand'
                      }
                    >
                      {quiz.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink-primary tabular-nums">
                      {quiz.bestScore != null ? `${quiz.bestScore}%` : 'New'}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {quiz.lastAttempted ? formatRelativeDate(quiz.lastAttempted) : 'Not taken'}
                    </p>
                  </div>
                  <Link to={`/quizzes?quiz=${quiz.id}`}>
                    <Button variant="secondary" size="xs">
                      Start
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Recent Documents</CardTitle>
            <CardDescription>Continue reading where you left off with your AI tutor</CardDescription>
          </div>
          <Link to="/library">
            <Button variant="outline" size="sm">
              Open Library
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {documents.slice(0, 4).map((doc) => (
              <div
                key={doc.id}
                onClick={() => openDocument(doc.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openDocument(doc.id);
                }}
                className="group cursor-pointer rounded-2xl border border-surface-border bg-white p-4 hover:border-brand-300 hover:shadow-elevated hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`h-11 w-11 rounded-xl bg-gradient-to-br ${doc.accent} text-white flex items-center justify-center shadow-sm shrink-0`}
                  >
                    <FileText className="h-5 w-5" />
                  </div>
                  <Badge variant={doc.status === 'ready' ? 'success' : 'warning'} dot>
                    {doc.status === 'ready' ? 'Ready' : 'Indexing'}
                  </Badge>
                </div>
                <h3 className="text-sm font-semibold text-ink-primary line-clamp-2 group-hover:text-brand-700 transition-colors min-h-[40px]">
                  {doc.title}
                </h3>
                <p className="text-xs text-ink-muted mt-1">
                  {doc.subject} · {doc.totalOriginalPages || doc.pages} pages
                </p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                    <span className="text-ink-muted">Reading progress</span>
                    <span className="text-brand-700 tabular-nums">{doc.progress}%</span>
                  </div>
                  <Progress value={doc.progress} size="xs" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
