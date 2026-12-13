import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const APP_ID = 'ddyd5lw40rjro';
const BRANCH = 'main';
const ZIP_PATH = '/tmp/amplify-dist.zip';
const DIST_DIR = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

execSync(`cd "${DIST_DIR}" && zip -qr "${ZIP_PATH}" .`, { stdio: 'inherit' });

const dep = JSON.parse(
  execSync(`aws amplify create-deployment --app-id ${APP_ID} --branch-name ${BRANCH} --output json`, {
    encoding: 'utf8',
  }),
);

execSync(`curl -sS -X PUT -T "${ZIP_PATH}" "${dep.zipUploadUrl}"`, { stdio: 'inherit' });

execSync(
  `aws amplify start-deployment --app-id ${APP_ID} --branch-name ${BRANCH} --job-id "${dep.jobId}" --output json`,
  { stdio: 'inherit' },
);

console.log(`Started Amplify job ${dep.jobId}. Polling for completion...`);

for (let i = 0; i < 24; i += 1) {
  await new Promise((r) => setTimeout(r, 5000));
  const job = JSON.parse(
    execSync(
      `aws amplify get-job --app-id ${APP_ID} --branch-name ${BRANCH} --job-id "${dep.jobId}" --output json`,
      { encoding: 'utf8' },
    ),
  );
  const status = job?.job?.summary?.status;
  console.log(`[Amplify job ${dep.jobId}] status=${status}`);
  if (status === 'SUCCEED') {
    process.exit(0);
  }
  if (status === 'FAILED' || status === 'CANCELLED') {
    process.exit(1);
  }
}

console.error(`Timed out waiting for Amplify job ${dep.jobId}`);
process.exit(1);
