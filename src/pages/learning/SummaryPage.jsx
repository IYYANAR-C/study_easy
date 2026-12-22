import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  HelpCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { generateSummaryByStyle } from '../../utils/aiSimulator';

const STYLES = [
  { id: 'concise', label: 'Concise' },
  { id: 'detailed', label: 'Detailed' },
  { id: 'bullets', label: 'Bullet Sheet' },
  { id: 'eli5', label: 'Simple (ELI5)' },
];

export function SummaryPage() {
  const { documents, activeDocId, setActiveDocId } = useAppState();
  const { toast } = useToast();

  const [style, setStyle] = useState('concise');
  const [regenerating, setRegenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentDoc = useMemo(
    () => documents.find((d) => d.id === activeDocId) || documents[0],
    [documents, activeDocId]
  );

  const generated = useMemo(
    () => (currentDoc ? generateSummaryByStyle(currentDoc, style) : null),
    [currentDoc, style]
  );

  const handleRegenerate = () => {
    setRegenerating(true);
    setTimeout(() => {
      setRegenerating(false);
      toast({
        title: 'Summary refreshed',
        description: `Generated a fresh ${style} summary for ${currentDoc?.title}.`,
        variant: 'success',
      });
    }, 550);
  };

  const handleCopy = async () => {
    if (!generated) return;
    const text = `${generated.headline}\n\n${generated.body}\n\nKey Takeaways:\n${generated.points
      .map((p) => `- ${p}`)
      .join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // clipboard fallback ignored in restricted contexts
    }
    setCopied(true);
    toast({ title: 'Copied to clipboard', description: 'Summary notes ready to paste.' });
    setTimeout(() => setCopied(false), 1800);
  };

  if (!currentDoc) {
    return (
      <Card className="p-10 text-center">
        <p className="font-semibold text-ink-primary">No documents yet</p>
        <Link to="/library" className="inline-block mt-4">
          <Button>Upload a PDF</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Summary Studio"
        description="Turn lengthy PDFs into concise briefs, detailed guides, or plain-English cheat sheets."
        badge={
          <Badge variant="brand">
            <Sparkles className="h-3 w-3" />
            AI Synthesis
          </Badge>
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy Notes'}
            </Button>
            <Button size="sm" loading={regenerating} onClick={handleRegenerate}>
              {!regenerating && <RefreshCw className="h-4 w-4" />}
              Regenerate
            </Button>
          </>
        }
      />

      {/* Controls Bar */}
      <Card className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center shrink-0">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <select
            value={currentDoc.id}
            onChange={(e) => setActiveDocId(e.target.value)}
            aria-label="Choose document to summarize"
            className="h-10 max-w-sm flex-1 bg-surface-canvas border border-surface-border rounded-xl px-3 text-sm font-medium text-ink-primary focus:outline-none focus:border-brand-500"
          >
            {documents.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-surface-canvas p-1 rounded-xl border border-surface-border">
          {STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStyle(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                style === item.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-ink-muted hover:text-ink-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Main Summary Document */}
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <div>
                <Badge variant="soft" className="mb-2">
                  {currentDoc.subject} · {currentDoc.totalOriginalPages || currentDoc.pages} pages → ~3 min read
                </Badge>
                <CardTitle className="text-xl">{generated?.headline}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.8] whitespace-pre-line">
                {generated?.body}
              </p>

              <div className="rounded-2xl bg-brand-50/70 border border-brand-100 p-5">
                <h4 className="text-sm font-semibold font-display text-brand-900 mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brand-600" />
                  High-Yield Takeaways
                </h4>
                <ul className="space-y-2.5">
                  {generated?.points?.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-brand-600 mt-1 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {currentDoc.summary?.sections?.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold font-display text-ink-primary">
                    Section-by-Section Breakdown
                  </h4>
                  <div className="grid gap-3">
                    {currentDoc.summary.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="rounded-xl border border-surface-border bg-surface-canvas/70 p-4"
                      >
                        <h5 className="text-sm font-semibold text-ink-primary">{sec.heading}</h5>
                        <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
                          {sec.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Glossary + Quick Links */}
        <div className="lg:col-span-4 space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Key Glossary</CardTitle>
                <CardDescription>Terms extracted from this document</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentDoc.summary?.glossary?.map((item) => (
                <div
                  key={item.term}
                  className="p-3.5 rounded-xl bg-surface-canvas border border-surface-border"
                >
                  <p className="text-sm font-semibold text-brand-700">{item.term}</p>
                  <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                    {item.definition}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-brand-50 to-white border-brand-200/80">
            <h3 className="text-sm font-semibold font-display text-ink-primary">
              Reinforce what you just read
            </h3>
            <p className="text-xs text-ink-muted mt-1 leading-relaxed">
              Move straight from summary notes into active recall with the original PDF or a practice quiz.
            </p>
            <div className="flex flex-col gap-2 mt-4">
              <Link to={`/reader/${currentDoc.id}`}>
                <Button variant="secondary" size="sm" className="w-full justify-center">
                  <BookOpen className="h-4 w-4" />
                  Open Full PDF Reader
                </Button>
              </Link>
              <Link to="/quizzes">
                <Button size="sm" className="w-full justify-center">
                  <HelpCircle className="h-4 w-4" />
                  Test Yourself with a Quiz
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
