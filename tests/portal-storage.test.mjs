import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CRACK_PLAN_PHASES,
  INITIAL_K8S_CLUSTER_STATE,
  INTERVIEW_QUESTIONS,
  K8S_LAB_SCENARIOS,
  LEADERBOARD_STUDENTS,
  PORTAL_TRACKS,
  runSimulatedKubectl,
} from '../src/data/studentPortalData.js';
import {
  STORAGE_KEYS,
  buildMergedLeaderboard,
  computeCrackPlanReadiness,
  computeStudentScore,
  defaultProgress,
  executeK8sCommand,
  hydratePortalState,
  loginStudent,
  signOutStudent,
  signUpStudent,
  toggleBookmarkedQuestion,
  togglePlanMilestone,
  togglePracticedQuestion,
} from '../src/utils/portalStorage.js';

function createMemoryStorage(initialEntries = {}) {
  const store = new Map(Object.entries(initialEntries));
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
    dump() {
      return Object.fromEntries(store.entries());
    },
  };
}

test('studentPortalData exports expected datasets and valid cross-references', () => {
  assert.deepEqual(PORTAL_TRACKS, ['DevOps & Cloud', 'Kubernetes & SRE', 'AI & MLOps']);
  assert.equal(LEADERBOARD_STUDENTS.length, 12);
  assert.equal(INTERVIEW_QUESTIONS.length, 15);
  assert.equal(CRACK_PLAN_PHASES.length, 4);
  assert.equal(K8S_LAB_SCENARIOS.length, 3);

  const totalMilestones = CRACK_PLAN_PHASES.reduce(
    (count, phase) => count + phase.milestones.length,
    0,
  );
  assert.equal(totalMilestones, 16);

  const questionIds = new Set(INTERVIEW_QUESTIONS.map((q) => q.id));
  for (const phase of CRACK_PLAN_PHASES) {
    assert.equal(phase.milestones.length, 4);
    for (const milestone of phase.milestones) {
      assert.ok(milestone.linkedQuestionIds.length > 0);
      for (const qId of milestone.linkedQuestionIds) {
        assert.ok(questionIds.has(qId), `Missing linked question id: ${qId}`);
      }
    }
  }

  for (const q of INTERVIEW_QUESTIONS) {
    assert.ok(Array.isArray(q.evaluationPoints) && q.evaluationPoints.length >= 3);
    assert.ok(typeof q.referenceAnswer === 'string' && q.referenceAnswer.length > 40);
  }
});

test('hydratePortalState starts without demo users and never auto-logs in', () => {
  const storage = createMemoryStorage();
  const state = hydratePortalState(storage);

  assert.equal(state.hydrated, true);
  assert.equal(state.currentUser, null);
  assert.deepEqual(state.progress, defaultProgress());
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEYS.USERS)), []);
  assert.equal(loginStudent('nobody@example.com', 'invalid-password', storage).ok, false);

  const emptyUsersStorage = createMemoryStorage({ [STORAGE_KEYS.USERS]: '[]' });
  hydratePortalState(emptyUsersStorage);
  assert.equal(emptyUsersStorage.getItem(STORAGE_KEYS.USERS), '[]');
});

test('signUpStudent validates name, email, password, and rejects duplicate emails', () => {
  const storage = createMemoryStorage();

  const blankName = signUpStudent(
    { name: '   ', email: 'a@example.com', password: 'password1', track: 'DevOps & Cloud' },
    storage,
  );
  assert.equal(blankName.ok, false);
  assert.match(blankName.error, /name/i);

  const shortName = signUpStudent(
    { name: 'A', email: 'a@example.com', password: 'password1', track: 'DevOps & Cloud' },
    storage,
  );
  assert.equal(shortName.ok, false);

  const badEmail = signUpStudent(
    { name: 'Riya Sharma', email: 'not-an-email', password: 'password1', track: 'DevOps & Cloud' },
    storage,
  );
  assert.equal(badEmail.ok, false);
  assert.match(badEmail.error, /email/i);

  const shortPassword = signUpStudent(
    { name: 'Riya Sharma', email: 'riya@example.com', password: '123', track: 'DevOps & Cloud' },
    storage,
  );
  assert.equal(shortPassword.ok, false);
  assert.match(shortPassword.error, /4 characters/i);

  const valid = signUpStudent(
    {
      name: '  Riya Sharma  ',
      email: 'Riya@Example.COM',
      password: 'secret-pass',
      track: 'Kubernetes & SRE',
    },
    storage,
  );
  assert.equal(valid.ok, true);
  assert.equal(valid.user.name, 'Riya Sharma');
  assert.equal(valid.user.email, 'riya@example.com');
  assert.equal(valid.progress.k8sLab.activated, false);

  // Duplicate email (case-insensitive)
  const duplicate = signUpStudent(
    {
      name: 'Another Riya',
      email: 'riya@example.com',
      password: 'other-password',
      track: 'AI & MLOps',
    },
    storage,
  );
  assert.equal(duplicate.ok, false);
  assert.equal(duplicate.error, 'An account with this email already exists. Please sign in.');
});

