import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { Modal } from '../../components/ui/Modal';
import { Input, Select } from '../../components/ui/Input';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function StudyPlannerPage() {
  const { toast } = useToast();
  const { documents, tasks, addTask, toggleTask, deleteTask } = useAppState();

  const [dayFilter, setDayFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Machine Learning');
  const [day, setDay] = useState('Wed');
  const [time, setTime] = useState('03:00 PM');
  const [duration, setDuration] = useState('35 min');
  const [priority, setPriority] = useState('medium');
  const [docId, setDocId] = useState(documents[0]?.id || '');

  const visibleTasks = useMemo(
    () => (dayFilter === 'All' ? tasks : tasks.filter((t) => t.day === dayFilter)),
    [tasks, dayFilter]
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      subject,
      day,
      time,
      duration,
      priority,
      docId,
    });
    setTitle('');
    setModalOpen(false);
    toast({ title: 'Study session scheduled', description: `${day} at ${time}`, variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Study Planner"
        description="Plan focused reading, quiz, and flashcard blocks across your week."
        badge={
          <Badge variant="brand">
            <CalendarClock className="h-3 w-3" />
            Weekly Schedule
          </Badge>
        }
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Study Task
          </Button>
        }
      />

      {/* Weekly Progress Card */}
      <Card className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold font-display text-ink-primary">
              Weekly Completion Progress
            </span>
            <span className="text-xs font-bold text-brand-700 tabular-nums">
              {completedCount} / {tasks.length} tasks ({pct}%)
            </span>
          </div>
          <Progress value={pct} size="sm" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {DAYS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDayFilter(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap ${
                dayFilter === d
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white text-ink-secondary border-surface-border hover:border-brand-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          {visibleTasks.length === 0 ? (
            <EmptyState
              icon={CalendarClock}
              title={`No sessions planned for ${dayFilter}`}
              description="Add a focused study block for reading, flashcards, or a practice quiz."
              action={
                <Button onClick={() => setModalOpen(true)}>
                  <Plus className="h-4 w-4" />
                  Schedule Task
                </Button>
              }
            />
          ) : (
            visibleTasks.map((task) => (
              <Card
                key={task.id}
                className={`p-4 flex items-center justify-between gap-4 transition-all ${
                  task.completed ? 'bg-surface-canvas/70 opacity-80' : 'hover:border-brand-200'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    className="mt-0.5 text-brand-600 hover:scale-110 transition-transform shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-brand-400" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold ${
                        task.completed ? 'line-through text-ink-muted' : 'text-ink-primary'
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-ink-muted">
                      <span className="font-medium text-brand-700">{task.subject}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {task.day} at {task.time} ({task.duration})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant={
                      task.priority === 'high'
                        ? 'danger'
                        : task.priority === 'medium'
                          ? 'warning'
                          : 'soft'
                    }
                    className="hidden sm:inline-flex capitalize"
                  >
                    {task.priority}
                  </Badge>
                  {task.docId && (
                    <Link to={`/reader/${task.docId}`}>
                      <Button variant="secondary" size="xs">
                        Open PDF
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => {
                      deleteTask(task.id);
                      toast({ title: 'Task removed' });
                    }}
                    aria-label="Delete task"
                    className="text-ink-muted hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Summary side column */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Study Rhythm</CardTitle>
              <CardDescription>Snapshot of your planned workload</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => {
              const count = tasks.filter((t) => t.day === d).length;
              const done = tasks.filter((t) => t.day === d && t.completed).length;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDayFilter(d)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-surface-canvas border border-surface-border hover:border-brand-200 transition-colors text-left"
                >
                  <span className="text-sm font-semibold text-ink-primary">{d}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-ink-muted tabular-nums">
                      {done}/{count} done
                    </span>
                    <Badge variant={count > 0 && done === count ? 'success' : 'soft'}>
                      {count} {count === 1 ? 'task' : 'tasks'}
                    </Badge>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Add Task Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Schedule Study Task"
        description="Block out time for reading, quizzes, or flashcard review."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <Input
            label="Task title"
            placeholder="e.g., Practice Chapter 4 backpropagation problems"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
            <Select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Select label="Day" value={day} onChange={(e) => setDay(e.target.value)}>
              {DAYS.filter((d) => d !== 'All').map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </Select>
            <Input label="Time" value={time} onChange={(e) => setTime(e.target.value)} />
            <Input label="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
          <Select label="Linked PDF (optional)" value={docId} onChange={(e) => setDocId(e.target.value)}>
            <option value="">None</option>
            {documents.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.title}
              </option>
            ))}
          </Select>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save to Planner</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
