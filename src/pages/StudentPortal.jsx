import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckSquare,
  HelpCircle,
  LayoutGrid,
  Server,
  Trophy,
} from 'lucide-react';
import '../styles/student-portal.css';
import useRouteSeo from '../seo/useRouteSeo';
import {
  CRACK_PLAN_PHASES,
  INTERVIEW_QUESTIONS,
  K8S_LAB_SCENARIOS,
  LEADERBOARD_STUDENTS,
} from '../data/studentPortalData';
import {
  computeCrackPlanReadiness,
  computeStudentScore,
  defaultProgress,
  executeK8sCommand,
  hydratePortalState,
  toggleBookmarkedQuestion,
  togglePlanMilestone,
  togglePracticedQuestion,
} from '../utils/portalStorage';
import PortalAuthPanel from '../components/portal/PortalAuthPanel';
import PortalLeaderboard from '../components/portal/PortalLeaderboard';
import PortalQuestionsBank from '../components/portal/PortalQuestionsBank';
import PortalCrackPlan from '../components/portal/PortalCrackPlan';
import PortalK8sLab from '../components/portal/PortalK8sLab';

const TOTAL_MILESTONES = CRACK_PLAN_PHASES.reduce(
  (sum, phase) => sum + phase.milestones.length,
  0,
);

const FOCUS_TABS = [
  { id: 'all', label: 'Everything', testId: 'portal-tab-all', icon: LayoutGrid },
  { id: 'leaderboard', label: 'Leaderboard', testId: 'portal-tab-leaderboard', icon: Trophy },
  { id: 'questions', label: 'Questions', testId: 'portal-tab-questions', icon: HelpCircle },
  { id: 'crack-plan', label: 'Crack Plan', testId: 'portal-tab-crack-plan', icon: CheckSquare },
  { id: 'k8s-lab', label: 'K8s Lab', testId: 'portal-tab-k8s-lab', icon: Server },
];