test('loginStudent validation, signOutStudent, and re-login persistence work end-to-end', () => {
  const storage = createMemoryStorage();

  const signup = signUpStudent(
    {
      name: 'Karan Patel',
      email: 'karan@example.com',
      password: 'devops-password',
      track: 'DevOps & Cloud',
    },
    storage,
  );
  assert.equal(signup.ok, true);
  const userId = signup.user.id;

  // Toggle milestones, practice/bookmark questions, and run commands
  togglePlanMilestone(userId, 'm1-linux-proc', storage);
  togglePlanMilestone(userId, 'm2-k8s-lifecycle', storage);
  togglePracticedQuestion(userId, 'q-aws-eks-502', storage);
  toggleBookmarkedQuestion(userId, 'q-flipkart-argocd', storage);

  const cmdRes = executeK8sCommand(userId, 'kubectl apply -f fix-checkout-env.yaml', storage);
  assert.deepEqual(cmdRes.progress.k8sLab.completedLabIds, ['lab-crashloop']);

  // Sign out clears session ONLY, preserves users and progress
  signOutStudent(storage);
  assert.equal(storage.getItem(STORAGE_KEYS.SESSION), null);
  const afterLogout = hydratePortalState(storage);
  assert.equal(afterLogout.currentUser, null);
  assert.deepEqual(afterLogout.progress, defaultProgress());

  // Bad password fails without creating a session
  const badLogin = loginStudent('karan@example.com', 'wrong-pass', storage);
  assert.equal(badLogin.ok, false);
  assert.equal(badLogin.error, 'Invalid email or password.');
  assert.equal(storage.getItem(STORAGE_KEYS.SESSION), null);

  // Valid re-login restores all progress and K8s lab activation
  const goodLogin = loginStudent('KARAN@example.com', 'devops-password', storage);
  assert.equal(goodLogin.ok, true);
  assert.equal(goodLogin.user.name, 'Karan Patel');
  assert.deepEqual(goodLogin.progress.completedPlanIds, ['m1-linux-proc', 'm2-k8s-lifecycle']);
  assert.deepEqual(goodLogin.progress.practicedQuestionIds, ['q-aws-eks-502']);
  assert.deepEqual(goodLogin.progress.bookmarkedQuestionIds, ['q-flipkart-argocd']);
  assert.equal(goodLogin.progress.k8sLab.activated, false);
  assert.deepEqual(goodLogin.progress.k8sLab.completedLabIds, ['lab-crashloop']);
  assert.equal(goodLogin.progress.k8sLab.commandHistory.length, 1);
});

test('multi-user isolation keeps progress and K8s activation completely separate', () => {
  const storage = createMemoryStorage();

  const userA = signUpStudent(
    { name: 'User Alpha', email: 'alpha@example.com', password: 'pass-a', track: 'DevOps & Cloud' },
    storage,
  );
  togglePlanMilestone(userA.user.id, 'm1-linux-proc', storage);
  togglePracticedQuestion(userA.user.id, 'q-aws-eks-502', storage);
  executeK8sCommand(userA.user.id, 'kubectl scale deployment/payment-worker --replicas=3', storage);

  signOutStudent(storage);

  const userB = signUpStudent(
    { name: 'User Beta', email: 'beta@example.com', password: 'pass-b', track: 'AI & MLOps' },
    storage,
  );
  assert.equal(userB.ok, true);
  assert.deepEqual(userB.progress.completedPlanIds, []);
  assert.deepEqual(userB.progress.practicedQuestionIds, []);
  assert.equal(userB.progress.k8sLab.activated, false);
  assert.deepEqual(userB.progress.k8sLab.completedLabIds, []);

  // Re-verify User A still retains all their progress
  signOutStudent(storage);
  const reloginA = loginStudent('alpha@example.com', 'pass-a', storage);
  assert.equal(reloginA.ok, true);
  assert.equal(reloginA.progress.k8sLab.activated, false);
  assert.deepEqual(reloginA.progress.completedPlanIds, ['m1-linux-proc']);
  assert.deepEqual(reloginA.progress.k8sLab.completedLabIds, ['lab-scale']);
});

