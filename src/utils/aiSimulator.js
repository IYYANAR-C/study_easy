/**
 * Deterministic client-side AI response simulator used until a backend / LLM API is connected.
 * Keeps business logic separate from UI components.
 */

export function generateAiChatReply(question, doc, pageNumber = 1) {
  const q = question.toLowerCase();
  const page = doc?.contentPages?.find((p) => p.page === pageNumber) || doc?.contentPages?.[0];
  const docTitle = doc?.title?.replace('.pdf', '') || 'this document';

  if (q.includes('summary') || q.includes('summarize') || q.includes('overview')) {
    const bullet = doc?.summary?.keyTakeaways?.slice(0, 3).map((t) => `• ${t}`).join('\n') || '';
    return `Here is a crisp summary of **${docTitle}** (focusing on p. ${pageNumber}):\n\n${doc?.summary?.overview || page?.paragraphs?.[0] || ''}\n\n**Key takeaways:**\n${bullet}`;
  }

  if (q.includes('example') || q.includes('analogy') || q.includes('eli5') || q.includes('simple')) {
    return `Think of **${page?.title || docTitle}** like tuning a sound mixing board:\n\nEach knob corresponds to a parameter you nudge slightly based on feedback. On page ${pageNumber}, the main idea is: *${page?.highlightNote || page?.paragraphs?.[0]?.slice(0, 140)}*\n\nWant me to generate a quick 2-question check on this?`;
  }

  if (q.includes('formula') || q.includes('equation') || q.includes('math')) {
    return `From **${page?.chapter || 'this section'}** (p. ${pageNumber}), the highlighted relationship is:\n\n> \`${page?.highlightNote || 'Key concept summarized in the margin'}\`\n\nIn plain language, each term connects the input signal directly to the updated output or policy outcome.`;
  }

  if (q.includes('quiz') || q.includes('test me') || q.includes('question')) {
    return `Sure! Quick check from **${page?.title || docTitle}** (p. ${pageNumber}):\n\n1. In your own words, why does ${page?.title?.toLowerCase() || 'this mechanism'} matter?\n2. How does it connect to *${doc?.summary?.keyTakeaways?.[0]?.slice(0, 75) || 'the previous section'}*?\n\nYou can also launch a full graded quiz in the **Quiz Generator**.`;
  }

  const snippet = page?.paragraphs?.[0] || doc?.summary?.overview || '';
  return `Based on **${docTitle}** (Page ${pageNumber} — *${page?.title || 'Overview'}*):\n\n${snippet.slice(0, 260)}${snippet.length > 260 ? '…' : ''}\n\n**Study tip:** Focus on *${page?.highlightNote || 'the core definition'}* — it is a high-yield concept for exam recall.`;
}

export function explainSelectedText(text, doc, mode = 'simple') {
  const clean = text.trim();
  const short = clean.length > 90 ? `${clean.slice(0, 90)}…` : clean;
  const title = doc?.title?.replace('.pdf', '') || 'your notes';

  if (mode === 'bullet') {
    return `Key breakdown of "${short}":\n• Core idea: Defines a foundational mechanism inside ${title}.\n• Why it matters: Connects theory to practical problem-solving.\n• Exam clue: Pay attention to assumptions, direction of change, and edge cases.`;
  }
  if (mode === 'exam') {
    return `Exam perspective for "${short}":\nLikely tested as a short-answer contrast or conceptual MCQ. Be ready to explain what happens when the primary condition is removed or reversed, and cite the formula or term from ${title}.`;
  }
  return `Plain-English explanation of "${short}":\nIn ${title}, this passage states the core principle directly. Strip away the technical phrasing and picture the cause-and-effect chain step by step: changing the input alters the internal representation, which shifts the resulting outcome predictably.`;
}

export function generateSummaryByStyle(doc, style = 'concise') {
  if (!doc?.summary) return null;
  if (style === 'detailed') {
    return {
      headline: `Comprehensive Study Guide — ${doc.title.replace('.pdf', '')}`,
      body: `${doc.summary.overview}\n\nAcross ${doc.totalOriginalPages || doc.pages} pages, this material builds progressively from core definitions to applied reasoning. Pay special attention to how each concept modifies the next: ${doc.summary.keyTakeaways.join(' ')}`,
      points: doc.summary.keyTakeaways,
    };
  }
  if (style === 'bullets') {
    return {
      headline: `Rapid Bullet Cheat Sheet`,
      body: `High-yield review bullets extracted for fast pre-exam scanning.`,
      points: doc.summary.keyTakeaways,
    };
  }
  if (style === 'eli5') {
    return {
      headline: `Simple Intuitive Explanation`,
      body: `Imagine explaining ${doc.title.replace('.pdf', '')} to a friend over coffee: start with the big picture goal, identify the two or three levers that control the outcome, and ignore heavy notation until the intuition clicks.`,
      points: doc.summary.keyTakeaways.map((p) => `In short: ${p}`),
    };
  }
  return {
    headline: `Executive Summary`,
    body: doc.summary.overview,
    points: doc.summary.keyTakeaways.slice(0, 4),
  };
}

export function generateCustomQuiz(doc, difficulty = 'Medium', count = 3) {
  const title = doc?.title?.replace('.pdf', '') || 'Study Document';
  const takeaways = doc?.summary?.keyTakeaways || [
    'Active retrieval strengthens retention over passive review.',
    'Core assumptions govern how principles apply in practice.',
    'Visual mapping highlights relationships between sections.',
  ];

  const generatedQuestions = Array.from({ length: count }).map((_, idx) => {
    const fact = takeaways[idx % takeaways.length];
    const shortFact = fact.length > 88 ? `${fact.slice(0, 88)}…` : fact;
    return {
      id: `gen-${Date.now()}-${idx}`,
      prompt: `[${difficulty}] According to ${title}, which statement best reflects concept #${idx + 1}?`,
      options: [
        shortFact,
        'This principle only applies when all variables remain equal to zero.',
        'The document concludes that this mechanism has no measurable effect.',
        'It can be safely ignored during multi-step conceptual problems.',
      ],
      correctIndex: 0,
      explanation: `Directly supported by your document summary: "${fact}"`,
    };
  });

  return {
    id: `quiz-gen-${Date.now()}`,
    docId: doc?.id || 'custom',
    title: `${title} — AI ${difficulty} Set`,
    subject: doc?.subject || 'General',
    difficulty,
    bestScore: null,
    lastAttempted: null,
    questions: generatedQuestions,
  };
}

export function generateFlashcardFromDoc(doc, customFront, customBack) {
  return {
    id: `fc-${Date.now()}`,
    docId: doc?.id || 'custom',
    deck: doc?.subject || 'Custom Deck',
    front: customFront.trim(),
    back: customBack.trim(),
    mastery: 'learning',
    nextReview: 'Today',
  };
}
