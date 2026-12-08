import { spawn } from 'node:child_process';
const commands = [
  ['server', 'npm', ['run', 'dev', '--prefix', 'server']],
  ['client', 'npm', ['run', 'dev', '--prefix', 'client']]
];
const children = commands.map(([name, command, args]) => {
  const child = spawn(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  child.on('exit', code => {
    if (code && code !== 0) console.error(`${name} exited with code ${code}`);
  });
  return child;
});
function shutdown() { for (const child of children) child.kill(); process.exit(); }
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
