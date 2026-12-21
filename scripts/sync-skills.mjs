#!/usr/bin/env node
/**
 * AI Skill 单一事实源同步与一致性校验脚本
 *
 * 唯一权威源：.agents/skills/uni-app-vapor-skill/
 * 同步镜像：
 *   - .claude/skills/uni-app-vapor-skill/
 *   - .trae/skills/uni-app-vapor-skill/
 *
 * 用法：
 *   pnpm skills:sync   # 将权威源镜像同步到 .claude 与 .trae
 *   pnpm skills:check  # 仅校验三份内容是否一致（CI / 提交前可用）
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillName = 'uni-app-vapor-skill';
const sourceDir = path.join(rootDir, '.agents', 'skills', skillName);
const mirrorDirs = [
  path.join(rootDir, '.claude', 'skills', skillName),
  path.join(rootDir, '.trae', 'skills', skillName)
];

const isCheckOnly = process.argv.includes('--check');

function collectRelativeFiles(dir, base = dir) {
  const results = [];
  if (!fs.existsSync(dir)) {
    return results;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectRelativeFiles(fullPath, base));
    }
    else if (entry.isFile()) {
      results.push(path.relative(base, fullPath).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

function hashFile(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function checkMirror(mirrorDir) {
  const sourceFiles = collectRelativeFiles(sourceDir);
  const mirrorFiles = collectRelativeFiles(mirrorDir);
  const diffs = [];

  const mirrorSet = new Set(mirrorFiles);
  const sourceSet = new Set(sourceFiles);

  for (const rel of sourceFiles) {
    if (!mirrorSet.has(rel)) {
      diffs.push(`缺失: ${rel}`);
    }
    else if (hashFile(path.join(sourceDir, rel)) !== hashFile(path.join(mirrorDir, rel))) {
      diffs.push(`内容不一致: ${rel}`);
    }
  }
  for (const rel of mirrorFiles) {
    if (!sourceSet.has(rel)) {
      diffs.push(`多余文件: ${rel}`);
    }
  }
  return diffs;
}

if (!fs.existsSync(sourceDir)) {
  console.error(`[sync-skills] 未找到权威源目录: ${path.relative(rootDir, sourceDir)}`);
  process.exit(1);
}

if (isCheckOnly) {
  let hasDiff = false;
  for (const mirrorDir of mirrorDirs) {
    const relMirror = path.relative(rootDir, mirrorDir).replace(/\\/g, '/');
    const diffs = checkMirror(mirrorDir);
    if (diffs.length > 0) {
      hasDiff = true;
      console.error(`[sync-skills] ❌ ${relMirror} 与权威源不一致（${diffs.length} 处）：`);
      for (const d of diffs.slice(0, 10)) {
        console.error(`  - ${d}`);
      }
    }
    else {
      console.log(`[sync-skills] ✅ ${relMirror} 与权威源完全一致`);
    }
  }
  if (hasDiff) {
    console.error('\n请运行 pnpm skills:sync 从 .agents/skills/uni-app-vapor-skill/ 重新同步镜像。');
    process.exit(1);
  }
  process.exit(0);
}

for (const mirrorDir of mirrorDirs) {
  fs.rmSync(mirrorDir, { recursive: true, force: true });
  fs.cpSync(sourceDir, mirrorDir, { recursive: true });
  console.log(`[sync-skills] ✔ 已同步: ${path.relative(rootDir, mirrorDir).replace(/\\/g, '/')}`);
}
