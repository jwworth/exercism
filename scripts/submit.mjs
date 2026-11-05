import {spawn} from 'node:child_process';
import {homedir} from 'node:os';
import {join} from 'node:path';

const exercise = process.argv[2];

if (!exercise) {
  console.error('Usage: npm run submit -- <exercise>');
  process.exit(1);
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
    });

    child.on('error', reject);
    child.on('close', (code) => resolve(code ?? 1));
  });
}

try {
  const exerciseDir = exercise.replaceAll('_', '-');
  const file = join(
    homedir(),
    'Exercism',
    'javascript',
    exerciseDir,
    `${exercise}.js`,
  );

  const pushCode = await run('git', ['push']);

  process.exitCode =
    pushCode === 0 ? await run('exercism', ['submit', file]) : pushCode;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
