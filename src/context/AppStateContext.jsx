import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DOCUMENTS,
  INITIAL_FLASHCARDS,
  INITIAL_MIND_MAPS,
  INITIAL_NOTIFICATIONS,
  INITIAL_QUIZZES,
  INITIAL_TASKS,
  INITIAL_USER,
} from '../data/mockData';

const STORAGE_KEY = 'learn_easy_state_v1';

const AppStateContext = createContext(null);

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AppStateProvider({ children }) {
  const persisted = loadPersisted();

  const [user, setUser] = useState(persisted?.user || INITIAL_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(persisted?.isAuthenticated ?? true);
  const [documents, setDocuments] = useState(persisted?.documents || INITIAL_DOCUMENTS);
  const [quizzes, setQuizzes] = useState(persisted?.quizzes || INITIAL_QUIZZES);
  const [flashcards, setFlashcards] = useState(persisted?.flashcards || INITIAL_FLASHCARDS);
  const [tasks, setTasks] = useState(persisted?.tasks || INITIAL_TASKS);
  const [notifications, setNotifications] = useState(persisted?.notifications || INITIAL_NOTIFICATIONS);
  const [mindMaps] = useState(INITIAL_MIND_MAPS);
  const [activeDocId, setActiveDocId] = useState(persisted?.activeDocId || INITIAL_DOCUMENTS[0].id);
  const [globalSearch, setGlobalSearch] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          isAuthenticated,
          documents,
          quizzes,
          flashcards,
          tasks,
          notifications,
          activeDocId,
        })
      );
    } catch {
      // ignore storage quota issues
    }
  }, [user, isAuthenticated, documents, quizzes, flashcards, tasks, notifications, activeDocId]);

  const loginDemo = useCallback((email, name) => {
    setUser((prev) => ({
      ...prev,
      email: email || prev.email,
      name: name || prev.name,
      avatarInitials: (name || prev.name)
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
    }));
    setIsAuthenticated(true);
  }, []);

  const logoutDemo = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const addDocument = useCallback((docData) => {
    const newId = `doc-${Date.now()}`;
    const accentList = [
      'from-violet-500 to-purple-700',
      'from-fuchsia-500 to-purple-600',
      'from-indigo-500 to-violet-700',
      'from-purple-500 to-indigo-600',
    ];
    const newDoc = {
      id: newId,
      title: docData.title.endsWith('.pdf') ? docData.title : `${docData.title}.pdf`,
      subject: docData.subject || 'General Study',
      author: docData.author || user.name,
      pages: 2,
      totalOriginalPages: docData.pages || 18,
      size: docData.size || '2.4 MB',
      uploadedAt: new Date().toISOString(),
      lastOpenedAt: new Date().toISOString(),
      status: 'processing',
      progress: 0,
      accent: accentList[Math.floor(Math.random() * accentList.length)],
      tags: docData.tags || ['New Upload', docData.subject || 'Notes'],
      summary: {
        overview: `AI-extracted overview for ${docData.title}. This document introduces core terminology, structured frameworks, and key exam relationships ready for interactive Q&A.`,
        keyTakeaways: [
          `Foundational concepts in ${docData.subject || 'this topic'} establish clear cause-and-effect reasoning.`,
          'Break dense chapters into active recall cards to improve long-term memory retention.',
          'Cross-reference highlighted formulas with practice quiz questions for faster mastery.',
        ],
        glossary: [
          {
            term: 'Core Principle',
            definition: 'The governing relationship repeated across examples in the uploaded material.',
          },
        ],
        sections: [
          {
            heading: '1. Document Overview',
            content: 'Automatically segmented into readable sections with highlights and AI chat grounding.',
          },
        ],
      },
      contentPages: [
        {
          page: 1,
          chapter: 'Page 1 · Introduction',
          title: docData.title.replace('.pdf', ''),
          paragraphs: [
            `Welcome to your interactive PDF preview for "${docData.title}". Learn Easy has parsed the uploaded document into searchable study pages with instant AI explanation support.`,
            'Select any sentence inside this viewer to trigger plain-English explanations, bullet breakdowns, or exam-ready hints. You can also ask follow-up questions in the AI Tutor sidebar.',
          ],
          highlightNote: `Subject tag: ${docData.subject || 'General Study'}`,
        },
        {
          page: 2,
          chapter: 'Page 2 · Key Concepts',
          title: 'Core Synthesis & Next Steps',
          paragraphs: [
            'To maximize retention, pair your first read-through with a generated summary and a short practice quiz. Flag unfamiliar terms to turn them into spaced-repetition flashcards.',
            'All annotations, quiz attempts, and flashcard mastery states update your Learn Easy Analytics dashboard automatically.',
          ],
          highlightNote: 'Recommended: Generate a 3-question quiz after finishing this page.',
        },
      ],
    };

    setDocuments((prev) => [newDoc, ...prev]);

    // Simulate realistic AI ingestion completing shortly after upload
    setTimeout(() => {
      setDocuments((prev) =>
        prev.map((d) => (d.id === newId ? { ...d, status: 'ready' } : d))
      );
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Document ready',
          description: `${newDoc.title} finished AI indexing. Summary & chat are live.`,
          time: 'Just now',
          read: false,
          to: `/reader/${newId}`,
        },
        ...prev,
      ]);
    }, 3200);

    return newDoc;
  }, [user.name]);

  const deleteDocument = useCallback((docId) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
  }, []);

  const updateDocumentProgress = useCallback((docId, progress) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              progress: Math.max(d.progress, Math.min(100, progress)),
              lastOpenedAt: new Date().toISOString(),
            }
          : d
      )
    );
  }, []);

  const addQuiz = useCallback((quiz) => {
    setQuizzes((prev) => [quiz, ...prev]);
  }, []);

  const recordQuizAttempt = useCallback((quizId, score) => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === quizId
          ? {
              ...q,
              bestScore: q.bestScore == null ? score : Math.max(q.bestScore, score),
              lastAttempted: new Date().toISOString(),
            }
          : q
      )
    );
  }, []);

  const addFlashcard = useCallback((card) => {
    setFlashcards((prev) => [card, ...prev]);
  }, []);

  const updateFlashcardMastery = useCallback((cardId, mastery) => {
    const schedule = {
      review: 'Now',
      learning: 'Tomorrow',
      mastered: 'In 5 days',
    };
    setFlashcards((prev) =>
      prev.map((c) =>
        c.id === cardId ? { ...c, mastery, nextReview: schedule[mastery] || 'Tomorrow' } : c
      )
    );
  }, []);

  const deleteFlashcard = useCallback((cardId) => {
    setFlashcards((prev) => prev.filter((c) => c.id !== cardId));
  }, []);

  const addTask = useCallback((task) => {
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        completed: false,
        ...task,
      },
      ...prev,
    ]);
  }, []);

  const toggleTask = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        user,
        isAuthenticated,
        loginDemo,
        logoutDemo,
        documents,
        addDocument,
        deleteDocument,
        updateDocumentProgress,
        activeDocId,
        setActiveDocId,
        quizzes,
        addQuiz,
        recordQuizAttempt,
        flashcards,
        addFlashcard,
        updateFlashcardMastery,
        deleteFlashcard,
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        mindMaps,
        notifications,
        markAllNotificationsRead,
        markNotificationRead,
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
