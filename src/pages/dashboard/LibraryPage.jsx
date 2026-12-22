import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  Filter,
  FolderOpen,
  Search,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input, Select } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Progress } from '../../components/ui/Progress';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { formatRelativeDate } from '../../utils/cn';

export function LibraryPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { toast } = useToast();
  const {
    documents,
    addDocument,
    deleteDocument,
    setActiveDocId,
    globalSearch,
    setGlobalSearch,
  } = useAppState();

  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Computer Science');
  const [newFileSize, setNewFileSize] = useState('3.1 MB');
  const [newPages, setNewPages] = useState(24);
  const [dragging, setDragging] = useState(false);

  const subjects = useMemo(() => {
    const unique = new Set(documents.map((d) => d.subject));
    return ['All', ...Array.from(unique)];
  }, [documents]);

  const filteredDocs = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesSubject = subjectFilter === 'All' || doc.subject === subjectFilter;
      const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
      const matchesQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.subject.toLowerCase().includes(q) ||
        doc.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesSubject && matchesStatus && matchesQuery;
    });
  }, [documents, subjectFilter, statusFilter, globalSearch]);

  const handleFileChosen = (file) => {
    if (!file) return;
    setNewTitle(file.name.replace(/\.pdf$/i, ''));
    setNewFileSize(`${Math.max(0.2, file.size / (1024 * 1024)).toFixed(1)} MB`);
    setNewPages(Math.max(8, Math.round(file.size / 140000)));
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const created = addDocument({
      title,
      subject: newSubject,
      size: newFileSize,
      pages: Number(newPages) || 18,
    });
    setUploadOpen(false);
    setNewTitle('');
    toast({
      title: 'PDF uploaded & processing',
      description: `${created.title} is being indexed by AI. It will be ready in a moment.`,
      variant: 'info',
    });
  };

  const handleOpenReader = (docId) => {
    setActiveDocId(docId);
    navigate(`/reader/${docId}`);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteDocument(deleteTarget.id);
    toast({
      title: 'Document removed',
      description: `${deleteTarget.title} was deleted from your library.`,
    });
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="PDF Library"
        description="Organize uploaded lecture slides, textbooks, and papers. Open any PDF in the AI Reader."
        badge={<Badge variant="soft">{documents.length} total documents</Badge>}
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <UploadCloud className="h-4 w-4" />
            Upload PDF
          </Button>
        }
      />

      {/* Search & Filters Bar */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search title, subject, or tag..."
                className="w-full h-10 pl-10 pr-4 bg-surface-canvas border border-surface-border rounded-xl text-sm focus:outline-none focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-ink-muted hidden sm:block" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="h-10 px-3 bg-surface-canvas border border-surface-border rounded-xl text-sm text-ink-primary focus:outline-none focus:border-brand-500"
              >
                <option value="all">All statuses</option>
                <option value="ready">AI Ready</option>
                <option value="processing">Processing</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {subjects.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubjectFilter(sub)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                  subjectFilter === sub
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : 'bg-white text-ink-secondary border-surface-border hover:border-brand-200 hover:text-brand-700'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Documents Grid or Empty State */}
      {filteredDocs.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title={documents.length === 0 ? 'Your library is empty' : 'No matching PDFs found'}
          description={
            documents.length === 0
              ? 'Upload your first lecture PDF or textbook chapter to unlock AI chat, summaries, quizzes, and flashcards.'
              : 'Try clearing your search query or switching to a different subject filter.'
          }
          action={
            <div className="flex flex-wrap gap-2.5 justify-center">
              {(globalSearch || subjectFilter !== 'All' || statusFilter !== 'all') && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setGlobalSearch('');
                    setSubjectFilter('All');
                    setStatusFilter('all');
                  }}
                >
                  Clear Filters
                </Button>
              )}
              <Button onClick={() => setUploadOpen(true)}>
                <UploadCloud className="h-4 w-4" />
                Upload PDF
              </Button>
            </div>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredDocs.map((doc) => (
            <Card key={doc.id} hover className="p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${doc.accent} text-white flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold font-display text-ink-primary line-clamp-1">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {doc.subject} · {doc.size} · {doc.totalOriginalPages || doc.pages} pages
                    </p>
                  </div>
                </div>
                <Badge variant={doc.status === 'ready' ? 'success' : 'warning'} dot>
                  {doc.status === 'ready' ? 'Ready' : 'Processing'}
                </Badge>
              </div>

              <p className="text-xs text-ink-secondary mt-3.5 line-clamp-2 leading-relaxed">
                {doc.summary?.overview}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {doc.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-surface-muted text-ink-muted text-[11px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-surface-border/70">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-ink-muted">Updated {formatRelativeDate(doc.lastOpenedAt)}</span>
                  <span className="font-semibold text-brand-700 tabular-nums">{doc.progress}% read</span>
                </div>
                <Progress value={doc.progress} size="xs" />

                <div className="flex items-center gap-2 mt-4">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleOpenReader(doc.id)}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read with AI
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setActiveDocId(doc.id);
                      navigate('/summaries');
                    }}
                    title="View AI Summary"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Summary
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => setDeleteTarget(doc)}
                    aria-label={`Delete ${doc.title}`}
                    className="text-ink-muted hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload study PDF"
        description="Add a document to simulate AI ingestion and open it inside Learn Easy."
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFileChosen(file);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer rounded-2xl border-2 border-dashed p-7 text-center transition-all ${
              dragging
                ? 'border-brand-600 bg-brand-50'
                : 'border-brand-200 bg-surface-canvas hover:border-brand-400 hover:bg-brand-50/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => handleFileChosen(e.target.files?.[0])}
            />
            <div className="mx-auto h-12 w-12 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center mb-3">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-ink-primary">
              Drop a PDF here or <span className="text-brand-600">browse files</span>
            </p>
            <p className="text-xs text-ink-muted mt-1">
              Supports PDF files locally (demo mode — metadata is indexed in browser memory).
            </p>
          </div>

          <Input
            label="Document title"
            placeholder="e.g., Operating Systems — Virtual Memory"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="Subject"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            >
              <option>Computer Science</option>
              <option>Machine Learning</option>
              <option>Psychology</option>
              <option>Economics</option>
              <option>Chemistry</option>
              <option>Mathematics</option>
              <option>Biology</option>
            </Select>
            <Input
              label="Estimated pages"
              type="number"
              min={1}
              max={500}
              value={newPages}
              onChange={(e) => setNewPages(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setUploadOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Sparkles className="h-4 w-4" />
              Upload & Index
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete document?"
        description="This removes the document from your local library workspace."
        size="sm"
      >
        <p className="text-sm text-ink-secondary">
          Are you sure you want to delete{' '}
          <strong className="text-ink-primary">{deleteTarget?.title}</strong>?
        </p>
        <div className="flex justify-end gap-2.5 mt-6">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete PDF
          </Button>
        </div>
      </Modal>
    </div>
  );
}
