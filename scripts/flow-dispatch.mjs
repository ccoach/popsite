import { spawn } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const phase = process.argv[2] || 'all';
const args = process.argv.slice(3);

const stages = {
  brief: 'flow.mjs',
  context: 'flow.mjs',
  prompts: 'flow.mjs',
  batch: 'flow-batch.mjs',
  validate: 'flow-validate.mjs',
  build: 'flow-build.mjs',
};

function run(script, scriptArgs = []) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(root, 'scripts', script), ...scriptArgs], { stdio: 'inherit' });
    child.on('error', reject);
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${script} exited with ${code}`))));
  });
}

try {
  if (phase === 'all') {
    await run('flow.mjs');
    await run('flow-batch.mjs', ['--type', 'all']);
    await run('flow-validate.mjs');
    await run('flow-build.mjs');
  } else if (stages[phase]) {
    await run(stages[phase], args);
  } else {
    console.log('Usage: npm run flow -- [all|brief|context|prompts|batch|validate|build]');
    process.exitCode = 1;
  }
} catch (error) {
  console.error(`\nFlow stopped: ${error.message}`);
  process.exitCode = 1;
}
