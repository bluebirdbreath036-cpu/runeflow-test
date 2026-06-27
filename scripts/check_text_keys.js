#!/usr/bin/env node
'use strict';

/**
 * Runeflow text key checker.
 *
 * Checks direct string-literal references used by the current single-file build:
 * - getText('...') / getTextObject('...') / getTextValue('...') against data/text/ja.js
 * - getUiText('...') against UI_TEXT.ja in index.html
 * - getCombatUiText('...') as combat.<path>
 * - getFlowText('...') as flow.<path>
 *
 * Dynamic template paths are reported as skipped, because they need runtime IDs.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const repoRoot = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(__dirname, '..');
const indexPath = path.join(repoRoot, 'index.html');
const jaPath = path.join(repoRoot, 'data', 'text', 'ja.js');

function fail(message){
  console.error(`ERROR: ${message}`);
  process.exit(2);
}

if(!fs.existsSync(indexPath)) fail(`index.html not found: ${indexPath}`);
if(!fs.existsSync(jaPath)) fail(`data/text/ja.js not found: ${jaPath}`);

const indexHtml = fs.readFileSync(indexPath, 'utf8');
const jaSource = fs.readFileSync(jaPath, 'utf8');

function loadJaText(){
  const context = { window: {} };
  context.globalThis = context.window;
  vm.createContext(context);
  vm.runInContext(jaSource, context, { filename: jaPath });
  const text = context.window.RUNEFLOW_TEXT_JA || context.window.RUNEFLOW_TEXTS?.ja;
  if(!text || typeof text !== 'object') fail('RUNEFLOW_TEXT_JA was not created by data/text/ja.js');
  return text;
}

function getPath(obj, dotPath){
  if(!dotPath || typeof dotPath !== 'string') return undefined;
  return dotPath.split('.').filter(Boolean).reduce((acc, key)=>{
    if(acc && typeof acc === 'object' && Object.prototype.hasOwnProperty.call(acc, key)) return acc[key];
    return undefined;
  }, obj);
}

function extractBalancedExpression(source, startIndex){
  const equalsIndex = source.indexOf('=', startIndex);
  if(equalsIndex < 0) return null;
  const firstBrace = source.indexOf('{', equalsIndex);
  if(firstBrace < 0) return null;
  let depth = 0;
  let quote = null;
  let escaped = false;
  let templateDepth = 0;
  for(let i = firstBrace; i < source.length; i++){
    const ch = source[i];
    const prev = source[i - 1];
    if(quote){
      if(escaped){
        escaped = false;
        continue;
      }
      if(ch === '\\'){
        escaped = true;
        continue;
      }
      if(quote === '`'){
        if(ch === '$' && source[i + 1] === '{'){
          templateDepth++;
          i++;
          continue;
        }
        if(ch === '}' && templateDepth > 0){
          templateDepth--;
          continue;
        }
      }
      if(ch === quote && templateDepth === 0){
        quote = null;
      }
      continue;
    }
    if(ch === '"' || ch === "'" || ch === '`'){
      quote = ch;
      continue;
    }
    if(ch === '/' && source[i + 1] === '/'){
      i = source.indexOf('\n', i);
      if(i < 0) break;
      continue;
    }
    if(ch === '/' && source[i + 1] === '*'){
      const end = source.indexOf('*/', i + 2);
      i = end < 0 ? source.length : end + 1;
      continue;
    }
    if(ch === '{') depth++;
    if(ch === '}'){
      depth--;
      if(depth === 0){
        return source.slice(firstBrace, i + 1);
      }
    }
  }
  return null;
}

function loadUiText(runeflowText){
  const marker = 'const UI_TEXT =';
  const idx = indexHtml.indexOf(marker);
  if(idx < 0) return null;
  const objectExpr = extractBalancedExpression(indexHtml, idx);
  if(!objectExpr) return null;
  const context = {
    UI_TEXT: undefined,
    getText: (dotPath, fallback = '') => {
      const value = getPath(runeflowText, dotPath);
      return typeof value === 'string' ? value : fallback;
    },
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(`globalThis.UI_TEXT = ${objectExpr};`, context, { filename: 'index.html:UI_TEXT' });
  return context.UI_TEXT;
}

function collectRefs(functionName){
  const refs = [];
  const regex = new RegExp(functionName + "\\s*\\(\\s*([\'\"`])([\\s\\S]*?)\\1", 'g');
  for(const match of indexHtml.matchAll(regex)){
    const quote = match[1];
    const value = match[2];
    const before = indexHtml.slice(0, match.index);
    const line = before.split('\n').length;
    refs.push({ functionName, path: value, line, dynamic: quote === '`' || value.includes('${') });
  }
  return refs;
}

function uniqueRefs(refs){
  const seen = new Set();
  return refs.filter(ref => {
    const key = `${ref.functionName}:${ref.path}:${ref.dynamic}`;
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const text = loadJaText();
const uiText = loadUiText(text);

const directTextRefs = uniqueRefs([
  ...collectRefs('getText'),
  ...collectRefs('getTextObject'),
  ...collectRefs('getTextValue'),
]);
const uiRefs = uniqueRefs([
  ...collectRefs('getUiText'),
  ...collectRefs('getCombatUiText').map(ref => ({ ...ref, path: `combat.${ref.path}` })),
  ...collectRefs('getFlowText').map(ref => ({ ...ref, path: `flow.${ref.path}` })),
]);

const missingDirect = [];
const skippedDynamicDirect = [];
for(const ref of directTextRefs){
  if(ref.dynamic){
    skippedDynamicDirect.push(ref);
    continue;
  }
  if(getPath(text, ref.path) === undefined){
    missingDirect.push(ref);
  }
}

const missingUi = [];
const skippedDynamicUi = [];
if(uiText?.ja){
  for(const ref of uiRefs){
    if(ref.dynamic){
      skippedDynamicUi.push(ref);
      continue;
    }
    if(getPath(uiText.ja, ref.path) === undefined){
      missingUi.push(ref);
    }
  }
}

function printRefs(title, refs){
  if(!refs.length) return;
  console.log(`\n${title}`);
  for(const ref of refs){
    console.log(`- ${ref.functionName}('${ref.path}') at index.html:${ref.line}`);
  }
}

console.log('Runeflow text key check');
console.log(`repoRoot: ${repoRoot}`);
console.log(`direct text refs: ${directTextRefs.length} (${skippedDynamicDirect.length} dynamic skipped)`);
console.log(`ui text refs: ${uiRefs.length} (${skippedDynamicUi.length} dynamic skipped)`);
console.log(`missing direct getText refs: ${missingDirect.length}`);
console.log(`missing UI refs: ${uiText?.ja ? missingUi.length : 'UI_TEXT not parsed'}`);

printRefs('Missing direct text refs', missingDirect);
printRefs('Missing UI refs', missingUi);
if(skippedDynamicDirect.length || skippedDynamicUi.length){
  console.log('\nSkipped dynamic refs');
  for(const ref of [...skippedDynamicDirect, ...skippedDynamicUi]){
    console.log(`- ${ref.functionName}(${ref.path}) at index.html:${ref.line}`);
  }
}

if(missingDirect.length || missingUi.length || !uiText?.ja){
  process.exit(1);
}
console.log('\nOK: no missing direct text keys were found.');