test('corrupt JSON recovery, partial progress merge, stale session eviction, and throwing storage', () => {
  const corruptStorage = createMemoryStorage({
    [STORAGE_KEYS.USERS]: '{broken-json',
    [STORAGE_KEYS.SESSION]: '{"userId": "missing_user", "email": "ghost@example.com"}',
    [STORAGE_KEYS.PROGRESS]: 'not-an-object',
  });

  const recovered = hydratePortalState(corruptStorage);
  assert.equal(recovered.hydrated, true);
  assert.equal(recovered.currentUser, null);
  assert.deepEqual(recovered.progress, defaultProgress());

  // Stale session eviction removes session when userId is not in users list
  const staleSessionStorage = createMemoryStorage({
    [STORAGE_KEYS.USERS]: JSON.stringify([
      {
        id: 'stu_real',
        name: 'Real Student',
        email: 'real@example.com',
        passwordHash: 'hash',
        track: 'DevOps & Cloud',
      },
    ]),
    [STORAGE_KEYS.SESSION]: JSON.stringify({
      userId: 'stu_deleted',
      email: 'deleted@example.com',
    }),
  });
  const afterStale = hydratePortalState(staleSessionStorage);
  assert.equal(afterStale.currentUser, null);
  assert.equal(staleSessionStorage.getItem(STORAGE_KEYS.SESSION), null);

  // Partial progress normalization merges missing fields cleanly
  const partialStorage = createMemoryStorage({
    [STORAGE_KEYS.USERS]: JSON.stringify([
      {
        id: 'stu_partial',
        name: 'Partial User',
        email: 'partial@example.com',
        passwordHash: 'hash',
        track: 'Kubernetes & SRE',
      },
    ]),
    [STORAGE_KEYS.SESSION]: JSON.stringify({
      userId: 'stu_partial',
      email: 'partial@example.com',
    }),
    [STORAGE_KEYS.PROGRESS]: JSON.stringify({
      stu_partial: {
        completedPlanIds: ['m1-linux-proc', 'm1-linux-proc', 123],
      },
    }),
  });
  const hydratedPartial = hydratePortalState(partialStorage);
  assert.equal(hydratedPartial.currentUser.id, 'stu_partial');
  assert.deepEqual(hydratedPartial.progress.completedPlanIds, ['m1-linux-proc']);
  assert.deepEqual(hydratedPartial.progress.practicedQuestionIds, []);
  assert.equal(hydratedPartial.progress.k8sLab.activated, false);
  assert.equal(hydratedPartial.progress.k8sLab.amountUsd, 20);

  // Throwing storage never crashes
  const brokenStorage = {
    getItem() {
      throw new Error('SecurityError');
    },
    setItem() {
      throw new Error('QuotaExceededError');
    },
    removeItem() {
      throw new Error('SecurityError');
    },
  };
  const safeState = hydratePortalState(brokenStorage);
  assert.equal(safeState.hydrated, true);
  assert.equal(safeState.currentUser, null);
});

test('deduplication of IDs and 50-entry command history FIFO cap + clear', () => {
  const storage = createMemoryStorage();
  const signup = signUpStudent(
    { name: 'History Tester', email: 'history@example.com', password: 'pass1234' },
    storage,
  );
  const userId = signup.user.id;

  // Manually inject duplicate IDs into storage and verify toggle cleans them up
  const map = JSON.parse(storage.getItem(STORAGE_KEYS.PROGRESS));
  map[userId].completedPlanIds = ['m1-linux-proc', 'm1-linux-proc'];
  map[userId].practicedQuestionIds = ['q-aws-eks-502', 'q-aws-eks-502'];
  storage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(map));

  const toggledOff = togglePlanMilestone(userId, 'm1-linux-proc', storage);
  assert.deepEqual(toggledOff.completedPlanIds, []);

  // Re-running same K8s fix command never duplicates completedLabIds
  executeK8sCommand(userId, 'kubectl apply -f fix-checkout-env.yaml', storage);
  const secondRun = executeK8sCommand(userId, 'kubectl apply -f fix-checkout-env.yaml', storage);
  assert.deepEqual(secondRun.progress.k8sLab.completedLabIds, ['lab-crashloop']);

  // Run 60 commands and verify commandHistory caps at 50 FIFO entries
  for (let i = 1; i <= 60; i += 1) {
    executeK8sCommand(userId, `kubectl get pods #${i}`, storage);
  }
  const latest = hydratePortalState(storage).progress;
  assert.equal(latest.k8sLab.commandHistory.length, 50);
  assert.equal(latest.k8sLab.commandHistory[0].cmd, 'kubectl get pods #11');
  assert.equal(latest.k8sLab.commandHistory[49].cmd, 'kubectl get pods #60');

  // clear wipes commandHistory while preserving completedLabIds
  const cleared = executeK8sCommand(userId, 'clear', storage);
  assert.equal(cleared.result.cleared, true);
  assert.deepEqual(cleared.progress.k8sLab.commandHistory, []);
  assert.deepEqual(cleared.progress.k8sLab.completedLabIds, ['lab-crashloop']);
});

