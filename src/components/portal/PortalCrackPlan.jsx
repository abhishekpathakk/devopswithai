import { useMemo } from 'react';
import { Check, Clock, ExternalLink, Layers } from 'lucide-react';
import { CRACK_PLAN_PHASES, INTERVIEW_QUESTIONS } from '../../data/studentPortalData';
import { computeCrackPlanReadiness } from '../../utils/portalStorage';

const QUESTIONS_BY_ID = new Map(INTERVIEW_QUESTIONS.map((q) => [q.id, q]));

export default function PortalCrackPlan({
  progress,
  activePhaseId,
  onSelectPhase,
  onToggleMilestone,
  onOpenQuestion,
}) {
  const readiness = useMemo(() => computeCrackPlanReadiness(progress), [progress]);
  const completedSet = useMemo(
    () => new Set(progress?.completedPlanIds || []),
    [progress?.completedPlanIds],
  );

  const visiblePhases = useMemo(() => {
    if (!activePhaseId || activePhaseId === 'all') {
      return CRACK_PLAN_PHASES;
    }
    return CRACK_PLAN_PHASES.filter((phase) => phase.id === activePhaseId);
  }, [activePhaseId]);

  return (
    <section
      className="portal-section"
      aria-labelledby="crack-plan-heading"
    >
      <div className="portal-section-head">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="portal-mono-tag">03 // INTERVIEW EXECUTION ROADMAP</span>
            <span className="portal-mono-tag portal-mono-tag--neutral">4 PHASES · 16 MILESTONES</span>
          </div>
          <h2 id="crack-plan-heading">6-Week DevOps &amp; AI Interview Crack Plan</h2>
          <p className="portal-section-sub">
            Structured sprint checklist linking systems fundamentals, Kubernetes troubleshooting, IaC/GitOps, and incident mock loops.
          </p>
        </div>

        <div className="portal-readiness-box" data-testid="crack-plan-readiness">
          <div className="portal-label" style={{ marginBottom: 0 }}>
            OVERALL CRACK PLAN READINESS
          </div>
          <div className="portal-readiness-value">{readiness.readinessPct}%</div>
          <div
            style={{
              fontFamily: 'var(--sp-font-mono)',
              fontSize: '0.76rem',
              color: '#94a3b8',
              marginTop: '0.25rem',
            }}
          >
            {readiness.completedCount} / {readiness.totalMilestones} milestones · {readiness.practicedCount} / {readiness.totalQuestions} questions
          </div>
          <div className="portal-progress-track" aria-hidden="true">
            <div className="portal-progress-fill" style={{ width: `${readiness.readinessPct}%` }} />
          </div>
        </div>
      </div>

      <div className="portal-crack-layout">
        {/* Left Phase Rail */}
        <nav className="portal-phase-rail" aria-label="Crack plan phases">
          <button
            type="button"
            className={`portal-phase-btn ${!activePhaseId || activePhaseId === 'all' ? 'is-active' : ''}`}
            onClick={() => onSelectPhase('all')}
          >
            <div className="portal-phase-btn-top">
              <span>ALL PHASES</span>
              <span>
                {readiness.completedCount}/{readiness.totalMilestones}
              </span>
            </div>
            <div className="portal-phase-btn-title">Complete 6-Week Curriculum</div>
          </button>

          {CRACK_PLAN_PHASES.map((phase) => {
            const stats = readiness.byPhase[phase.id] || { completed: 0, total: 4, pct: 0 };
            const isActive = activePhaseId === phase.id;

            return (
              <button
                key={phase.id}
                type="button"
                className={`portal-phase-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectPhase(phase.id)}
              >
                <div className="portal-phase-btn-top">
                  <span>
                    PHASE {phase.phaseNumber} · {phase.timeframe}
                  </span>
                  <span>
                    {stats.completed}/{stats.total} ({stats.pct}%)
                  </span>
                </div>
                <div className="portal-phase-btn-title">{phase.title}</div>
                <div className="portal-progress-track" aria-hidden="true">
                  <div className="portal-progress-fill" style={{ width: `${stats.pct}%` }} />
                </div>
              </button>
            );
          })}
        </nav>

        {/* Right Milestone Checklist */}
        <div className="portal-milestones-col">
          {visiblePhases.map((phase) => {
            const stats = readiness.byPhase[phase.id] || { completed: 0, total: 4, pct: 0 };

            return (
              <div key={phase.id} className="portal-phase-group">
                <div className="portal-phase-group-head">
                  <div>
                    <span className="portal-mono-tag" style={{ marginBottom: '0.4rem' }}>
                      PHASE {phase.phaseNumber} · {phase.timeframe}
                    </span>
                    <h3>{phase.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                      {phase.summary}
                    </p>
                  </div>
                  <span
                    className={`portal-mono-tag ${
                      stats.completed === stats.total ? 'portal-mono-tag--emerald' : ''
                    }`}
                  >
                    {stats.completed} / {stats.total} Done
                  </span>
                </div>

                <div>
                  {phase.milestones.map((milestone) => {
                    const isCompleted = completedSet.has(milestone.id);

                    return (
                      <div key={milestone.id} className="portal-milestone-row">
                        <button
                          type="button"
                          data-testid={`milestone-toggle-${milestone.id}`}
                          aria-pressed={isCompleted}
                          data-completed={String(isCompleted)}
                          aria-label={`Toggle milestone ${milestone.title}`}
                          className="portal-milestone-toggle"
                          onClick={() => onToggleMilestone(milestone.id)}
                        >
                          {isCompleted && <Check size={15} strokeWidth={3} />}
                        </button>

                        <div className="portal-milestone-body">
                          <div className={`portal-milestone-title ${isCompleted ? 'is-done' : ''}`}>
                            {milestone.title}
                          </div>
                          <p style={{ fontSize: '0.86rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                            {milestone.deliverable}
                          </p>

                          <div className="portal-milestone-meta">
                            <span className="portal-mono-tag portal-mono-tag--neutral" style={{ padding: '0.16rem 0.45rem' }}>
                              <Clock size={11} />
                              {milestone.estimatedHours}h est.
                            </span>
                            <span className="portal-mono-tag portal-mono-tag--neutral" style={{ padding: '0.16rem 0.45rem' }}>
                              <Layers size={11} />
                              {milestone.linkedTopic}
                            </span>

                            {milestone.linkedQuestionIds.map((qId) => {
                              const linkedQ = QUESTIONS_BY_ID.get(qId);
                              if (!linkedQ) return null;
                              return (
                                <button
                                  key={qId}
                                  type="button"
                                  className="portal-link-chip"
                                  onClick={() => onOpenQuestion(qId)}
                                >
                                  {linkedQ.company} <ExternalLink size={10} style={{ verticalAlign: '-1px' }} />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
