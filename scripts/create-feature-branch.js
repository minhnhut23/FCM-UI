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
    process.exit(1);
  }
}

function askQuestion(question) {
  return new Promise(resolve => {
    rl.question(question, answer => {
      resolve(answer);
    });
  });
}

async function createFeatureBranch() {
  console.log('🌿 Creating new feature branch...\n');

  // Get current branch
  const currentBranch = execCommand('git branch --show-current');
  console.log(`📍 Current branch: ${currentBranch}`);

  // Ensure we're on development
  if (currentBranch !== 'development') {
    console.log('🔄 Switching to development branch...');
    execCommand('git checkout development');
    execCommand('git pull origin development');
  }

  // Get feature name
  const featureName = await askQuestion(
    '🎯 Enter feature name (e.g., "add-user-auth"): '
  );

  if (!featureName) {
    console.log('❌ Feature name is required!');
    process.exit(1);
  }

  const branchName = `feature/${featureName}`;

  // Create and checkout new branch
  console.log(`🆕 Creating branch: ${branchName}`);
  execCommand(`git checkout -b ${branchName}`);

  console.log(`✅ Successfully created and switched to: ${branchName}`);
  console.log('\n🚀 You can now start coding! When ready, run:');
  console.log(`   pnpm auto:commit`);
  console.log(`   git push -u origin ${branchName}`);
  console.log(`   pnpm pr`);

  rl.close();
}

createFeatureBranch();
