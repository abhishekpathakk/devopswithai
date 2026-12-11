import {
  CRACK_PLAN_PHASES,
  INTERVIEW_QUESTIONS,
  K8S_LAB_SCENARIOS,
  LEADERBOARD_STUDENTS,
  PORTAL_TRACKS,
  runSimulatedKubectl,
} from '../data/studentPortalData.js';

export const STORAGE_KEYS = {
  USERS: 'dwai_portal_users_v1',
  SESSION: 'dwai_portal_session_v1',
  PROGRESS: 'dwai_portal_progress_v1',
};

const MAX_COMMAND_HISTORY = 50;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOTAL_PLAN_MILESTONES = CRACK_PLAN_PHASES.reduce(
  (sum, phase) => sum + phase.milestones.length,
  0,
);
const TOTAL_LAB_SCENARIOS = K8S_LAB_SCENARIOS.length;

function fnv1a32(input, seed = 0x811c9dc5) {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

export function hashPassword(password) {
  const raw = String(password ?? '');
  const partA = fnv1a32(`dwai_salt_a:${raw}`, 0x811c9dc5);
  const partB = fnv1a32(`dwai_salt_b:${raw.split('').reverse().join('')}`, 0x9e3779b1);
  return `dwai_v1_${partA}${partB}`;
}

function resolveStorage(customStorage) {
  if (customStorage && typeof customStorage.getItem === 'function') {
    return customStorage;
  }
  if (typeof window !== 'undefined') {
    try {
      if (window.localStorage && typeof window.localStorage.getItem === 'function') {
        return window.localStorage;
      }
    } catch {
      return null;
    }
  }
  return null;
}

function safeGetItem(storage, key) {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(storage, key, value) {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemoveItem(storage, key) {
  if (!storage) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function dedupeStringIds(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        out.push(trimmed);
      }
    }
  }
  return out;
}

function sanitizeCommandHistory(history) {
  if (!Array.isArray(history)) return [];
  const clean = [];
  for (const entry of history) {
    if (isPlainObject(entry) && typeof entry.cmd === 'string') {
      clean.push({
        cmd: entry.cmd,
        output: typeof entry.output === 'string' ? entry.output : '',
        ts: typeof entry.ts === 'string' ? entry.ts : new Date().toISOString(),
      });
    }
  }
  return clean.slice(-MAX_COMMAND_HISTORY);
}

function isValidUserRecord(user) {
  return (
    isPlainObject(user) &&
    typeof user.id === 'string' &&
    user.id.trim().length > 0 &&
    typeof user.name === 'string' &&
    user.name.trim().length >= 2 &&
    typeof user.email === 'string' &&
    user.email.trim().length > 0 &&
    typeof user.passwordHash === 'string' &&
    user.passwordHash.length > 0
  );
}

function sanitizePublicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    track: PORTAL_TRACKS.includes(user.track) ? user.track : PORTAL_TRACKS[0],
    targetRole: typeof user.targetRole === 'string' && user.targetRole.trim()
      ? user.targetRole.trim()
      : 'DevOps / SRE Engineer',
    createdAt: typeof user.createdAt === 'string' ? user.createdAt : new Date().toISOString(),
  };
}

export function defaultProgress() {
  return {
    completedPlanIds: [],
    practicedQuestionIds: [],
    bookmarkedQuestionIds: [],
    k8sLab: {
      activated: false,
      activatedAt: null,
      receiptId: null,
      amountUsd: 20,
      completedLabIds: [],
      commandHistory: [],
    },
    updatedAt: null,
  };
}

export function normalizeProgress(rawProgress) {
  const base = defaultProgress();
  if (!isPlainObject(rawProgress)) return base;

  const rawK8s = isPlainObject(rawProgress.k8sLab) ? rawProgress.k8sLab : {};

  return {
    completedPlanIds: dedupeStringIds(rawProgress.completedPlanIds),
    practicedQuestionIds: dedupeStringIds(rawProgress.practicedQuestionIds),
    bookmarkedQuestionIds: dedupeStringIds(rawProgress.bookmarkedQuestionIds),
    k8sLab: {
      activated: false,
      activatedAt: null,
      receiptId: null,
      amountUsd: 20,
      completedLabIds: dedupeStringIds(rawK8s.completedLabIds),
      commandHistory: sanitizeCommandHistory(rawK8s.commandHistory),
    },
    updatedAt: typeof rawProgress.updatedAt === 'string' ? rawProgress.updatedAt : null,
  };
}

