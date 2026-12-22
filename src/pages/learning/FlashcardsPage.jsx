import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Plus,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { Modal } from '../../components/ui/Modal';
import { Select, Textarea } from '../../components/ui/Input';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { generateFlashcardFromDoc } from '../../utils/aiSimulator';

export function FlashcardsPage() {
  const { toast } = useToast();
  const { documents, flashcards, addFlashcard, updateFlashcardMastery, deleteFlashcard } =
    useAppState();

  const [deckFilter, setDeckFilter] = useState('All Decks');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [newDocId, setNewDocId] = useState(documents[0]?.id || '');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  const decks = useMemo(() => {
    const unique = new Set(flashcards.map((c) => c.deck));
    return ['All Decks', ...Array.from(unique)];
  }, [flashcards]);

  const filtered = useMemo(
    () =>
      deckFilter === 'All Decks'
        ? flashcards
        : flashcards.filter((c) => c.deck === deckFilter),
    [flashcards, deckFilter]
  );

  const safeIdx = filtered.length ? Math.min(index, filtered.length - 1) : 0;
  const activeCard = filtered[safeIdx];
  const masteredCount = filtered.filter((c) => c.mastery === 'mastered').length;
  const masteryPct = filtered.length ? Math.round((masteredCount / filtered.length) * 100) : 0;

  const move = (dir) => {
    if (!filtered.length) return;
    setFlipped(false);
    setIndex((prev) => (prev + dir + filtered.length) % filtered.length);
  };

  const rateCard = (rating) => {
    if (!activeCard) return;
    updateFlashcardMastery(activeCard.id, rating);
    toast({
      title:
        rating === 'mastered'
          ? 'Marked as mastered!'
          : rating === 'learning'
            ? 'Scheduled for tomorrow'
            : 'Added back to review queue',
      variant: rating === 'mastered' ? 'success' : 'info',
    });
    if (filtered.length > 1) move(1);
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const doc = documents.find((d) => d.id === newDocId);
    const created = generateFlashcardFromDoc(doc, newFront, newBack);
    addFlashcard(created);
    setNewFront('');
    setNewBack('');
    setCreateOpen(false);
    setDeckFilter('All Decks');
    setIndex(0);
    setFlipped(false);
    toast({ title: 'Flashcard created', description: 'Added to your active recall deck.', variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Flashcards"
        description="Use 3D flip cards and spaced confidence ratings to lock key facts into long-term memory."
        badge={
          <Badge variant="brand">
            <Layers className="h-3 w-3" />
            Spaced Repetition
          </Badge>
        }
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New Flashcard
          </Button>
        }
      />

      {/* Deck filter & progress */}
      <div className="grid lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {decks.map((deck) => (
            <button
              key={deck}
              type="button"
              onClick={() => {
                setDeckFilter(deck);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                deckFilter === deck
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white text-ink-secondary border-surface-border hover:border-brand-200'
              }`}
            >
              {deck}
            </button>
          ))}
        </div>

        <Card className="lg:col-span-4 px-4 py-3 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs font-medium mb-1">
              <span className="text-ink-muted">Deck mastery</span>
              <span className="text-brand-700 font-semibold tabular-nums">
                {masteredCount}/{filtered.length} ({masteryPct}%)
              </span>
            </div>
            <Progress value={masteryPct} size="xs" />
          </div>
        </Card>
      </div>

      {/* Interactive 3D Flashcard */}
      {activeCard ? (
        <div className="max-w-2xl mx-auto space-y-5">
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1200 cursor-pointer h-[310px] sm:h-[330px] select-none"
          >
            <div
              className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-out ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-white border border-brand-200 rounded-3xl shadow-elevated p-7 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <Badge variant="soft">{activeCard.deck}</Badge>
                  <Badge
                    variant={
                      activeCard.mastery === 'mastered'
                        ? 'success'
                        : activeCard.mastery === 'review'
                          ? 'warning'
                          : 'brand'
                    }
                    dot
                  >
                    {activeCard.mastery}
                  </Badge>
                </div>

                <div className="text-center px-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-500 mb-3">
                    Question · Card {safeIdx + 1} of {filtered.length}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold font-display text-ink-primary leading-snug">
                    {activeCard.front}
                  </h2>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted">
                  <RotateCw className="h-3.5 w-3.5" />
                  Click card or press Space to reveal answer
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] text-white rounded-3xl shadow-elevated p-7 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20">
                    Answer
                  </span>
                  <span className="text-xs text-brand-100">Next review: {activeCard.nextReview}</span>
                </div>

                <p className="text-base sm:text-lg font-medium leading-relaxed text-center px-2">
                  {activeCard.back}
                </p>

                <div className="text-center text-xs text-brand-100">
                  Rate your confidence below to schedule the next review
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous card">
                <ChevronLeft className="h-4.5 w-4.5" />
              </Button>
              <span className="text-xs font-semibold text-ink-muted px-2 tabular-nums">
                {safeIdx + 1} / {filtered.length}
              </span>
              <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next card">
                <ChevronRight className="h-4.5 w-4.5" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => rateCard('review')}>
                Review Again
              </Button>
              <Button variant="secondary" size="sm" onClick={() => rateCard('learning')}>
                Learning
              </Button>
              <Button size="sm" onClick={() => rateCard('mastered')}>
                <CheckCircle2 className="h-4 w-4" />
                Mastered
              </Button>
            </div>
          </div>

          {/* Deck List Preview */}
          <div className="pt-4 space-y-2.5">
            <h3 className="text-sm font-semibold font-display text-ink-primary">
              All Cards in {deckFilter}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {filtered.map((card, i) => (
                <div
                  key={card.id}
                  onClick={() => {
                    setIndex(i);
                    setFlipped(false);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIndex(i);
                      setFlipped(false);
                    }
                  }}
                  className={`cursor-pointer p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                    i === safeIdx
                      ? 'bg-brand-50/70 border-brand-300'
                      : 'bg-white border-surface-border hover:border-brand-200'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink-primary line-clamp-2">{card.front}</p>
                    <p className="text-[11px] text-ink-muted mt-1">{card.deck} · {card.nextReview}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteFlashcard(card.id);
                      toast({ title: 'Card deleted' });
                    }}
                    aria-label="Delete flashcard"
                    className="p-1 rounded-lg text-ink-muted hover:text-rose-600 hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="font-semibold text-ink-primary">No flashcards in this deck yet.</p>
          <Button className="mt-4" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Add First Flashcard
          </Button>
        </Card>
      )}

      {/* Create Flashcard Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create new flashcard"
        description="Write a prompt and concise answer for spaced repetition."
      >
        <form onSubmit={handleAddCard} className="space-y-4">
          <Select label="Source deck" value={newDocId} onChange={(e) => setNewDocId(e.target.value)}>
            {documents.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.subject} ({doc.title})
              </option>
            ))}
          </Select>
          <Textarea
            label="Front (Question)"
            rows={2}
            placeholder="e.g., What is the vanishing gradient problem?"
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            required
          />
          <Textarea
            label="Back (Answer)"
            rows={3}
            placeholder="Write a clear, memorable answer..."
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to Deck</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
