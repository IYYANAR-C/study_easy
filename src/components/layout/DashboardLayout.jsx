import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  BookOpen,
  Brain,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  FileText,
  Flame,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Network,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Dropdown, DropdownItem } from '../ui/Dropdown';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { cn } from '../../utils/cn';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/library', label: 'PDF Library', icon: Library },
      { to: '/reader', label: 'PDF Reader', icon: BookOpen },
    ],
  },
  {
    label: 'AI Learning Studio',
    items: [
      { to: '/summaries', label: 'Summaries', icon: FileText },
      { to: '/quizzes', label: 'Quiz Generator', icon: HelpCircle },
      { to: '/flashcards', label: 'Flashcards', icon: Layers },
      { to: '/mindmap', label: 'Mind Maps', icon: Network },
    ],
  },
  {
    label: 'Progress',
    items: [
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/planner', label: 'Study Planner', icon: CalendarClock },
    ],
  },
];

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    user,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    logoutDemo,
    globalSearch,
    setGlobalSearch,
  } = useAppState();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleGlobalSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/library') {
      navigate('/library');
    }
  };

  const handleLogout = () => {
    logoutDemo();
    toast({ title: 'Signed out', description: 'You have been signed out of the demo session.' });
    navigate('/login');
  };

  const SidebarContent = ({ isMobile = false }) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <div className="flex flex-col h-full bg-white border-r border-surface-border">
        <div
          className={cn(
            'h-16 flex items-center px-4 border-b border-surface-border/70 shrink-0',
            isCollapsed ? 'justify-center' : 'justify-between'
          )}
        >
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <Logo collapsed={isCollapsed} />
          </Link>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-muted hover:bg-surface-muted"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!isCollapsed && (
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted/80">
                  {group.label}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.to === '/reader'
                      ? location.pathname.startsWith('/reader')
                      : location.pathname === item.to;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      title={isCollapsed ? item.label : undefined}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                        isCollapsed && 'justify-center px-0',
                        active
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-ink-secondary hover:bg-surface-muted hover:text-ink-primary'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={isMobile ? 'mobile-nav-pill' : 'desktop-nav-pill'}
                          className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-brand-600"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <Icon
                        className={cn(
                          'h-[18px] w-[18px] shrink-0 transition-colors',
                          active ? 'text-brand-600' : 'text-ink-muted group-hover:text-brand-600'
                        )}
                      />
                      {!isCollapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-surface-border/70 shrink-0 space-y-2">
          {!isCollapsed && (
            <div className="rounded-2xl bg-gradient-to-br from-brand-600 via-purple-600 to-brand-700 p-4 text-white shadow-soft">
              <div className="flex items-center gap-2 text-brand-100 text-xs font-medium mb-1">
                <Flame className="h-3.5 w-3.5 text-amber-300" />
                <span>{user.streakDays}-day study streak</span>
              </div>
              <p className="text-sm font-semibold leading-snug">
                {user.completedHours}h of {user.weeklyGoalHours}h weekly goal done
              </p>
              <div className="mt-2.5 h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${Math.min(100, (user.completedHours / user.weeklyGoalHours) * 100)}%` }}
                />
              </div>
              <Link
                to="/planner"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-brand-100"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Open Study Planner
              </Link>
            </div>
          )}

          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              className={cn(
                'w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink-primary hover:bg-surface-muted transition-colors',
                isCollapsed && 'justify-center px-0'
              )}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Collapse sidebar</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-surface-canvas text-ink-primary">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:block sticky top-0 h-screen shrink-0 transition-[width] duration-200 ease-out z-30',
          collapsed ? 'w-[76px]' : 'w-[258px]'
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#140E29]/35 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-elevated"
            >
              <SidebarContent isMobile />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 glass-nav border-b border-surface-border px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden h-9 w-9 rounded-xl border border-surface-border bg-white flex items-center justify-center text-ink-secondary hover:text-brand-600 transition-colors shrink-0"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <form onSubmit={handleGlobalSearchSubmit} className="relative flex-1 max-w-md hidden sm:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search PDFs, subjects, or topics..."
                className="w-full h-9.5 py-2 pl-10 pr-4 bg-white/90 border border-surface-border rounded-xl text-sm text-ink-primary placeholder:text-ink-muted/80 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/quizzes"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-brand-50 text-brand-700 text-xs font-semibold hover:bg-brand-100 border border-brand-200/70 transition-colors"
            >
              <Brain className="h-3.5 w-3.5" />
              Practice Quiz
            </Link>

            {/* Notifications popover */}
            <Dropdown
              align="right"
              className="w-80 p-0 overflow-hidden"
              trigger={
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative h-9 w-9 rounded-xl border border-surface-border bg-white flex items-center justify-center text-ink-secondary hover:text-brand-600 hover:border-brand-200 transition-colors"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-white" />
                  )}
                </button>
              }
            >
              {(close) => (
                <div>
                  <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border/70">
                    <span className="text-sm font-semibold text-ink-primary">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-xs font-medium text-brand-600 hover:text-brand-700"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-surface-border/60">
                    {notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(notif.id);
                          close();
                          if (notif.to) navigate(notif.to);
                        }}
                        className={cn(
                          'w-full text-left px-4 py-3 hover:bg-brand-50/60 transition-colors flex gap-3',
                          !notif.read && 'bg-brand-50/30'
                        )}
                      >
                        <span
                          className={cn(
                            'mt-1.5 h-2 w-2 rounded-full shrink-0',
                            notif.read ? 'bg-surface-border' : 'bg-brand-600'
                          )}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-ink-primary truncate">
                            {notif.title}
                          </p>
                          <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                            {notif.description}
                          </p>
                          <p className="text-[11px] text-ink-muted/75 mt-1">{notif.time}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Dropdown>

            {/* User profile dropdown */}
            <Dropdown
              align="right"
              className="w-56"
              trigger={
                <button
                  type="button"
                  className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl border border-surface-border bg-white hover:border-brand-200 transition-colors"
                >
                  <div className="h-7 w-7 rounded-lg bg-brand-gradient text-white text-xs font-bold flex items-center justify-center">
                    {user.avatarInitials}
                  </div>
                  <div className="hidden sm:block text-left leading-tight">
                    <p className="text-xs font-semibold text-ink-primary">{user.name}</p>
                    <p className="text-[11px] text-ink-muted">{user.plan}</p>
                  </div>
                </button>
              }
            >
              {(close) => (
                <div>
                  <div className="px-3 py-2 border-b border-surface-border/70 mb-1">
                    <p className="text-xs font-semibold text-ink-primary truncate">{user.name}</p>
                    <p className="text-[11px] text-ink-muted truncate">{user.email}</p>
                  </div>
                  <DropdownItem
                    icon={User}
                    onClick={() => {
                      close();
                      navigate('/analytics');
                    }}
                  >
                    Learning Profile
                  </DropdownItem>
                  <DropdownItem
                    icon={Library}
                    onClick={() => {
                      close();
                      navigate('/library');
                    }}
                  >
                    My PDF Library
                  </DropdownItem>
                  <DropdownItem
                    icon={Sparkles}
                    onClick={() => {
                      close();
                      navigate('/');
                    }}
                  >
                    Product Overview
                  </DropdownItem>
                  <div className="my-1 border-t border-surface-border/70" />
                  <DropdownItem
                    icon={LogOut}
                    danger
                    onClick={() => {
                      close();
                      handleLogout();
                    }}
                  >
                    Sign Out
                  </DropdownItem>
                </div>
              )}
            </Dropdown>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
