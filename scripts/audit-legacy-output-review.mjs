#!/usr/bin/env node
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const [mode,...extra]=process.argv.slice(2);
if(!['--check','--run'].includes(mode)||extra.length)throw Error('Usage: audit-legacy-output-review.mjs --check|--run');
if(mode==='--run')await import('./audit-output-execution.mjs');
else execFileSync('python3',['scripts/audit_legacy_output_review.py'],{cwd:root,stdio:'inherit'});
