require('events').EventEmitter.defaultMaxListeners = 20;

const { spawn } = require('child_process');
const nextDev = spawn('npx', ['next', 'dev'], {
  stdio: 'inherit',
  shell: true
});

nextDev.on('close', (code) => {
  process.exit(code);
});

nextDev.on('error', (error) => {
  console.error('Failed to start Next.js dev server:', error);
  process.exit(1);
});