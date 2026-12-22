import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, BarChart3, Clock, Flame, TrendingUp } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { useAppState } from '../../context/AppStateContext';
import {
  SCORE_TREND_DATA,
  SUBJECT_MASTERY_DATA,
  TIME_ALLOCATION_DATA,
  WEEKLY_ACTIVITY_DATA,
} from '../../data/mockData';

export function AnalyticsPage() {
  const { user, flashcards, quizzes } = useAppState();
  const masteredCards = flashcards.filter((c) => c.mastery === 'mastered').length;
  const totalMinutes = WEEKLY_ACTIVITY_DATA.reduce((sum, d) => sum + d.minutes, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning Analytics"
        description="Measure consistency, quiz performance trends, and subject-level mastery across all PDFs."
        badge={
          <Badge variant="brand">
            <BarChart3 className="h-3 w-3" />
            Weekly Insights
          </Badge>
        }
      />

      {/* Top KPI Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Focus Time',
            value: `${(totalMinutes / 60).toFixed(1)}h`,
            hint: 'Past 7 days',
            icon: Clock,
            tone: 'bg-brand-50 text-brand-600',
          },
          {
            label: 'Current Streak',
            value: `${user.streakDays} days`,
            hint: 'Personal best: 18 days',
            icon: Flame,
            tone: 'bg-amber-50 text-amber-600',
          },
          {
            label: 'Mastered Cards',
            value: `${masteredCards}/${flashcards.length}`,
            hint: `${Math.round((masteredCards / Math.max(1, flashcards.length)) * 100)}% retained`,
            icon: Award,
            tone: 'bg-emerald-50 text-emerald-600',
          },
          {
            label: 'Quizzes Completed',
            value: quizzes.filter((q) => q.bestScore != null).length,
            hint: '+19% accuracy gain in 6 wks',
            icon: TrendingUp,
            tone: 'bg-purple-50 text-purple-600',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
                  <p className="text-2xl font-extrabold font-display text-ink-primary mt-1 tabular-nums">
                    {kpi.value}
                  </p>
                  <p className="text-xs text-ink-muted mt-2">{kpi.hint}</p>
                </div>
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${kpi.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Line & Bar charts */}
      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Quiz Accuracy & Recall Trend</CardTitle>
              <CardDescription>6-week trajectory across all active courses</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[270px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SCORE_TREND_DATA} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEBF9" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <YAxis domain={[55, 100]} axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E9E4F5',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="score" name="Quiz Score %" stroke="#7C3AED" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="recall" name="Recall Rate %" stroke="#C084FC" strokeWidth={2.5} strokeDasharray="4 4" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Study Mode Breakdown</CardTitle>
              <CardDescription>Where your study hours went this week</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[270px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TIME_ALLOCATION_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={94}
                    paddingAngle={4}
                  >
                    {TIME_ALLOCATION_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Share']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E9E4F5',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pages bar + Subject mastery */}
      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Pages Read per Day</CardTitle>
              <CardDescription>PDF reading volume across the week</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -22, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEBF9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#7A7391', fontSize: 12 }} />
                  <Tooltip
                    formatter={(val) => [`${val} pages`, 'Read']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E9E4F5',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="pages" fill="#7C3AED" radius={[8, 8, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Subject Mastery</CardTitle>
              <CardDescription>Readiness score based on reading, quizzes & cards</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {SUBJECT_MASTERY_DATA.map((sub) => (
              <div key={sub.subject} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink-primary">{sub.subject}</span>
                  <span className="text-xs text-ink-muted tabular-nums">
                    {sub.hours}h · <strong className="text-brand-700">{sub.mastery}%</strong>
                  </span>
                </div>
                <Progress value={sub.mastery} size="sm" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
