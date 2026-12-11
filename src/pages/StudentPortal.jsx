import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckSquare,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Server,
  ShieldCheck,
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
  signOutStudent,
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
  { id: 'all', label: 'All Modules', testId: 'portal-tab-all', icon: LayoutGrid },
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
  const [activeTab, setActiveTab] = useState('all');
  const [selectedQuestionId, setSelectedQuestionId] = useState(INTERVIEW_QUESTIONS[0]?.id || '');
  const [activePhaseId, setActivePhaseId] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Hydrate from browser localStorage only after mount so SSR and initial render match cleanly.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPortalState(hydratePortalState());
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
    setActiveTab('all');
  };

  const handleSignOut = () => {
    const res = signOutStudent();
    setPortalState({
      hydrated: true,
      currentUser: res.currentUser,
      progress: res.progress,
    });
    setActiveTab('all');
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
      setActiveTab('questions');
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
      setActiveTab('crack-plan');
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
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="portal-mono-tag">CAPABILITY SHOWCASE · V1.0</span>
                  <span className="portal-mono-tag portal-mono-tag--neutral">
                    SANDBOX · BROWSER-LOCAL PERSISTENCE
                  </span>
                </div>

                <h1 id="portal-hero-title" className="portal-h1">
                  DevOps &amp; AI Student Portal
                </h1>

                <p className="portal-lead">
                  An interactive engineering readiness workspace built by Abhishek Pathak. Create a local sandbox profile or sign back in to track your cohort rank, drill real-world production interview questions, complete the 6-week crack plan, and unlock the simulated 3-node Kubernetes lab server.
                </p>

                <div className="portal-spec-strip">
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">{LEADERBOARD_STUDENTS.length} Peers</div>
                    <div className="portal-spec-key">COHORT LEADERBOARD</div>
                  </div>
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">{INTERVIEW_QUESTIONS.length} Prompts</div>
                    <div className="portal-spec-key">COMPANY QUESTION BANK</div>
                  </div>
                  <div className="portal-spec-cell">
                    <div className="portal-spec-value">
                      {TOTAL_MILESTONES} Steps · {K8S_LAB_SCENARIOS.length} Labs
                    </div>
                    <div className="portal-spec-key">CRACK PLAN &amp; K8S SANDBOX</div>
                  </div>
                </div>

                <div className="portal-cross-links">
                  <Link to="/industrial-training" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Industrial Training Curriculum
                  </Link>
                  <Link to="/modernization-lab" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Modernization Lab Blueprints
                  </Link>
                  <Link to="/case-studies" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Architecture Case Studies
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
                  <span className="portal-mono-tag" style={{ marginBottom: '0.45rem' }}>
                    PORTAL ARCHITECTURE PREVIEW
                  </span>
                  <h2 id="portal-preview-heading">Four Integrated Modules Unlocked on Sign-In</h2>
                </div>
                <span className="portal-mono-tag portal-mono-tag--amber">
                  <ShieldCheck size={13} />
                  {portalState.hydrated ? 'AUTHENTICATE ABOVE TO ENTER' : 'INITIALIZING SANDBOX'}
                </span>
              </div>

              <div className="portal-preview-rows">
                <article className="portal-preview-row">
                  <span className="portal-mono-tag" style={{ width: 'fit-content' }}>
                    01 // LEADERBOARD
                  </span>
                  <h3>Dynamic Cohort Readiness Ledger</h3>
                  <p>
                    Filter by engineering track, sort by labs or streak, and watch your live &ldquo;YOU&rdquo; rank climb as you complete milestones and K8s incidents.
                  </p>
                </article>

                <article className="portal-preview-row">
                  <span className="portal-mono-tag" style={{ width: 'fit-content' }}>
                    02 // QUESTION BANK
                  </span>
                  <h3>Company SRE, Cloud &amp; MLOps Bank</h3>
                  <p>
                    Inspect {INTERVIEW_QUESTIONS.length} curated production questions from AWS, Google Cloud, Flipkart, Razorpay, Atlassian, and CRED with evaluator rubrics.
                  </p>
                </article>

                <article className="portal-preview-row">
                  <span className="portal-mono-tag" style={{ width: 'fit-content' }}>
                    03 // CRACK PLAN
                  </span>
                  <h3>4-Phase, 6-Week Interview Roadmap</h3>
                  <p>
                    Check off {TOTAL_MILESTONES} technical milestones across Linux/Networking, Kubernetes, IaC/GitOps, and Incident Triage with live readiness tracking.
                  </p>
                </article>

                <article className="portal-preview-row">
                  <span className="portal-mono-tag" style={{ width: 'fit-content' }}>
                    04 // KUBERNETES LAB SERVER
                  </span>
                  <h3>$20 Simulated 3-Node K8s Sandbox</h3>
                  <p>
                    Complete the simulated $20 sandbox activation flow (no real billing) to unlock live kubectl diagnostics and 3 cluster troubleshooting missions.
                  </p>
                </article>
              </div>
            </section>
          </div>
        ) : (
          <div data-testid="portal-authenticated-view">
            {/* Authenticated Command Header */}
            <header className="portal-command-header">
              <div className="portal-command-top">
                <div className="portal-command-title-wrap">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="portal-mono-tag">STUDENT COMMAND DECK</span>
                    <span className="portal-mono-tag portal-mono-tag--neutral">
                      BROWSER-LOCAL PERSISTENCE
                    </span>
                  </div>
                  <h1 className="portal-h1">DevOps &amp; AI Student Portal</h1>
                  <p style={{ color: '#94a3b8', fontSize: '0.94rem' }}>
                    Track your cohort score, drill production interview prompts, execute your crack plan, and manage your Kubernetes lab server.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Link to="/industrial-training" className="portal-btn portal-btn--ghost portal-btn--sm">
                    Training Program
                  </Link>
                  <button
                    type="button"
                    className="portal-btn portal-btn--secondary portal-btn--sm"
                    data-testid="portal-signout-btn"
                    onClick={handleSignOut}
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              <div className="portal-user-bar" data-testid="portal-user-bar">
                <div className="portal-user-identity">
                  <span className="portal-user-name">{currentUser.name}</span>
                  <span className="portal-mono-tag">{currentUser.track}</span>
                  <span style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.78rem', color: '#94a3b8' }}>
                    {currentUser.email}
                  </span>
                </div>

                <div className="portal-user-metrics">
                  <span className="portal-mono-tag">SCORE: {studentScore} PTS</span>
                  <span className="portal-mono-tag portal-mono-tag--emerald">
                    READINESS: {readiness.readinessPct}%
                  </span>
                  <span
                    className={`portal-mono-tag ${
                      progress.k8sLab?.activated ? 'portal-mono-tag--emerald' : 'portal-mono-tag--amber'
                    }`}
                  >
                    {progress.k8sLab?.activated ? 'K8S LAB: ACTIVATED' : 'K8S LAB: LOCKED ($20)'}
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
                    onClick={() => setActiveTab(tab.id)}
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
