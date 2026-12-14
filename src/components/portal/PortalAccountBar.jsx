import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  CheckCheck,
  CheckSquare,
  ChevronDown,
  LogOut,
  Mail,
  Server,
  Sparkles,
} from 'lucide-react';
import './PortalAccountBar.css';

function getInitials(name) {
  const parts = String(name || 'ST')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function PortalAccountBar({
  currentUser,
  progress,
  studentScore,
  readinessPct,
  onNavigateTab,
  onSignOut,
}) {
  const [openMenu, setOpenMenu] = useState(null); // 'messages' | 'notifications' | 'account' | null
  const [readIds, setReadIds] = useState(() => {
    if (typeof window === 'undefined' || !currentUser?.id) return [];
    try {
      const raw = window.localStorage.getItem(`dwai_portal_read_${currentUser.id}`);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const containerRef = useRef(null);
  const messagesBtnRef = useRef(null);
  const notificationsBtnRef = useRef(null);
  const accountBtnRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !currentUser?.id) return;
    try {
      window.localStorage.setItem(`dwai_portal_read_${currentUser.id}`, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readIds, currentUser?.id]);

  useEffect(() => {
    if (!openMenu) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        const triggerMap = {
          messages: messagesBtnRef.current,
          notifications: notificationsBtnRef.current,
          account: accountBtnRef.current,
        };
        const activeTrigger = triggerMap[openMenu];
        setOpenMenu(null);
        activeTrigger?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  const initials = useMemo(() => getInitials(currentUser?.name), [currentUser?.name]);
  const labActivated = Boolean(progress?.k8sLab?.activated);

  const importantMessages = useMemo(
    () => [
      {
        id: 'msg-k8s-status',
        tag: 'Important',
        title: labActivated ? 'K8s practice lab unlocked' : 'Unlock the K8s practice lab (beta)',
        body: labActivated
          ? 'Your simulated cluster dwai-k8s-dev is online. Launch kubectl diagnostics in the K8s Lab tab.'
          : 'Unlock the Kubernetes practice lab (beta) via UPI (₹2,000) to work through the incident missions.',
        time: 'Pinned',
        tab: 'k8s-lab',
        cta: labActivated ? 'Open K8s Lab' : 'View Activation',
      },
      {
        id: 'msg-cohort-sync',
        tag: 'Cohort',
        title: 'Weekend Production Incident Triage',
        body: 'Live architecture & SRE debugging session every Saturday at 8:00 PM IST. Bring your Crack Plan questions.',
        time: '2h ago',
        tab: 'crack-plan',
        cta: 'Review Crack Plan',
      },
      {
        id: 'msg-question-drop',
        tag: 'Interview',
        title: '2026 Enterprise Question Drop',
        body: 'Fresh Kubernetes, Terraform, and MLOps prompts from TCS, Accenture, and Wipro interviews are ready to drill.',
        time: '1d ago',
        tab: 'questions',
        cta: 'Practice Questions',
      },
    ],
    [labActivated],
  );

  const notifications = useMemo(
    () => [
      {
        id: 'notif-score',
        title: `Cohort Score: ${studentScore} PTS`,
        detail: `Current Crack Plan readiness is ${readinessPct}%. Complete milestones to climb the leaderboard.`,
        time: 'Live',
        tab: 'leaderboard',
      },
      {
        id: 'notif-practiced',
        title: `${progress?.practicedQuestionIds?.length || 0} Prompts Practiced`,
        detail: `${progress?.bookmarkedQuestionIds?.length || 0} saved in your revision bookmarks.`,
        time: 'Today',
        tab: 'questions',
      },
      {
        id: 'notif-lab',
        title: labActivated ? 'K8s Lab Access Unlocked' : 'K8s Lab Waiting Activation',
        detail: labActivated
          ? 'All 3 troubleshooting scenarios are available.'
          : 'Scan the BHIM UPI QR in K8s Lab to activate.',
        time: 'Status',
        tab: 'k8s-lab',
      },
    ],
    [studentScore, readinessPct, progress, labActivated],
  );

  const unreadMessageCount = importantMessages.filter((m) => !readIds.includes(m.id)).length;
  const unreadNotificationCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  const markRead = (id) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markGroupRead = (items) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      items.forEach((item) => next.add(item.id));
      return Array.from(next);
    });
  };

  const toggleMenu = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const handleItemAction = (id, tab) => {
    markRead(id);
    setOpenMenu(null);
    if (tab && onNavigateTab) {
      onNavigateTab(tab);
    }
  };

  return (
    <div className="portal-account-bar" ref={containerRef} data-testid="portal-navbar-account-bar">

      {/* Message Center */}
      <div className="portal-popover-anchor">
        <button
          ref={messagesBtnRef}
          type="button"
          className={`portal-icon-trigger ${openMenu === 'messages' ? 'is-open' : ''}`}
          aria-label="Message Center"
          aria-expanded={openMenu === 'messages'}
          aria-haspopup="dialog"
          data-testid="portal-messages-btn"
          onClick={() => toggleMenu('messages')}
        >
          <Mail size={16} />
          {unreadMessageCount > 0 && (
            <span className="portal-badge-count" aria-label={`${unreadMessageCount} unread messages`}>
              {unreadMessageCount}
            </span>
          )}
        </button>

        {openMenu === 'messages' && (
          <div
            className="portal-popover-panel"
            role="dialog"
            aria-label="Message Center"
            data-testid="portal-messages-panel"
          >
            <div className="portal-popover-head">
              <div>
                <span className="portal-nav-tag">Messages</span>
                <p className="portal-popover-sub">Important cohort &amp; lab updates</p>
              </div>
              {unreadMessageCount > 0 && (
                <button
                  type="button"
                  className="portal-popover-clear"
                  onClick={() => markGroupRead(importantMessages)}
                >
                  <CheckCheck size={14} />
                  <span>Mark read</span>
                </button>
              )}
            </div>

            <div className="portal-popover-list">
              {importantMessages.map((msg) => {
                const isUnread = !readIds.includes(msg.id);
                return (
                  <button
                    key={msg.id}
                    type="button"
                    className={`portal-popover-item ${isUnread ? 'is-unread' : ''}`}
                    onClick={() => handleItemAction(msg.id, msg.tab)}
                  >
                    <div className="portal-popover-item-top">
                      <span className="portal-nav-tag portal-nav-tag--neutral">{msg.tag}</span>
                      <span className="portal-popover-time">
                        {isUnread && <span className="portal-unread-dot" aria-hidden="true" />}
                        {msg.time}
                      </span>
                    </div>
                    <strong className="portal-popover-title">{msg.title}</strong>
                    <span className="portal-popover-desc">{msg.body}</span>
                    <span className="portal-popover-cta">{msg.cta} →</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Notifications */}
      <div className="portal-popover-anchor">
        <button
          ref={notificationsBtnRef}
          type="button"
          className={`portal-icon-trigger ${openMenu === 'notifications' ? 'is-open' : ''}`}
          aria-label="Notifications"
          aria-expanded={openMenu === 'notifications'}
          aria-haspopup="dialog"
          data-testid="portal-notifications-btn"
          onClick={() => toggleMenu('notifications')}
        >
          <Bell size={16} />
          {unreadNotificationCount > 0 && (
            <span
              className="portal-badge-count portal-badge-count--amber"
              aria-label={`${unreadNotificationCount} unread notifications`}
            >
              {unreadNotificationCount}
            </span>
          )}
        </button>

        {openMenu === 'notifications' && (
          <div
            className="portal-popover-panel"
            role="dialog"
            aria-label="Notifications"
            data-testid="portal-notifications-panel"
          >
            <div className="portal-popover-head">
              <div>
                <span className="portal-nav-tag">Notifications</span>
                <p className="portal-popover-sub">Progress &amp; activity alerts</p>
              </div>
              {unreadNotificationCount > 0 && (
                <button
                  type="button"
                  className="portal-popover-clear"
                  onClick={() => markGroupRead(notifications)}
                >
                  <CheckCheck size={14} />
                  <span>Clear all</span>
                </button>
              )}
            </div>

            <div className="portal-popover-list">
              {notifications.map((item) => {
                const isUnread = !readIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`portal-popover-item ${isUnread ? 'is-unread' : ''}`}
                    onClick={() => handleItemAction(item.id, item.tab)}
                  >
                    <div className="portal-popover-item-top">
                      <strong className="portal-popover-title">{item.title}</strong>
                      <span className="portal-popover-time">
                        {isUnread && <span className="portal-unread-dot" aria-hidden="true" />}
                        {item.time}
                      </span>
                    </div>
                    <span className="portal-popover-desc">{item.detail}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Initials Avatar & Account Menu (with Logout inside) */}
      <div className="portal-popover-anchor">
        <button
          ref={accountBtnRef}
          type="button"
          className={`portal-avatar-trigger ${openMenu === 'account' ? 'is-open' : ''}`}
          aria-label={`Account menu for ${currentUser?.name || 'Student'}`}
          aria-expanded={openMenu === 'account'}
          aria-haspopup="menu"
          data-testid="portal-avatar-btn"
          onClick={() => toggleMenu('account')}
        >
          <span className="portal-avatar-circle" aria-hidden="true">
            {initials}
            <span className="portal-avatar-status" />
          </span>
          <span className="portal-avatar-label">{currentUser?.name?.split(' ')[0] || 'Student'}</span>
          <ChevronDown size={14} className="portal-avatar-chevron" />
        </button>

        {openMenu === 'account' && (
          <div
            className="portal-popover-panel portal-popover-panel--account"
            role="menu"
            aria-label="Account options"
            data-testid="portal-account-menu"
          >
            <div className="portal-account-card">
              <span className="portal-avatar-circle portal-avatar-circle--lg" aria-hidden="true">
                {initials}
              </span>
              <div className="portal-account-meta">
                <strong className="portal-account-name">{currentUser?.name}</strong>
                <span className="portal-account-email">{currentUser?.email}</span>
                <span className="portal-nav-tag" style={{ width: 'fit-content', marginTop: '0.3rem' }}>
                  {currentUser?.track}
                </span>
              </div>
            </div>

            <div className="portal-account-stats">
              <div>
                <span>SCORE</span>
                <strong>{studentScore} PTS</strong>
              </div>
              <div>
                <span>Readiness</span>
                <strong>{readinessPct}%</strong>
              </div>
            </div>

            <div className="portal-account-actions">
              <button
                type="button"
                role="menuitem"
                className="portal-menu-row"
                onClick={() => handleItemAction('nav-plan', 'crack-plan')}
              >
                <CheckSquare size={15} />
                <span>My Crack Plan</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="portal-menu-row"
                onClick={() => handleItemAction('nav-lab', 'k8s-lab')}
              >
                <Server size={15} />
                <span>K8s practice lab (beta)</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="portal-menu-row"
                onClick={() => handleItemAction('nav-questions', 'questions')}
              >
                <Sparkles size={15} />
                <span>Interview Prompts</span>
              </button>
            </div>

            <div className="portal-account-footer">
              <button
                type="button"
                role="menuitem"
                className="portal-menu-row portal-menu-row--danger"
                data-testid="portal-signout-btn"
                onClick={() => {
                  setOpenMenu(null);
                  onSignOut();
                }}
              >
                <LogOut size={15} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