function readUsers(customStorage) {
  const storage = resolveStorage(customStorage);
  if (!storage) return [];

  const raw = safeGetItem(storage, STORAGE_KEYS.USERS);
  if (raw === null || raw === undefined) {
    safeSetItem(storage, STORAGE_KEYS.USERS, '[]');
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const users = parsed.filter(isValidUserRecord)
      .filter((user) => user.id !== 'stu_demo_01');
    if (users.length !== parsed.length) safeSetItem(storage, STORAGE_KEYS.USERS, JSON.stringify(users));
    return users;
  } catch {
    return [];
  }
}

function writeUsers(users, customStorage) {
  const storage = resolveStorage(customStorage);
  return safeSetItem(storage, STORAGE_KEYS.USERS, JSON.stringify(users));
}

function readSession(customStorage) {
  const storage = resolveStorage(customStorage);
  const raw = safeGetItem(storage, STORAGE_KEYS.SESSION);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (
      isPlainObject(parsed) &&
      typeof parsed.userId === 'string' &&
      parsed.userId.trim() &&
      typeof parsed.email === 'string' &&
      parsed.email.trim()
    ) {
      return {
        userId: parsed.userId,
        email: parsed.email.trim().toLowerCase(),
        loggedInAt:
          typeof parsed.loggedInAt === 'string' ? parsed.loggedInAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writeSession(user, customStorage) {
  const storage = resolveStorage(customStorage);
  const session = {
    userId: user.id,
    email: user.email,
    loggedInAt: new Date().toISOString(),
  };
  safeSetItem(storage, STORAGE_KEYS.SESSION, JSON.stringify(session));
  return session;
}

function readProgressMap(customStorage) {
  const storage = resolveStorage(customStorage);
  const raw = safeGetItem(storage, STORAGE_KEYS.PROGRESS);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw);
    return isPlainObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function writeProgressMap(progressMap, customStorage) {
  const storage = resolveStorage(customStorage);
  return safeSetItem(storage, STORAGE_KEYS.PROGRESS, JSON.stringify(progressMap));
}

function readUserProgress(userId, customStorage) {
  if (!userId) return defaultProgress();
  const map = readProgressMap(customStorage);
  return normalizeProgress(map[userId]);
}

function notifyPortalStateChange() {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event('dwai-portal-change'));
  }
}

function saveUserProgress(userId, nextProgress, customStorage) {
  if (!userId) return normalizeProgress(nextProgress);
  const map = readProgressMap(customStorage);
  const normalized = {
    ...normalizeProgress(nextProgress),
    updatedAt: new Date().toISOString(),
  };
  map[userId] = normalized;
  writeProgressMap(map, customStorage);
  notifyPortalStateChange();
  return normalized;
}

export function hydratePortalState(customStorage) {
  const storage = resolveStorage(customStorage);
  const users = readUsers(storage);
  const session = readSession(storage);

  if (!session) {
    return {
      hydrated: true,
      currentUser: null,
      progress: defaultProgress(),
    };
  }

  const matchedUser = users.find((u) => u.id === session.userId);
  if (!matchedUser) {
    safeRemoveItem(storage, STORAGE_KEYS.SESSION);
    return {
      hydrated: true,
      currentUser: null,
      progress: defaultProgress(),
    };
  }

  return {
    hydrated: true,
    currentUser: sanitizePublicUser(matchedUser),
    progress: readUserProgress(matchedUser.id, storage),
  };
}

export function signUpStudent(payload, customStorage) {
  const storage = resolveStorage(customStorage);
  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const password = typeof payload?.password === 'string' ? payload.password : '';
  const track = PORTAL_TRACKS.includes(payload?.track) ? payload.track : PORTAL_TRACKS[0];
  const targetRole =
    typeof payload?.targetRole === 'string' && payload.targetRole.trim()
      ? payload.targetRole.trim()
      : 'DevOps / SRE Engineer';

  if (name.length < 2) {
    return {
      ok: false,
      error: 'Please enter your full name (at least 2 characters).',
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      error: 'Please enter a valid email address.',
    };
  }

  if (password.length < 4) {
    return {
      ok: false,
      error: 'Password must be at least 4 characters.',
    };
  }

  const users = readUsers(storage);
  const duplicate = users.some((u) => u.email.trim().toLowerCase() === email);
  if (duplicate) {
    return {
      ok: false,
      error: 'An account with this email already exists. Please sign in.',
    };
  }

  const now = new Date().toISOString();
  const rand = Math.random().toString(36).slice(2, 8);
  const newUser = {
    id: `stu_${Date.now()}_${rand}`,
    name,
    email,
    passwordHash: hashPassword(password),
    track,
    targetRole,
    createdAt: now,
  };

  writeUsers([...users, newUser], storage);
  const initialProgress = saveUserProgress(newUser.id, defaultProgress(), storage);
  writeSession(newUser, storage);

  return {
    ok: true,
    user: sanitizePublicUser(newUser),
    progress: initialProgress,
  };
}

export function loginStudent(emailInput, passwordInput, customStorage) {
  const storage = resolveStorage(customStorage);
  const email = typeof emailInput === 'string' ? emailInput.trim().toLowerCase() : '';
  const password = typeof passwordInput === 'string' ? passwordInput : '';

  if (!EMAIL_REGEX.test(email) || password.length === 0) {
    return {
      ok: false,
      error: 'Invalid email or password.',
    };
  }

  const users = readUsers(storage);
  const matchedUser = users.find(
    (u) => u.email.trim().toLowerCase() === email && u.passwordHash === hashPassword(password),
  );

  if (!matchedUser) {
    return {
      ok: false,
      error: 'Invalid email or password.',
    };
  }

  writeSession(matchedUser, storage);
  const progress = readUserProgress(matchedUser.id, storage);
  notifyPortalStateChange();

  return {
    ok: true,
    user: sanitizePublicUser(matchedUser),
    progress,
  };
}

export function signOutStudent(customStorage) {
  const storage = resolveStorage(customStorage);
  safeRemoveItem(storage, STORAGE_KEYS.SESSION);
  notifyPortalStateChange();
  return {
    ok: true,
    currentUser: null,
    progress: defaultProgress(),
  };
}

function toggleIdInArray(list, targetId) {
  const clean = dedupeStringIds(list);
  const id = typeof targetId === 'string' ? targetId.trim() : '';
  if (!id) return clean;
  if (clean.includes(id)) {
    return clean.filter((item) => item !== id);
  }
  return [...clean, id];
}

export function togglePlanMilestone(userId, milestoneId, customStorage) {
  const storage = resolveStorage(customStorage);
  const current = readUserProgress(userId, storage);
  if (!userId || !milestoneId) return current;

  const next = {
    ...current,
    completedPlanIds: toggleIdInArray(current.completedPlanIds, milestoneId),
  };
  return saveUserProgress(userId, next, storage);
}

export function togglePracticedQuestion(userId, questionId, customStorage) {
  const storage = resolveStorage(customStorage);
  const current = readUserProgress(userId, storage);
  if (!userId || !questionId) return current;

  const next = {
    ...current,
    practicedQuestionIds: toggleIdInArray(current.practicedQuestionIds, questionId),
  };
  return saveUserProgress(userId, next, storage);
}

export function toggleBookmarkedQuestion(userId, questionId, customStorage) {
  const storage = resolveStorage(customStorage);
  const current = readUserProgress(userId, storage);
  if (!userId || !questionId) return current;

  const next = {
    ...current,
    bookmarkedQuestionIds: toggleIdInArray(current.bookmarkedQuestionIds, questionId),
  };
  return saveUserProgress(userId, next, storage);
}

export function executeK8sCommand(userId, cmd, customStorage) {
  const storage = resolveStorage(customStorage);
  const current = readUserProgress(userId, storage);
  const result = runSimulatedKubectl(cmd, {
    completedLabIds: current.k8sLab.completedLabIds,
  });

  if (!userId) {
    return {
      progress: current,
      result,
    };
  }

  const nextHistory = result.cleared
    ? []
    : [
        ...current.k8sLab.commandHistory,
        {
          cmd: String(cmd || '').trim(),
          output: result.output,
          ts: new Date().toISOString(),
        },
      ].slice(-MAX_COMMAND_HISTORY);

  const next = {
    ...current,
    k8sLab: {
      ...current.k8sLab,
      completedLabIds: dedupeStringIds(result.completedLabIds),
      commandHistory: nextHistory,
    },
  };

  const saved = saveUserProgress(userId, next, storage);
  return {
    progress: saved,
    result,
  };
}

export function computeStudentScore(progress) {
  const normalized = normalizeProgress(progress);
  return (
    400 +
    normalized.completedPlanIds.length * 45 +
    normalized.practicedQuestionIds.length * 35 +
    (normalized.k8sLab.activated ? 120 : 0) +
    normalized.k8sLab.completedLabIds.length * 80
  );
}

export function computeCrackPlanReadiness(progress) {
  const normalized = normalizeProgress(progress);
  const completedSet = new Set(normalized.completedPlanIds);
  const validMilestoneIds = new Set(
    CRACK_PLAN_PHASES.flatMap((phase) => phase.milestones.map((m) => m.id)),
  );
  const completedCount = normalized.completedPlanIds.filter((id) =>
    validMilestoneIds.has(id),
  ).length;
  const totalMilestones = TOTAL_PLAN_MILESTONES;
  const readinessPct =
    totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;

  const byPhase = {};
  for (const phase of CRACK_PLAN_PHASES) {
    const phaseTotal = phase.milestones.length;
    const phaseCompleted = phase.milestones.filter((m) => completedSet.has(m.id)).length;
    byPhase[phase.id] = {
      completed: phaseCompleted,
      total: phaseTotal,
      pct: phaseTotal > 0 ? Math.round((phaseCompleted / phaseTotal) * 100) : 0,
    };
  }

  return {
    completedCount,
    totalMilestones,
    readinessPct,
    practicedCount: normalized.practicedQuestionIds.length,
    totalQuestions: INTERVIEW_QUESTIONS.length,
    labsCompletedCount: normalized.k8sLab.completedLabIds.length,
    totalLabs: TOTAL_LAB_SCENARIOS,
    byPhase,
  };
}

function getTierForScore(score) {
  if (score >= 1350) return 'Principal-Ready';
  if (score >= 1150) return 'Offer-Ready';
  if (score >= 900) return 'Interview-Ready';
  if (score >= 650) return 'Sprint-Active';
  return 'Onboarding';
}

export function buildMergedLeaderboard(user, progress) {
  const baseRows = LEADERBOARD_STUDENTS.map((student) => ({
    ...student,
    isCurrentUser: false,
  }));

  if (user && typeof user.id === 'string') {
    const normalized = normalizeProgress(progress);
    const score = computeStudentScore(normalized);
    baseRows.push({
      id: user.id,
      name: user.name,
      handle: '@you',
      cohort: 'Live Sandbox',
      track: PORTAL_TRACKS.includes(user.track) ? user.track : PORTAL_TRACKS[0],
      score,
      labsCompleted: normalized.k8sLab.completedLabIds.length,
      questionsPracticed: normalized.practicedQuestionIds.length,
      streakDays: Math.max(
        1,
        normalized.completedPlanIds.length + normalized.practicedQuestionIds.length,
      ),
      readinessTier: getTierForScore(score),
      isCurrentUser: true,
    });
  }

  baseRows.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.labsCompleted !== a.labsCompleted) return b.labsCompleted - a.labsCompleted;
    if (a.isCurrentUser !== b.isCurrentUser) return a.isCurrentUser ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return baseRows.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }));
}
