import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
} from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../../data/studentPortalData';

const TOPICS = ['All', ...Array.from(new Set(INTERVIEW_QUESTIONS.map((q) => q.topic)))];
const DIFFICULTIES = ['All', 'Foundational', 'Intermediate', 'Production-Hard'];

export default function PortalQuestionsBank({
  progress,
  selectedQuestionId,
  onSelectQuestion,
  onTogglePracticed,
  onToggleBookmark,
  onJumpToPhase,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAnswer, setShowAnswer] = useState(false);

  const practicedSet = useMemo(
    () => new Set(progress?.practicedQuestionIds || []),
    [progress?.practicedQuestionIds],
  );
  const bookmarkedSet = useMemo(
    () => new Set(progress?.bookmarkedQuestionIds || []),
    [progress?.bookmarkedQuestionIds],
  );

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (topicFilter !== 'All' && item.topic !== topicFilter) return false;
      if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) return false;
      if (statusFilter === 'practiced' && !practicedSet.has(item.id)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, topicFilter, difficultyFilter, statusFilter, practicedSet, bookmarkedSet]);

  const activeQuestion = useMemo(
    () =>
      filteredQuestions.find((q) => q.id === selectedQuestionId) ||
      filteredQuestions[0] ||
      null,
    [selectedQuestionId, filteredQuestions],
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setTopicFilter('All');
    setDifficultyFilter('All');
    setStatusFilter('all');
    setShowAnswer(false);
  };

  const isPracticed = activeQuestion ? practicedSet.has(activeQuestion.id) : false;
  const isBookmarked = activeQuestion ? bookmarkedSet.has(activeQuestion.id) : false;

  const handleSelectRow = (id) => {
    setShowAnswer(false);
    onSelectQuestion(id);
  };

  return (
    <section
      className="portal-section"
      aria-labelledby="questions-bank-heading"
    >
      <div className="portal-section-head">
        <div>
          <div className="portal-eyebrow">
            <span>Interview questions</span>
            <span className="portal-eyebrow-sep" aria-hidden="true">·</span>
            <span className="portal-eyebrow-muted">Sample questions</span>
          </div>
          <h2 id="questions-bank-heading">Company DevOps, SRE &amp; MLOps Questions</h2>
          <p className="portal-section-sub">
            Inspect real-world production scenarios, check evaluator rubrics, and persist your practiced &amp; bookmarked status.
          </p>
        </div>

        <div className="portal-counter-strip">
          <div className="portal-counter-cell">
            <span className="portal-counter-key">Practiced</span>
            <span className="portal-counter-val portal-counter-val--emerald">
              {practicedSet.size} / {INTERVIEW_QUESTIONS.length}
            </span>
          </div>
          <div className="portal-counter-cell">
            <span className="portal-counter-key">Bookmarked</span>
            <span className="portal-counter-val">{bookmarkedSet.size}</span>
          </div>
        </div>
      </div>

      <div className="portal-questions-layout">
        {/* Left Pane: Search, Filters & Question Rows */}
        <div style={{ minWidth: 0 }}>
          <div className="portal-questions-filters">
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                color="rgba(236, 233, 226, 0.62)"
                style={{ position: 'absolute', left: '0.78rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              />
              <input
                type="search"
                data-testid="questions-search-input"
                aria-label="Search interview questions"
                className="portal-input"
                placeholder="Search company, topic, keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.2rem', paddingTop: '0.55rem', paddingBottom: '0.55rem' }}
              />
            </div>

            <select
              aria-label="Filter by topic"
              className="portal-select"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              style={{ paddingTop: '0.55rem', paddingBottom: '0.55rem' }}
            >
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic === 'All' ? 'All Topics' : topic}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by difficulty"
              className="portal-select"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              style={{ paddingTop: '0.55rem', paddingBottom: '0.55rem' }}
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff === 'All' ? 'All Levels' : diff}
                </option>
              ))}
            </select>
          </div>

          <div className="portal-pill-row" style={{ marginBottom: '0.85rem' }}>
            <button
              type="button"
              className={`portal-filter-pill ${statusFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              All ({INTERVIEW_QUESTIONS.length})
            </button>
            <button
              type="button"
              className={`portal-filter-pill ${statusFilter === 'practiced' ? 'is-active' : ''}`}
              onClick={() => setStatusFilter('practiced')}
            >
              Practiced ({practicedSet.size})
            </button>
            <button
              type="button"
              className={`portal-filter-pill ${statusFilter === 'bookmarked' ? 'is-active' : ''}`}
              onClick={() => setStatusFilter('bookmarked')}
            >
              Bookmarked ({bookmarkedSet.size})
            </button>
          </div>

          <div className="portal-questions-list" role="listbox" aria-label="Interview questions list">
            {filteredQuestions.length === 0 ? (
              <div
                style={{
                  padding: '2rem 1rem',
                  textAlign: 'center',
                  border: '1px dashed var(--sp-border)',
                  borderRadius: '8px',
                  color: 'rgba(236, 233, 226, 0.62)',
                }}
              >
                No interview questions match your filters.
              </div>
            ) : (
              filteredQuestions.map((question) => {
                const selected = activeQuestion?.id === question.id;
                const practiced = practicedSet.has(question.id);
                const bookmarked = bookmarkedSet.has(question.id);

                return (
                  <button
                    key={question.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    data-testid={`question-item-${question.id}`}
                    className={`portal-question-row ${selected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectRow(question.id)}
                  >
                    <div className="portal-question-row-top">
                      <div className="portal-meta-inline">
                        <span className="portal-meta-primary">{question.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{question.topic}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        {practiced && (
                          <span className="portal-status-inline portal-status-inline--emerald" style={{ fontSize: '0.68rem' }}>
                            <span className="portal-status-dot" aria-hidden="true" />
                            PRACTICED
                          </span>
                        )}
                        {bookmarked && (
                          <Bookmark size={14} color="var(--sp-cyan)" fill="var(--sp-cyan)" aria-label="Bookmarked" />
                        )}
                      </div>
                    </div>

                    <div className="portal-question-row-title">{question.title}</div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        fontFamily: 'var(--sp-font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--sp-muted)',
                      }}
                    >
                      <span>{question.role}</span>
                      <span>{question.difficulty}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Pane: Sticky Question Inspector */}
        {activeQuestion ? (
          <aside className="portal-question-inspector" aria-label="Selected question inspector">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="portal-meta-inline">
                <span className="portal-meta-primary">{activeQuestion.company}</span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.topic}</span>
                <span aria-hidden="true">·</span>
                <span
                  style={{
                    color:
                      activeQuestion.difficulty === 'Production-Hard'
                        ? '#fbbf24'
                        : 'var(--sp-text)',
                  }}
                >
                  {activeQuestion.difficulty}
                </span>
              </div>
              <span style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.72rem', color: 'var(--sp-muted)' }}>
                Asked {activeQuestion.askedDate}
              </span>
            </div>

            <h3>{activeQuestion.title}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--sp-sky)', fontFamily: 'var(--sp-font-mono)', marginBottom: '0.85rem' }}>
              Role: {activeQuestion.role}
            </p>

            <p style={{ color: 'var(--sp-text)', fontSize: '0.96rem', lineHeight: 1.65 }}>
              {activeQuestion.prompt}
            </p>

            <div style={{ marginTop: '1.15rem' }}>
              <div className="portal-label" style={{ marginBottom: '0.4rem' }}>
                Evaluator Rubric Checklist
              </div>
              <ul className="portal-eval-list">
                {activeQuestion.evaluationPoints.map((point, index) => (
                  <li key={index}>
                    <Sparkles size={15} color="var(--sp-cyan)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1rem' }}>
              <button
                type="button"
                data-testid="question-practiced-btn"
                aria-pressed={isPracticed}
                className={`portal-btn portal-btn--sm ${isPracticed ? 'portal-btn--primary' : 'portal-btn--secondary'}`}
                onClick={() => onTogglePracticed(activeQuestion.id)}
              >
                <CheckCircle2 size={15} />
                <span>{isPracticed ? 'Practiced ✓' : 'Mark as Practiced'}</span>
              </button>

              <button
                type="button"
                data-testid="question-bookmark-btn"
                aria-pressed={isBookmarked}
                className={`portal-btn portal-btn--sm ${isBookmarked ? 'portal-btn--primary' : 'portal-btn--ghost'}`}
                onClick={() => onToggleBookmark(activeQuestion.id)}
              >
                <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>

              <button
                type="button"
                className="portal-btn portal-btn--ghost portal-btn--sm"
                onClick={() => setShowAnswer((prev) => !prev)}
                aria-expanded={showAnswer}
              >
                {showAnswer ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                <span>{showAnswer ? 'Hide Reference Answer' : 'View Reference Answer'}</span>
              </button>
            </div>

            {showAnswer && (
              <div className="portal-ref-answer">
                <div className="portal-label" style={{ color: '#ece9e2', marginBottom: '0.35rem' }}>
                  Reference Production Answer
                </div>
                {activeQuestion.referenceAnswer}
              </div>
            )}

            {onJumpToPhase && (
              <div
                style={{
                  marginTop: '1.15rem',
                  paddingTop: '0.9rem',
                  borderTop: '1px solid var(--sp-border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.74rem', color: 'rgba(236, 233, 226, 0.62)' }}>
                  Mapped to Crack Plan: {activeQuestion.crackPlanPhaseId.toUpperCase()}
                </span>
                <button
                  type="button"
                  className="portal-link-chip"
                  onClick={() => onJumpToPhase(activeQuestion.crackPlanPhaseId)}
                >
                  Open Phase Milestones →
                </button>
              </div>
            )}
          </aside>
        ) : (
          <aside className="portal-question-inspector" aria-label="No matching question">
            <div className="portal-eyebrow">
              <span className="portal-eyebrow-muted">Nothing selected</span>
            </div>
            <h3>No interview question matches your current filters.</h3>
            <p style={{ color: 'var(--sp-muted)', marginBottom: '1.15rem' }}>
              Clear your search query or reset topic, difficulty, and status filters to inspect the full 15-question ledger.
            </p>
            <button
              type="button"
              className="portal-btn portal-btn--secondary portal-btn--sm"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          </aside>
        )}
      </div>
    </section>
  );
}