export default function StudentPortal() {
  useRouteSeo();

  const [portalState, setPortalState] = useState({
    hydrated: false,
    currentUser: null,
    progress: defaultProgress(),
  });
  const [selectedQuestionId, setSelectedQuestionId] = useState(INTERVIEW_QUESTIONS[0]?.id || '');
  const [activePhaseId, setActivePhaseId] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedTab = searchParams.get('tab');
  const activeTab =
    requestedTab && FOCUS_TABS.some((t) => t.id === requestedTab) ? requestedTab : 'all';

  const handleSelectTab = (tabId) => {
    const next = new URLSearchParams(searchParams);
    if (!tabId || tabId === 'all') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const syncPortal = () => {
      setPortalState(hydratePortalState());
    };
    // Hydrate from browser localStorage only after mount so SSR and initial render match cleanly.
    syncPortal();
    window.addEventListener('dwai-portal-change', syncPortal);
    window.addEventListener('storage', syncPortal);
    return () => {
      window.removeEventListener('dwai-portal-change', syncPortal);
      window.removeEventListener('storage', syncPortal);
    };
  }, []);

  const currentUser = portalState.currentUser;
  const progress = portalState.progress;

  const studentScore = useMemo(() => computeStudentScore(progress), [progress]);
  const readiness = useMemo(() => computeCrackPlanReadiness(progress), [progress]);

  const handleAuthSuccess = (result) => {
    setPortalState({
      hydrated: true,
      currentUser: result.user,
      progress: result.progress,
    });
    handleSelectTab('all');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('dwai-portal-change'));
    }
  };

  const handleToggleMilestone = (milestoneId) => {
    if (!currentUser) return;
    const nextProgress = togglePlanMilestone(currentUser.id, milestoneId);
    setPortalState((prev) => ({
      ...prev,
      progress: nextProgress,
    }));
  };

  const handleTogglePracticed = (questionId) => {
    if (!currentUser) return;
    const nextProgress = togglePracticedQuestion(currentUser.id, questionId);
    setPortalState((prev) => ({
      ...prev,
      progress: nextProgress,
    }));
  };

  const handleToggleBookmark = (questionId) => {
    if (!currentUser) return;
    const nextProgress = toggleBookmarkedQuestion(currentUser.id, questionId);
    setPortalState((prev) => ({
      ...prev,
      progress: nextProgress,
    }));
  };


  const handleRunK8sCommand = (cmd) => {
    if (!currentUser) return;
    const { progress: nextProgress } = executeK8sCommand(currentUser.id, cmd);
    setPortalState((prev) => ({
      ...prev,
      progress: nextProgress,
    }));
  };

  const handleOpenQuestionFromPlan = (questionId) => {
    setSelectedQuestionId(questionId);
    if (activeTab !== 'all' && activeTab !== 'questions') {
      handleSelectTab('questions');
    }
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        document.getElementById('portal-questions-anchor')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  const handleJumpToPhaseFromQuestion = (phaseId) => {
    setActivePhaseId(phaseId);
    if (activeTab !== 'all' && activeTab !== 'crack-plan') {
      handleSelectTab('crack-plan');
    }
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        document.getElementById('portal-crack-plan-anchor')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  return (
    <div className="student-portal-shell">
      <div className="portal-container">
        {!currentUser ? (
          <div data-testid="portal-auth-gate">
            <div className="portal-auth-split">
              {/* Left Editorial Briefing */}
              <section className="portal-hero-briefing" aria-labelledby="portal-hero-title">
                <h1 id="portal-hero-title" className="portal-h1">
                  Student portal
                </h1>

                <p className="portal-lead">
                  A place for my training students to prepare for DevOps interviews. Practice real interview questions, work through a six-week plan, see where you stand in your cohort, and fix broken clusters in a practice Kubernetes lab. Your progress is saved in this browser.
                </p>

                <div className="portal-spec-strip">
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">{LEADERBOARD_STUDENTS.length} students</div>
                    <div className="portal-spec-key">on the leaderboard</div>
                  </div>
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">{INTERVIEW_QUESTIONS.length} questions</div>
                    <div className="portal-spec-key">for interview practice</div>
                  </div>
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">
                      {TOTAL_MILESTONES} steps · {K8S_LAB_SCENARIOS.length} labs
                    </div>
                    <div className="portal-spec-key">in the plan and lab</div>
                  </div>
                </div>

                <div className="portal-cross-links">
                  <Link to="/industrial-training" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Training program
                  </Link>
                  <Link to="/modernization-lab" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Modernization lab
                  </Link>
                  <Link to="/case-studies" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Case studies
                  </Link>
                </div>
              </section>

              {/* Right Interactive Auth Console */}
              <PortalAuthPanel onAuthSuccess={handleAuthSuccess} />
            </div>

            {/* Read-only Showcase Preview Strip */}
            <section className="portal-preview-strip" aria-labelledby="portal-preview-heading">
              <div className="portal-preview-header">
                <div>
                  <h2 id="portal-preview-heading">What's inside</h2>
                </div>
                <span className="portal-status-inline portal-status-inline--amber">
                  <span className="portal-status-dot" aria-hidden="true" />
                  {portalState.hydrated ? 'Sign in to open' : 'Loading…'}
                </span>
              </div>

              <div className="portal-preview-rows">
                <article className="portal-preview-row">
                                    <h3>Leaderboard</h3>
                  <p>
                    See how you compare with others in your cohort. Your rank goes up as you finish milestones and lab incidents.
                  </p>
                </article>

                <article className="portal-preview-row">
                                    <h3>Interview questions</h3>
                  <p>
                    {INTERVIEW_QUESTIONS.length} questions of the kind asked at AWS, Google Cloud, Flipkart, Razorpay, Atlassian and CRED, each with what a good answer covers.
                  </p>
                </article>

                <article className="portal-preview-row">
                                    <h3>Six-week interview plan</h3>
                  <p>
                    {TOTAL_MILESTONES} milestones across Linux and networking, Kubernetes, infrastructure as code and GitOps, and incident handling.
                  </p>
                </article>

                <article className="portal-preview-row">
                                    <h3>Kubernetes practice lab (beta)</h3>
                  <p>
                    A simulated three-node cluster, running in your browser, with {K8S_LAB_SCENARIOS.length} broken-cluster missions to debug with kubectl. Unlocked with a lab pass (₹2,000 by UPI).
                  </p>
                </article>
              </div>
            </section>
          </div>
        ) : (
          <div data-testid="portal-authenticated-view">
            {/* Signed-in header */}
            <header className="portal-command-header">
              <div className="portal-command-top">
                <div className="portal-command-title-wrap">
                  <h1 className="portal-h1">Student portal</h1>
                  <p className="portal-command-lead">
                    Practice interview questions, work through your plan and use the Kubernetes lab. Progress is saved in this browser.
                  </p>
                </div>

                <Link to="/industrial-training" className="portal-btn portal-btn--ghost portal-btn--sm">
                  Training Program
                </Link>
              </div>

              <div className="portal-user-bar" data-testid="portal-user-bar">
                <div className="portal-user-identity">
                  <span className="portal-user-name">{currentUser.name}</span>
                  <div className="portal-user-subline">
                    <span className="portal-user-track">{currentUser.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentUser.email}</span>
                  </div>
                </div>

                <div className="portal-telemetry-cell">
                  <span className="portal-telemetry-key">Score</span>
                  <span className="portal-telemetry-value">{studentScore} pts</span>
                </div>

                <div className="portal-telemetry-cell">
                  <span className="portal-telemetry-key">Readiness</span>
                  <span className="portal-telemetry-value portal-telemetry-value--emerald">
                    {readiness.readinessPct}%
                  </span>
                </div>

                <div className="portal-telemetry-cell">
                  <span className="portal-telemetry-key">K8s lab</span>
                  <span
                    className={`portal-status-inline ${
                      progress.k8sLab?.activated
                        ? 'portal-status-inline--emerald'
                        : 'portal-status-inline--amber'
                    }`}
                  >
                    <span className="portal-status-dot" aria-hidden="true" />
                    {progress.k8sLab?.activated ? 'Active' : 'Locked'}
                  </span>
                </div>
              </div>
            </header>

            {/* Section Focus Tabs */}
            <nav className="portal-tabs-bar" aria-label="Student portal modules">
              {FOCUS_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={tab.testId}
                    aria-pressed={isActive}
                    className={`portal-tab-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectTab(tab.id)}
                  >
                    <Icon size={15} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Portal Modules */}
            <div className="portal-modules-stack">
              {(activeTab === 'all' || activeTab === 'leaderboard') && (
                <PortalLeaderboard currentUser={currentUser} progress={progress} />
              )}

              {(activeTab === 'all' || activeTab === 'questions') && (
                <div id="portal-questions-anchor">
                  <PortalQuestionsBank
                    progress={progress}
                    selectedQuestionId={selectedQuestionId}
                    onSelectQuestion={setSelectedQuestionId}
                    onTogglePracticed={handleTogglePracticed}
                    onToggleBookmark={handleToggleBookmark}
                    onJumpToPhase={handleJumpToPhaseFromQuestion}
                  />
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'crack-plan') && (
                <div id="portal-crack-plan-anchor">
                  <PortalCrackPlan
                    progress={progress}
                    activePhaseId={activePhaseId}
                    onSelectPhase={setActivePhaseId}
                    onToggleMilestone={handleToggleMilestone}
                    onOpenQuestion={handleOpenQuestionFromPlan}
                  />
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'k8s-lab') && (
                <PortalK8sLab
                  currentUser={currentUser}
                  progress={progress}
                  onRunCommand={handleRunK8sCommand}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
