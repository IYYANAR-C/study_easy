import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Highlighter,
  Layers,
  MessageSquare,
  Send,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
  FileText,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { explainSelectedText, generateAiChatReply } from '../../utils/aiSimulator';

const SUGGESTED_PROMPTS = [
  'Summarize this page simply',
  'Give me a real-world analogy',
  'Explain the key formula',
  'Quiz me on this page',
];

export function PdfReaderPage() {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { documents, activeDocId, setActiveDocId, updateDocumentProgress } = useAppState();

  const currentDoc = useMemo(() => {
    return (
      documents.find((d) => d.id === docId) ||
      documents.find((d) => d.id === activeDocId) ||
      documents[0]
    );
  }, [documents, docId, activeDocId]);

  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [selectedSnippet, setSelectedSnippet] = useState('');
  const [explainMode, setExplainMode] = useState('simple');
  const [explanation, setExplanation] = useState('');
  const [chatOpen, setChatOpen] = useState(true);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!currentDoc) return;
    setActiveDocId(currentDoc.id);
    setPageIndex(0);
    setSelectedSnippet('');
    setExplanation('');
    setMessages([
      {
        id: `welcome-${currentDoc.id}`,
        role: 'assistant',
        text: `Hi! I have indexed **${currentDoc.title}**. Ask me anything about this document, or click any paragraph inside the viewer to get an instant explanation.`,
      },
    ]);
  }, [currentDoc?.id, setActiveDocId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!currentDoc) {
    return (
      <div className="bg-white rounded-2xl border border-surface-border p-12 text-center">
        <p className="text-base font-semibold text-ink-primary">No PDF available</p>
        <p className="text-sm text-ink-muted mt-1">Upload a PDF in the library to start reading.</p>
        <Link to="/library" className="inline-block mt-4">
          <Button>Go to Library</Button>
        </Link>
      </div>
    );
  }

  const pages = currentDoc.contentPages || [];
  const totalPages = pages.length || 1;
  const activePage = pages[pageIndex] || pages[0];

  const changePage = (nextIdx) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextIdx));
    setPageIndex(clamped);
    setSelectedSnippet('');
    setExplanation('');
    const pct = Math.round(((clamped + 1) / totalPages) * 100);
    updateDocumentProgress(currentDoc.id, pct);
  };

  const handleParagraphExplain = (text) => {
    setSelectedSnippet(text);
    setExplainMode('simple');
    setExplanation(explainSelectedText(text, currentDoc, 'simple'));
  };

  const handleTextMouseUp = () => {
    const sel = window.getSelection()?.toString()?.trim();
    if (sel && sel.length > 18) {
      setSelectedSnippet(sel);
      setExplainMode('simple');
      setExplanation(explainSelectedText(sel, currentDoc, 'simple'));
    }
  };

  const switchExplainMode = (mode) => {
    setExplainMode(mode);
    setExplanation(explainSelectedText(selectedSnippet, currentDoc, mode));
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);
    setChatOpen(true);

    setTimeout(() => {
      const reply = generateAiChatReply(trimmed, currentDoc, pageIndex + 1);
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
      setIsTyping(false);
    }, 520);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white border border-surface-border rounded-2xl shadow-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center shrink-0">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <select
            value={currentDoc.id}
            onChange={(e) => navigate(`/reader/${e.target.value}`)}
            aria-label="Select document"
            className="h-9 max-w-[260px] bg-surface-canvas border border-surface-border rounded-xl px-3 text-sm font-semibold text-ink-primary focus:outline-none focus:border-brand-500 truncate"
          >
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
          <Badge variant={currentDoc.status === 'ready' ? 'success' : 'warning'} dot className="hidden sm:inline-flex">
            {currentDoc.status === 'ready' ? 'AI Ready' : 'Indexing'}
          </Badge>
        </div>

        {/* Page navigation + Zoom controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-surface-canvas border border-surface-border rounded-xl p-0.5">
            <Button
              size="icon-sm"
              variant="ghost"
              disabled={pageIndex === 0}
              onClick={() => changePage(pageIndex - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="px-2.5 text-xs font-semibold text-ink-primary tabular-nums">
              Page {pageIndex + 1} / {totalPages}
            </span>
            <Button
              size="icon-sm"
              variant="ghost"
              disabled={pageIndex >= totalPages - 1}
              onClick={() => changePage(pageIndex + 1)}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="inline-flex items-center bg-surface-canvas border border-surface-border rounded-xl p-0.5">
            <Button
              size="icon-sm"
              variant="ghost"
              disabled={zoom <= 75}
              onClick={() => setZoom((z) => Math.max(75, z - 10))}
              aria-label="Zoom out"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="px-2 text-xs font-semibold text-ink-primary tabular-nums w-11 text-center">
              {zoom}%
            </span>
            <Button
              size="icon-sm"
              variant="ghost"
              disabled={zoom >= 145}
              onClick={() => setZoom((z) => Math.min(145, z + 10))}
              aria-label="Zoom in"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setZoom(100)}
              aria-label="Reset zoom"
              title="Reset zoom"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>

          <Button
            size="sm"
            variant={chatOpen ? 'secondary' : 'outline'}
            onClick={() => setChatOpen((prev) => !prev)}
          >
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">{chatOpen ? 'Hide AI Tutor' : 'AI Tutor'}</span>
          </Button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* PDF Canvas Area */}
        <div className={`${chatOpen ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-12'} space-y-4`}>
          <div className="rounded-2xl bg-[#EFEBF9] border border-surface-border p-4 sm:p-7 overflow-auto min-h-[580px]">
            <motion.article
              key={`${currentDoc.id}-${pageIndex}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              onMouseUp={handleTextMouseUp}
              style={{ fontSize: `${zoom}%` }}
              className="mx-auto max-w-3xl bg-white rounded-2xl shadow-elevated border border-surface-border p-7 sm:p-11 transition-all duration-150"
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-surface-border text-xs text-ink-muted">
                <span className="font-semibold text-brand-700">{activePage?.chapter}</span>
                <span>
                  {currentDoc.author} · p. {pageIndex + 1}
                </span>
              </div>

              <h2 className="text-[1.65em] font-bold font-display text-ink-primary leading-tight mb-5">
                {activePage?.title}
              </h2>

              <div className="space-y-4 text-[0.95em] leading-[1.8] text-ink-secondary">
                {activePage?.paragraphs?.map((para, idx) => {
                  const isSelected = selectedSnippet === para;
                  return (
                    <div
                      key={idx}
                      onClick={() => handleParagraphExplain(para)}
                      className={`group relative rounded-xl p-3 -mx-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-brand-100/80 ring-1 ring-brand-300 text-ink-primary'
                          : 'hover:bg-brand-50/70'
                      }`}
                    >
                      <p>{para}</p>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2.5 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-600 text-white text-[10px] font-semibold shadow-sm">
                        <Highlighter className="h-2.5 w-2.5" />
                        Explain with AI
                      </span>
                    </div>
                  );
                })}
              </div>

              {activePage?.highlightNote && (
                <div className="mt-7 rounded-xl bg-brand-50 border-l-4 border-brand-600 px-4 py-3.5 text-[0.88em] text-brand-900">
                  <p className="text-[0.78em] font-bold uppercase tracking-wider text-brand-600 mb-1">
                    Highlighted Key Point
                  </p>
                  <p className="font-medium">{activePage.highlightNote}</p>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-surface-border flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Tip: Select any text or click a paragraph to explain it instantly.</span>
                <div className="flex items-center gap-2">
                  <Link to="/quizzes" className="text-brand-600 font-semibold hover:underline inline-flex items-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Practice quiz
                  </Link>
                  <span>·</span>
                  <Link to="/flashcards" className="text-brand-600 font-semibold hover:underline inline-flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" />
                    Flashcards
                  </Link>
                </div>
              </div>
            </motion.article>
          </div>

          {/* Selected-text explanation panel */}
          <AnimatePresence>
            {selectedSnippet && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="bg-white border border-brand-200 rounded-2xl shadow-elevated p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-ink-primary font-display">
                        Selected-Text Explanation
                      </h3>
                      <p className="text-xs text-ink-muted">Switch explanation style below</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: 'simple', label: 'Simple' },
                      { id: 'bullet', label: 'Bullets' },
                      { id: 'exam', label: 'Exam Tip' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => switchExplainMode(m.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                          explainMode === m.id
                            ? 'bg-brand-600 text-white'
                            : 'bg-surface-muted text-ink-secondary hover:text-brand-700'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSelectedSnippet('')}
                      aria-label="Close explanation"
                      className="p-1.5 rounded-lg text-ink-muted hover:bg-surface-muted"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <blockquote className="text-xs italic text-ink-muted border-l-2 border-brand-300 pl-3 mb-3 line-clamp-2">
                  “{selectedSnippet}”
                </blockquote>
                <p className="text-sm text-ink-secondary whitespace-pre-line leading-relaxed bg-brand-50/60 border border-brand-100 rounded-xl p-3.5">
                  {explanation}
                </p>
                <div className="mt-3 flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={() => {
                      sendMessage(`Give me a deeper example of: "${selectedSnippet.slice(0, 80)}..."`);
                      toast({ title: 'Sent to AI Tutor', description: 'Check the chat panel for an example.' });
                    }}
                  >
                    Ask follow-up in chat
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Chat Sidebar */}
        <AnimatePresence initial={false}>
          {chatOpen && (
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.18 }}
              className="lg:col-span-5 xl:col-span-4 bg-white border border-surface-border rounded-2xl shadow-card flex flex-col h-[640px] lg:sticky lg:top-20 overflow-hidden"
            >
              <div className="px-4 py-3.5 border-b border-surface-border flex items-center justify-between gap-2 bg-brand-50/40">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-brand-gradient text-white flex items-center justify-center shadow-sm">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold font-display text-ink-primary">
                      AI Study Tutor
                    </h3>
                    <p className="text-[11px] text-ink-muted">Grounded in p. {pageIndex + 1}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="p-1.5 rounded-lg text-ink-muted hover:bg-white hover:text-ink-primary"
                  aria-label="Close AI Tutor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-brand-600 text-white rounded-br-md shadow-sm'
                          : 'bg-surface-canvas border border-surface-border text-ink-secondary rounded-bl-md'
                      }`}
                    >
                      {msg.text.replace(/\*\*/g, '')}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-surface-canvas border border-surface-border rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:0.15s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-bounce [animation-delay:0.3s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-3.5 border-t border-surface-border bg-white space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-100 hover:bg-brand-100 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about this page..."
                    className="flex-1 h-10 px-3.5 bg-surface-canvas border border-surface-border rounded-xl text-sm focus:outline-none focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
                  />
                  <Button type="submit" size="icon" disabled={!input.trim() || isTyping} aria-label="Send message">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