test('runSimulatedKubectl is pure, handles all commands, and solves all 3 labs', () => {
  const snapshot = structuredClone(INITIAL_K8S_CLUSTER_STATE);

  const helpRes = runSimulatedKubectl('help', snapshot);
  assert.match(helpRes.output, /kubectl get nodes/);

  const nodesRes = runSimulatedKubectl('kubectl get nodes', snapshot);
  assert.match(nodesRes.output, /control-plane-01/);
  assert.match(nodesRes.output, /worker-spot-01/);

  const podsAllRes = runSimulatedKubectl('kubectl get pods -A', snapshot);
  assert.match(podsAllRes.output, /kube-system/);
  assert.match(podsAllRes.output, /CrashLoopBackOff/);

  const describeRes = runSimulatedKubectl('kubectl describe pod checkout-api', snapshot);
  assert.match(describeRes.output, /CrashLoopBackOff/);

  const logsRes = runSimulatedKubectl('kubectl logs checkout-api', snapshot);
  assert.match(logsRes.output, /DB_POOL_URL/);

  const topRes = runSimulatedKubectl('kubectl top pods', snapshot);
  assert.match(topRes.output, /ml-inference-worker/);

  const unknownRes = runSimulatedKubectl('kubectl delete namespace production', snapshot);
  assert.match(unknownRes.output, /Unsupported sandbox command/);

  // Solve Lab 1, Lab 2, Lab 3 sequentially without mutating snapshot
  const fix1 = runSimulatedKubectl('kubectl apply -f fix-checkout-env.yaml', snapshot);
  assert.deepEqual(fix1.completedLabIds, ['lab-crashloop']);
  assert.equal(fix1.newlyCompletedLabId, 'lab-crashloop');

  const fix2 = runSimulatedKubectl(
    'kubectl scale deployment/payment-worker --replicas=3',
    fix1.nextState,
  );
  assert.deepEqual(fix2.completedLabIds, ['lab-crashloop', 'lab-scale']);

  const fix3 = runSimulatedKubectl('kubectl apply -f fix-memory-limits.yaml', fix2.nextState);
  assert.deepEqual(fix3.completedLabIds, ['lab-crashloop', 'lab-scale', 'lab-oom']);

  const finalPods = runSimulatedKubectl('kubectl get pods', fix3.nextState);
  assert.doesNotMatch(finalPods.output, /CrashLoopBackOff/);
  assert.doesNotMatch(finalPods.output, /OOMKilled/);
  assert.match(finalPods.output, /payment-worker-6c8b7f5d4-m7k4w/);

  // Input snapshot remained untouched
  assert.deepEqual(snapshot, INITIAL_K8S_CLUSTER_STATE);
});

test('score, readiness percentage, and merged leaderboard calculations are deterministic', () => {
  const storage = createMemoryStorage();
  const signup = signUpStudent(
    { name: 'Meera Dev', email: 'meera.dev@example.com', password: 'pass1234', track: 'AI & MLOps' },
    storage,
  );
  const user = signup.user;

  // Baseline: 400
  assert.equal(computeStudentScore(signup.progress), 400);

  // Add 4 plan milestones (+180), 2 practiced questions (+70), and 2 labs (+160) => 810
  togglePlanMilestone(user.id, 'm1-linux-proc', storage);
  togglePlanMilestone(user.id, 'm1-tcp-ephemeral', storage);
  togglePlanMilestone(user.id, 'm1-vpc-iam', storage);
  togglePlanMilestone(user.id, 'm1-cloud-ha', storage);
  togglePracticedQuestion(user.id, 'q-aws-eks-502', storage);
  togglePracticedQuestion(user.id, 'q-gcp-gke-oom', storage);
  executeK8sCommand(user.id, 'kubectl apply -f fix-checkout-env.yaml', storage);
  const { progress } = executeK8sCommand(
    user.id,
    'kubectl scale deployment/payment-worker --replicas=3',
    storage,
  );

  assert.equal(computeStudentScore(progress), 810);

  const readiness = computeCrackPlanReadiness(progress);
  assert.equal(readiness.completedCount, 4);
  assert.equal(readiness.totalMilestones, 16);
  assert.equal(readiness.readinessPct, 25);
  assert.equal(readiness.practicedCount, 2);
  assert.equal(readiness.totalQuestions, 15);
  assert.equal(readiness.byPhase['phase-1'].pct, 100);
  assert.equal(readiness.byPhase['phase-2'].pct, 0);

  const leaderboard = buildMergedLeaderboard(user, progress);
  assert.equal(leaderboard.length, 13);
  const youRow = leaderboard.find((row) => row.isCurrentUser);
  assert.ok(youRow);
  assert.equal(youRow.score, 810);
  assert.equal(youRow.handle, '@you');
  assert.equal(youRow.rank, 10);
  assert.equal(leaderboard[0].rank, 1);
  assert.equal(leaderboard[12].rank, 13);
});
