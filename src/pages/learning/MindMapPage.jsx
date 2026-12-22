import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Network,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAppState } from '../../context/AppStateContext';

function flattenMap(root) {
  const nodes = [];
  const edges = [];
  nodes.push({ ...root, level: 0 });
  root.children?.forEach((branch) => {
    nodes.push({ ...branch, level: 1 });
    edges.push({ from: root, to: branch, color: branch.color || '#7C3AED' });
    branch.children?.forEach((leaf) => {
      nodes.push({ ...leaf, level: 2, color: branch.color || '#A78BFA' });
      edges.push({ from: branch, to: leaf, color: branch.color || '#A78BFA' });
    });
  });
  return { nodes, edges };
}

export function MindMapPage() {
  const { documents, mindMaps } = useAppState();
  const availableDocs = useMemo(
    () => documents.filter((d) => mindMaps[d.id]),
    [documents, mindMaps]
  );

  const [selectedDocId, setSelectedDocId] = useState(
    availableDocs[0]?.id || Object.keys(mindMaps)[0]
  );
  const [zoom, setZoom] = useState(1);

  const mapData = mindMaps[selectedDocId] || Object.values(mindMaps)[0];
  const { nodes, edges } = useMemo(() => flattenMap(mapData.root), [mapData]);
  const [selectedNodeId, setSelectedNodeId] = useState(mapData.root.id);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || mapData.root;

  const handleDocChange = (docId) => {
    setSelectedDocId(docId);
    const nextMap = mindMaps[docId];
    if (nextMap) setSelectedNodeId(nextMap.root.id);
    setZoom(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mind Map Explorer"
        description="Visualize how chapters, definitions, and formulas connect across each study PDF."
        badge={
          <Badge variant="brand">
            <Network className="h-3 w-3" />
            Visual Graph
          </Badge>
        }
        actions={
          <div className="flex items-center gap-2">
            <select
              value={selectedDocId}
              onChange={(e) => handleDocChange(e.target.value)}
              aria-label="Choose mind map document"
              className="h-9 bg-white border border-surface-border rounded-xl px-3 text-sm font-medium text-ink-primary focus:outline-none focus:border-brand-500"
            >
              {availableDocs.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.title}
                </option>
              ))}
            </select>
            <div className="inline-flex items-center bg-white border border-surface-border rounded-xl p-0.5">
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
                aria-label="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(2)))}
                aria-label="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        }
      />

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Interactive Canvas */}
        <Card className="lg:col-span-8 overflow-hidden">
          <div
            className="relative h-[500px] sm:h-[540px] w-full overflow-auto bg-[#FAF9FF]"
            style={{
              backgroundImage: 'radial-gradient(#DDD6FE 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          >
            <div
              className="relative w-full h-full min-w-[640px] min-h-[480px] transition-transform duration-200 origin-center"
              style={{ transform: `scale(${zoom})` }}
            >
              {/* Curved connectors */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {edges.map((edge, idx) => {
                  const mx = (edge.from.x + edge.to.x) / 2;
                  return (
                    <path
                      key={idx}
                      d={`M ${edge.from.x} ${edge.from.y} C ${mx} ${edge.from.y}, ${mx} ${edge.to.y}, ${edge.to.x} ${edge.to.y}`}
                      fill="none"
                      stroke={edge.color}
                      strokeOpacity="0.45"
                      strokeWidth="0.45"
                    />
                  );
                })}
              </svg>

              {/* Clickable nodes */}
              {nodes.map((node) => {
                const isActive = node.id === selectedNode.id;
                const levelClass =
                  node.level === 0
                    ? 'bg-brand-gradient text-white px-5 py-3 text-sm sm:text-base font-bold shadow-elevated border-transparent'
                    : node.level === 1
                      ? 'bg-white text-ink-primary px-4 py-2 text-xs sm:text-sm font-semibold border-brand-200 shadow-card'
                      : 'bg-brand-50 text-brand-800 px-3 py-1.5 text-[11px] sm:text-xs font-medium border-brand-200/80 shadow-sm';

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border transition-all duration-150 whitespace-nowrap hover:scale-105 ${levelClass} ${
                      isActive ? 'ring-4 ring-brand-200 scale-105 z-10' : 'z-0'
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Inspector Sidebar */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <Badge variant="soft" className="mb-2">
                {selectedNode.level === 0
                  ? 'Core Topic'
                  : selectedNode.level === 1
                    ? 'Primary Branch'
                    : 'Concept Node'}
              </Badge>
              <CardTitle className="text-xl">{selectedNode.label}</CardTitle>
              <CardDescription>Click any node on the canvas to inspect</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-xl bg-brand-50/70 border border-brand-100 p-4 text-sm text-ink-secondary leading-relaxed">
              {selectedNode.summary}
            </div>

            {selectedNode.children?.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                  Connected Subtopics
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.children.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => setSelectedNodeId(child.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-surface-border hover:border-brand-300 hover:text-brand-700 transition-colors"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-surface-border/70 flex flex-col gap-2">
              <Link to={`/reader/${selectedDocId}`}>
                <Button variant="secondary" size="sm" className="w-full justify-center">
                  <BookOpen className="h-4 w-4" />
                  Jump to Source PDF
                </Button>
              </Link>
              <Link to="/flashcards">
                <Button size="sm" className="w-full justify-center">
                  <Sparkles className="h-4 w-4" />
                  Review Related Cards
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
