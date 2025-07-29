#!/usr/bin/env node
import { execSync } from 'child_process';
import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function execCommand(command) {
  try {
    return execSync(command, { encoding: 'utf-8' }).trim();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    return null;
  }
}

function askQuestion(question) {
  return new Promise(resolve => {
    rl.question(question, answer => {
      resolve(answer);
    });
  });
}

async function createPR() {
  console.log('🔀 Creating Pull Request...\n');

  // Get current branch
  const currentBranch = execCommand('git branch --show-current');

  if (currentBranch === 'development' || currentBranch === 'main') {
    console.log('❌ Cannot create PR from main/development branch!');
    process.exit(1);
  }

  console.log(`📍 Current branch: ${currentBranch}`);

  // Get PR title and description
  const title = await askQuestion('📝 PR Title: ');
  const description = await askQuestion('📋 PR Description (optional): ');

  // Create GitHub CLI command
  let ghCommand = `gh pr create --base development --head ${currentBranch} --title "${title}"`;

  if (description) {
    ghCommand += ` --body "${description}"`;
  }

  // Check if GitHub CLI is installed
  const ghInstalled = execCommand('which gh');
  if (!ghInstalled) {
    console.log('❌ GitHub CLI not installed!');
    console.log('📥 Install: https://cli.github.com/');
    console.log('\n🔗 Or create PR manually:');
    console.log(
      `   https://github.com/minhnhut23/FCM-UI/compare/development...${currentBranch}`
    );
    rl.close();
    return;
  }

  // Create PR
  console.log('🚀 Creating PR...');
  const result = execCommand(ghCommand);

  if (result) {
    console.log('✅ PR created successfully!');
    console.log(result);
  }

  rl.close();
}

createPR();
