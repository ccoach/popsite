import { spawn } from 'node:child_process';

const child = spawn('npm', ['--prefix', 'app', 'run', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' });
child.on('exit', (code) => { process.exitCode = code ?? 1; });
