#!/usr/bin/env node
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOTES_DIR = path.join(ROOT, 'notes', 'en');
const LIVE_URL = 'https://fu22210.github.io/yet-another-game-theory-notes/';

const PARTS_FILE = path.join(ROOT, 'src', 'data', 'parts.ts');

function readConfiguredParts() {
  if (!fs.existsSync(PARTS_FILE)) return [];
  const raw = fs.readFileSync(PARTS_FILE, 'utf8');
  const regex = /key:\s*(['"])(.*?)\1\s*,\s*title:\s*(['"])(.*?)\3/g;
  return Array.from(raw.matchAll(regex), (match) => ({ key: match[2], title: match[4] }));
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getNotes() {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs.readdirSync(NOTES_DIR).filter((file) => file.endsWith('.md')).sort();
}

function nextOrderNumber() {
  let max = 0;
  for (const file of getNotes()) {
    const m = file.match(/^(\d+)-/);
    if (m) max = Math.max(max, Number.parseInt(m[1], 10));
  }
  return max + 1;
}

function parseFrontmatter(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!m) return { title: path.basename(filePath, '.md'), part: '' };
  const titleLine = m[1].match(/^title:\s*(.+)$/m);
  const partLine = m[1].match(/^(?:part|section):\s*(.+)$/m);
  return {
    title: titleLine ? titleLine[1].trim().replace(/^["']|["']$/g, '') : path.basename(filePath, '.md'),
    part: partLine ? partLine[1].trim().replace(/^["']|["']$/g, '') : '',
  };
}

function createChapterFile(filename, title, part) {
  fs.mkdirSync(NOTES_DIR, { recursive: true });
  const filePath = path.join(NOTES_DIR, filename);
  if (fs.existsSync(filePath)) {
    console.error(`File already exists: notes/en/${filename}`);
    process.exit(1);
  }
  const lines = ['---', `title: ${title}`];
  if (part) lines.push(`part: ${part}`);
  lines.push(`date: ${todayISO()}`, 'summary: ""', '---', '', '## Overview', '', '');
  fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
  return filePath;
}

function cmdNew(args) {
  let openEditor = false;
  let part = '';
  const titleParts = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--part' || args[i] === '-p') {
      part = args[++i]?.trim();
      if (!part || part.startsWith('-')) {
        console.error('Please provide a part name after --part.');
        process.exit(1);
      }
    } else if (args[i] === '--open' || args[i] === '-o') {
      openEditor = true;
    } else if (args[i].startsWith('-')) {
      console.error(`Unknown option: ${args[i]}`);
      process.exit(1);
    } else {
      titleParts.push(args[i]);
    }
  }

  const title = titleParts.join(' ').trim();
  if (!title) {
    console.error('Usage: ./note new "Chapter Title" [--part key|"Custom"] [--open]');
    process.exit(1);
  }

  const num = String(nextOrderNumber()).padStart(2, '0');
  const slug = slugify(title) || 'chapter';
  const filename = `${num}-${slug}.md`;
  const filePath = createChapterFile(filename, title, part);
  console.log(`Created notes/en/${filename}`);
  console.log(`Anchor: http://localhost:4321/yet-another-game-theory-notes/notes/#${num}-${slug}`);

  if (openEditor) {
    const editor = process.env.EDITOR || 'open';
    spawnSync(editor, [filePath], { stdio: 'inherit' });
  }
}

function cmdParts() {
  const parts = readConfiguredParts();
  console.log(`Configured parts (${parts.length}):`);
  for (const { key, title } of parts) {
    console.log(`  ${key.padEnd(12)} ${title}`);
  }
}

function cmdList() {
  const files = getNotes();
  console.log(`Chapters (${files.length}):`);
  for (const file of files) {
    const { title, part } = parseFrontmatter(path.join(NOTES_DIR, file));
    const tag = part ? `[${part}] ` : '';
    console.log(`  notes/en/${file.padEnd(28)} ${tag}${title}`);
  }
}

function cmdDev() {
  spawnSync('npm', ['run', 'dev'], { cwd: ROOT, stdio: 'inherit' });
}

function buildAutoMessage(statusLines) {
  const noteChanges = statusLines
    .map((line) => ({ code: line.slice(0, 2).trim(), file: line.slice(3).trim() }))
    .filter((entry) => entry.file.startsWith('notes/') && entry.file.endsWith('.md'));

  if (noteChanges.length === 1) {
    const { code, file } = noteChanges[0];
    const rel = file.replace(/^notes\//, '').replace(/\.md$/, '');
    const verb = code === '??' || code.includes('A') ? 'add' : 'update';
    return `notes: ${verb} ${rel}`;
  }
  if (noteChanges.length > 1) {
    const rels = noteChanges.map((n) => n.file.replace(/^notes\//, '').replace(/\.md$/, '')).slice(0, 3);
    const suffix = noteChanges.length > 3 ? ` (+${noteChanges.length - 3} more)` : '';
    return `notes: update ${rels.join(', ')}${suffix}`;
  }
  return 'chore: update site';
}

function cmdPush(args) {
  const dryRun = args.includes('--dry-run');
  const message = args.filter((a) => a !== '--dry-run').join(' ').trim();

  const statusRaw = execSync('git status --porcelain -uall', { cwd: ROOT, encoding: 'utf8' }).trim();
  if (!statusRaw) {
    console.log('Nothing to commit. Working tree is clean.');
    return;
  }

  const statusLines = statusRaw.split('\n');
  console.log('Checking build before committing...');
  const build = spawnSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (build.status !== 0) {
    console.error('Build failed. Fix the error above before pushing.');
    process.exit(build.status ?? 1);
  }

  const commitMsg = message || buildAutoMessage(statusLines);
  console.log(`\nChanges:\n${statusRaw}\n`);
  console.log(`Commit message: ${commitMsg}`);

  if (dryRun) {
    console.log('(dry-run: skipped commit and push)');
    return;
  }

  execSync('git add -A', { cwd: ROOT, stdio: 'inherit' });
  const commit = spawnSync('git', ['commit', '-m', commitMsg], { cwd: ROOT, stdio: 'inherit' });
  if (commit.status !== 0) process.exit(commit.status ?? 1);

  const push = spawnSync('git', ['push', 'origin', 'main'], { cwd: ROOT, stdio: 'inherit' });
  if (push.status !== 0) process.exit(push.status ?? 1);

  console.log(`\nPushed. Follow the Pages deployment for ${LIVE_URL}`);
}

function showHelp() {
  console.log(`Usage: ./note <command> [args]

Commands:
  new "Title" [--part name] [--open]  Create next chapter
  parts                               Show configured parts
  dev                                 Start live preview
  list                                List chapters
  push ["commit message"] [--dry-run] Verify build, commit, and push
`);
}

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case 'new':
    cmdNew(rest);
    break;
  case 'parts':
    cmdParts();
    break;
  case 'list':
  case 'ls':
    cmdList();
    break;
  case 'dev':
    cmdDev();
    break;
  case 'push':
  case 'publish':
    cmdPush(rest);
    break;
  default:
    showHelp();
    if (cmd && cmd !== '-h' && cmd !== '--help') process.exit(1);
}
