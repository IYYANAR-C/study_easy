# Learn Easy — Frontend Architecture & Implementation Plan

## Overview
**Learn Easy** is an AI-powered PDF Learning Assistant frontend built with React 18, Vite, Tailwind CSS, React Router v6, Lucide React, Recharts, and Framer Motion.

## Design System
- **Primary**: `#7C3AED` (Brand 600) with `#6D28D9` hover and `#EDE9FE` / `#F5F3FF` soft surfaces
- **Background**: `#FAF9FF`
- **Cards**: White (`#FFFFFF`) with `1px solid #E9E4F5` border and soft purple-tinted shadows
- **Typography**: `Plus Jakarta Sans` (display/headings) + `Inter` (UI/body)
- **Motion**: Framer Motion page transitions, modal/drawer animations, flashcard 3D flip, micro-interactions

## Application Routes
| Route | Page | Layout |
| --- | --- | --- |
| `/` | Landing Page | Public Marketing |
| `/login` | Login | Auth Layout |
| `/signup` | Sign Up | Auth Layout |
| `/forgot-password` | Forgot Password | Auth Layout |
| `/dashboard` | Student Dashboard | Dashboard Layout |
| `/library` | PDF Library | Dashboard Layout |
| `/reader` & `/reader/:docId` | PDF Reader & AI Tutor | Dashboard Layout (immersive) |
| `/summaries` | AI Summary Studio | Dashboard Layout |
| `/quizzes` | Quiz Generator & Runner | Dashboard Layout |
| `/flashcards` | Flashcards (3D Flip & Spaced Review) | Dashboard Layout |
| `/mindmap` | Interactive Mind Map Explorer | Dashboard Layout |
| `/analytics` | Learning Analytics | Dashboard Layout |
| `/planner` | Study Planner | Dashboard Layout |

## State & Separation of Concerns
- `src/data/mockData.js`: Realistic demo datasets (PDF documents with multi-page readable text, summaries, quizzes, flashcards, mind maps, analytics metrics, planner tasks, notifications).
- `src/utils/aiSimulator.js`: Deterministic client-side AI simulation for chat Q&A, selected-text explanation, summary regeneration, quiz generation, and flashcard synthesis.
- `src/context/AppStateContext.jsx`: Centralized interactive state persisted to `localStorage` (no Firebase yet, ready to swap in later).
- `src/context/ToastContext.jsx`: Global toast notification queue.
- `src/components/ui/`: Reusable Button, Card, Input, Badge, Modal, Dropdown, Skeleton, Progress, EmptyState, Logo, PageHeader, Toast.
- `src/components/layout/`: DashboardLayout (collapsible sidebar, topbar, profile menu, notifications popover, mobile drawer), AuthLayout, PublicNavbar.
