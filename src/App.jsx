import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { ToastProvider } from './context/ToastContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { LibraryPage } from './pages/dashboard/LibraryPage';
import { PdfReaderPage } from './pages/reader/PdfReaderPage';
import { SummaryPage } from './pages/learning/SummaryPage';
import { QuizPage } from './pages/learning/QuizPage';
import { FlashcardsPage } from './pages/learning/FlashcardsPage';
import { MindMapPage } from './pages/learning/MindMapPage';
import { AnalyticsPage } from './pages/learning/AnalyticsPage';
import { StudyPlannerPage } from './pages/learning/StudyPlannerPage';

export function App() {
  return (
    <ToastProvider>
      <AppStateProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Marketing */}
            <Route path="/" element={<LandingPage />} />

            {/* Authentication */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Authenticated / Workspace Shell */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/reader" element={<PdfReaderPage />} />
              <Route path="/reader/:docId" element={<PdfReaderPage />} />
              <Route path="/summaries" element={<SummaryPage />} />
              <Route path="/quizzes" element={<QuizPage />} />
              <Route path="/flashcards" element={<FlashcardsPage />} />
              <Route path="/mindmap" element={<MindMapPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/planner" element={<StudyPlannerPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppStateProvider>
    </ToastProvider>
  );
}

export default App;
