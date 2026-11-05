import {spawn} from 'node:child_process';

const exercise = process.argv[2];

if (!exercise) {
  console.error('Usage: npm run setup:js -- <exercise-name>');
  process.exit(1);
}

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      ...options,
      stdio: 'inherit',
    });

    child.on('error', reject);
    child.on('close', (code) => resolve(code ?? 1));
  });
}

try {
  const downloadCode = await run('exercism', [
    'download',
    '--track=javascript',
    `--exercise=${exercise}`,
  ]);

  process.exitCode =
    downloadCode === 0
      ? await run(
          'npx',
          ['jest', `javascript/${exercise}/${exercise}.spec.js`, '--watch'],
          {
            env: {
              ...process.env,
              NODE_OPTIONS: '--experimental-vm-modules',
            },
          },
        )
      : downloadCode;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
