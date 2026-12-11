import { useMemo, useState } from 'react';
import { ArrowDownUp, Search, Trophy } from 'lucide-react';
import { PORTAL_TRACKS } from '../../data/studentPortalData';
import { buildMergedLeaderboard } from '../../utils/portalStorage';

const SORT_FIELDS = [
  { key: 'score', label: 'Score' },
  { key: 'labsCompleted', label: 'Labs' },
  { key: 'questionsPracticed', label: 'Questions' },
  { key: 'streakDays', label: 'Streak' },
];

export default function PortalLeaderboard({ currentUser, progress }) {
  const [selectedTrack, setSelectedTrack] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score');
  const [sortDir, setSortDir] = useState('desc');

  const mergedRows = useMemo(
    () => buildMergedLeaderboard(currentUser, progress),
    [currentUser, progress],
  );

  const youEntry = useMemo(
    () => mergedRows.find((entry) => entry.isCurrentUser) || null,
    [mergedRows],
  );

  const visibleRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = mergedRows.filter((row) => {
      if (selectedTrack !== 'All' && row.track !== selectedTrack) {
        return false;
      }
      if (!query) return true;
      return (
        row.name.toLowerCase().includes(query) ||
        row.handle.toLowerCase().includes(query) ||
        row.cohort.toLowerCase().includes(query) ||
        row.track.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      const diff = (a[sortBy] ?? 0) - (b[sortBy] ?? 0);
      if (diff !== 0) {
        return sortDir === 'desc' ? -diff : diff;
      }
      return a.rank - b.rank;
    });

    return sorted;
  }, [mergedRows, selectedTrack, searchQuery, sortBy, sortDir]);

  const handleSort = (fieldKey) => {
    if (sortBy === fieldKey) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(fieldKey);
      setSortDir('desc');
    }
  };

  return (
    <section
      className="portal-section"
      aria-labelledby="leaderboard-heading"
      data-testid="portal-leaderboard"
    >
      <div className="portal-section-head">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="portal-mono-tag">01 // COHORT LEDGER</span>
            <span className="portal-mono-tag portal-mono-tag--neutral">SAMPLE COHORT DATASET</span>
          </div>
          <h2 id="leaderboard-heading">Cohort Readiness Leaderboard</h2>
          <p className="portal-section-sub">
            Live score merges your onboarding baseline, completed crack-plan milestones, practiced questions, and K8s sandbox labs.
          </p>
        </div>

        {youEntry && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '0.65rem 0.95rem',
              borderRadius: '8px',
              background: 'var(--color-accent-glow)',
              border: '1px solid var(--color-border-strong)',
            }}
          >
            <Trophy size={18} color="var(--sp-cyan)" />
            <div>
              <div
                style={{
                  fontFamily: 'var(--sp-font-mono)',
                  fontSize: '0.72rem',
                  color: '#38bdf8',
                }}
              >
                YOUR LIVE RANK
              </div>
              <div
                style={{
                  fontFamily: 'var(--sp-font-display)',
                  fontWeight: 700,
                  color: 'var(--sp-white)',
                  fontSize: '1.05rem',
                }}
              >
                #{youEntry.rank} · {youEntry.score} pts ({youEntry.readinessTier})
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="portal-toolbar">
        <div className="portal-pill-row" role="group" aria-label="Filter leaderboard by track">
          <button
            type="button"
            className={`portal-filter-pill ${selectedTrack === 'All' ? 'is-active' : ''}`}
            onClick={() => setSelectedTrack('All')}
          >
            All Tracks ({mergedRows.length})
          </button>
          {PORTAL_TRACKS.map((track) => (
            <button
              key={track}
              type="button"
              className={`portal-filter-pill ${selectedTrack === track ? 'is-active' : ''}`}
              onClick={() => setSelectedTrack(track)}
            >
              {track}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: '220px', flex: '0 1 280px' }}>
          <Search
            size={15}
            color="#94a3b8"
            style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="search"
            className="portal-input"
            aria-label="Search cohort leaderboard"
            placeholder="Search name, handle, cohort..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.25rem', paddingTop: '0.52rem', paddingBottom: '0.52rem' }}
          />
        </div>
      </div>

      <div className="portal-table-scroll">
        <table className="portal-ledger-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Track</th>
              {SORT_FIELDS.map((field) => (
                <th key={field.key}>
                  <button
                    type="button"
                    className={`portal-sort-btn ${sortBy === field.key ? 'is-sorted' : ''}`}
                    onClick={() => handleSort(field.key)}
                  >
                    <span>{field.label}</span>
                    <ArrowDownUp size={12} />
                  </button>
                </th>
              ))}
              <th>Readiness Tier</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', color: '#94a3b8', padding: '2rem' }}>
                  No cohort entries match your current filter.
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className={row.isCurrentUser ? 'portal-ledger-row--you' : ''}
                  data-testid={row.isCurrentUser ? 'leaderboard-row-you' : undefined}
                >
                  <td>
                    <span
                      className={`portal-rank-num ${row.rank <= 3 || row.isCurrentUser ? 'portal-rank-num--top' : ''}`}
                    >
                      #{String(row.rank).padStart(2, '0')}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <strong style={{ color: 'var(--sp-white)' }}>{row.name}</strong>
                      {row.isCurrentUser && (
                        <span className="portal-mono-tag" style={{ padding: '0.15rem 0.45rem' }}>
                          YOU
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--sp-font-mono)',
                        fontSize: '0.74rem',
                        color: '#94a3b8',
                        marginTop: '0.15rem',
                      }}
                    >
                      {row.handle} · {row.cohort}
                    </div>
                  </td>
                  <td>
                    <span className="portal-mono-tag portal-mono-tag--neutral">{row.track}</span>
                  </td>
                  <td>
                    <strong style={{ fontFamily: 'var(--sp-font-mono)', color: row.isCurrentUser ? 'var(--sp-cyan)' : 'var(--sp-white)' }}>
                      {row.score}
                    </strong>
                  </td>
                  <td style={{ fontFamily: 'var(--sp-font-mono)' }}>{row.labsCompleted} / 3</td>
                  <td style={{ fontFamily: 'var(--sp-font-mono)' }}>{row.questionsPracticed} / 15</td>
                  <td style={{ fontFamily: 'var(--sp-font-mono)' }}>{row.streakDays}d</td>
                  <td>
                    <span
                      className={`portal-mono-tag ${
                        row.readinessTier === 'Principal-Ready' || row.readinessTier === 'Offer-Ready'
                          ? 'portal-mono-tag--emerald'
                          : row.readinessTier === 'Interview-Ready'
                            ? ''
                            : 'portal-mono-tag--neutral'
                      }`}
                    >
                      {row.readinessTier}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
