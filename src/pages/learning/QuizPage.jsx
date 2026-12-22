import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  Plus,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Input';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { generateCustomQuiz } from '../../utils/aiSimulator';
import { formatRelativeDate } from '../../utils/cn';

export function QuizPage() {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { documents, quizzes, addQuiz, recordQuizAttempt } = useAppState();

  const [activeQuizId, setActiveQuizId] = useState(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const [genOpen, setGenOpen] = useState(false);
  const [genDocId, setGenDocId] = useState(documents[0]?.id || '');
  const [genDifficulty, setGenDifficulty] = useState('Medium');
  const [genCount, setGenCount] = useState('3');

  useEffect(() => {
    const preselect = searchParams.get('quiz');
    if (preselect && quizzes.some((q) => q.id === preselect)) {
      startQuiz(preselect);
    }
  }, [searchParams]);

  const activeQuiz = quizzes.find((q) => q.id === activeQuizId);

  const startQuiz = (id) => {
    setActiveQuizId(id);
    setQuestionIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const currentQ = activeQuiz.questions[questionIdx];
    const isCorrect = idx === currentQ.correctIndex;
    setAnswers((prev) => [...prev, { questionId: currentQ.id, chosen: idx, isCorrect }]);
  };

  const handleNext = () => {
    if (questionIdx + 1 >= activeQuiz.questions.length) {
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const pct = Math.round((correctCount / activeQuiz.questions.length) * 100);
      recordQuizAttempt(activeQuiz.id, pct);
      setFinished(true);
      toast({
        title: `Quiz finished: ${pct}%`,
        description: `You answered ${correctCount} of ${activeQuiz.questions.length} correctly.`,
        variant: pct >= 70 ? 'success' : 'info',
      });
    } else {
      setQuestionIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    const doc = documents.find((d) => d.id === genDocId) || documents[0];
    const newQuiz = generateCustomQuiz(doc, genDifficulty, Number(genCount));
    addQuiz(newQuiz);
    setGenOpen(false);
    toast({
      title: 'Quiz generated!',
      description: `Created "${newQuiz.title}" with ${newQuiz.questions.length} questions.`,
      variant: 'success',
    });
    startQuiz(newQuiz.id);
  };

  if (activeQuiz) {
    const total = activeQuiz.questions.length;
    const currentQ = activeQuiz.questions[questionIdx];
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const scorePct = Math.round((correctCount / total) * 100);

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Badge variant="soft" className="mb-1.5">
              {activeQuiz.subject} · {activeQuiz.difficulty}
            </Badge>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-ink-primary">
              {activeQuiz.title}
            </h1>
          </div>
          <Button variant="outline" size="sm" onClick={() => setActiveQuizId(null)}>
            Exit Quiz
          </Button>
        </div>

        {finished ? (
          <Card className="p-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
              <Award className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-extrabold font-display text-ink-primary">
              You scored {scorePct}%
            </h2>
            <p className="text-sm text-ink-muted mt-1.5">
              {correctCount} out of {total} answers correct · Saved to your progress analytics.
            </p>

            <div className="mt-6 max-w-sm mx-auto">
              <Progress value={scorePct} size="md" />
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={() => startQuiz(activeQuiz.id)}>
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </Button>
              <Button onClick={() => setActiveQuizId(null)}>
                Back to Quiz Library
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="px-6 pt-5 pb-4 border-b border-surface-border bg-surface-canvas/60">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-muted mb-2">
                <span>
                  Question {questionIdx + 1} of {total}
                </span>
                <span className="text-brand-700 tabular-nums">
                  Score: {correctCount}/{answers.length}
                </span>
              </div>
              <Progress value={((questionIdx + (selectedOption !== null ? 1 : 0)) / total) * 100} size="xs" />
            </div>

            <CardContent className="p-6 space-y-5">
              <h2 className="text-lg font-semibold font-display text-ink-primary leading-snug">
                {currentQ.prompt}
              </h2>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  let styles =
                    'border-surface-border bg-white hover:border-brand-300 hover:bg-brand-50/40 text-ink-primary';

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      styles = 'border-emerald-400 bg-emerald-50 text-emerald-900';
                    } else if (isChosen && !isCorrect) {
                      styles = 'border-rose-400 bg-rose-50 text-rose-900';
                    } else {
                      styles = 'border-surface-border bg-surface-canvas/60 text-ink-muted opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full flex items-center justify-between gap-3 text-left p-4 rounded-xl border text-sm font-medium transition-all ${styles}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="h-6 w-6 rounded-lg bg-surface-muted text-ink-secondary text-xs font-bold flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {selectedOption !== null && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      )}
                      {selectedOption !== null && isChosen && !isCorrect && (
                        <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 text-sm text-ink-secondary leading-relaxed">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-1">
                    Explanation
                  </p>
                  {currentQ.explanation}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <Button disabled={selectedOption === null} onClick={handleNext}>
                  {questionIdx + 1 >= total ? 'Finish & View Score' : 'Next Question'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quiz Generator"
        description="Generate practice quizzes straight from your PDFs and get instant conceptual feedback."
        badge={
          <Badge variant="brand">
            <HelpCircle className="h-3 w-3" />
            Active Recall
          </Badge>
        }
        actions={
          <Button onClick={() => setGenOpen(true)}>
            <Plus className="h-4 w-4" />
            Generate AI Quiz
          </Button>
        }
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {quizzes.map((quiz) => (
          <Card key={quiz.id} hover className="flex flex-col">
            <CardHeader>
              <div>
                <Badge
                  variant={
                    quiz.difficulty === 'Easy'
                      ? 'success'
                      : quiz.difficulty === 'Hard'
                        ? 'danger'
                        : 'brand'
                  }
                  className="mb-2"
                >
                  {quiz.difficulty}
                </Badge>
                <CardTitle>{quiz.title}</CardTitle>
                <CardDescription>
                  {quiz.subject} · {quiz.questions.length} questions
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between gap-4">
              <div className="rounded-xl bg-surface-canvas border border-surface-border p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium text-ink-muted">Best score</p>
                  <p className="text-lg font-extrabold font-display text-ink-primary tabular-nums">
                    {quiz.bestScore != null ? `${quiz.bestScore}%` : '—'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-ink-muted">Last attempt</p>
                  <p className="text-xs font-medium text-ink-secondary">
                    {quiz.lastAttempted ? formatRelativeDate(quiz.lastAttempted) : 'Not started'}
                  </p>
                </div>
              </div>

              <Button onClick={() => startQuiz(quiz.id)} className="w-full">
                {quiz.bestScore != null ? 'Retake Quiz' : 'Start Quiz'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Generate Quiz Modal */}
      <Modal
        open={genOpen}
        onClose={() => setGenOpen(false)}
        title="Generate Custom AI Quiz"
        description="Choose a source PDF, difficulty level, and question count."
      >
        <form onSubmit={handleGenerate} className="space-y-4">
          <Select
            label="Source document"
            value={genDocId}
            onChange={(e) => setGenDocId(e.target.value)}
          >
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </Select>
          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="Difficulty"
              value={genDifficulty}
              onChange={(e) => setGenDifficulty(e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </Select>
            <Select
              label="Number of questions"
              value={genCount}
              onChange={(e) => setGenCount(e.target.value)}
            >
              <option value="3">3 questions</option>
              <option value="5">5 questions</option>
            </Select>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setGenOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Sparkles className="h-4 w-4" />
              Generate & Start
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
