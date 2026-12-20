#!/usr/bin/env node
// Claude Code status line (two lines):
//   [Model] 📁 directory | 🌿 branch
//   context bar % | session cost | session duration
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';

const CYAN = '\x1b[36m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const RESET = '\x1b[0m';
const BAR_WIDTH = 10;

function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8')) ?? {};
  } catch {
    return {};
  }
}

function getBranch(cwd) {
  try {
    return execFileSync('git', ['branch', '--show-current'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      windowsHide: true,
    }).trim();
  } catch {
    return ''; // not a git repository, or git is unavailable
  }
}

const data = readInput();

const model = (data.model?.display_name ?? 'Unknown').split(' ')[0];
const dir = data.workspace?.current_dir ?? process.cwd();
const dirName = dir.split(/[\\/]/).filter(Boolean).pop() ?? dir;
const cost = data.cost?.total_cost_usd ?? 0;
const durationMs = data.cost?.total_duration_ms ?? 0;
const pct = Math.max(0, Math.min(100, Math.floor(data.context_window?.used_percentage ?? 0)));

// Pick bar color based on context usage
let barColor = GREEN;
if (pct >= 90) barColor = RED;
else if (pct >= 70) barColor = YELLOW;

const filled = Math.floor((pct / 100) * BAR_WIDTH);
const bar = '█'.repeat(filled) + '░'.repeat(BAR_WIDTH - filled);

const mins = Math.floor(durationMs / 60000);
const secs = Math.floor((durationMs % 60000) / 1000);

const branch = getBranch(dir);
const branchText = branch ? ` | 🌿 ${branch}` : '';

console.log(`${CYAN}[${model}]${RESET} 📁 ${dirName}${branchText}`);
console.log(
  `${barColor}${bar}${RESET} ${pct}% | ${YELLOW}$${cost.toFixed(2)}${RESET} | ⏱️ ${mins}m ${secs}s`,
);
