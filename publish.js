require('dotenv').config();

const { execSync } = require('child_process');

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN is not set in the environment variables.');
  process.exit(1);
}

execSync('electron-builder --win --x64 --publish=always', {
  stdio: 'inherit',
  env: { ...process.env, GH_TOKEN: token },
});
