import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';

const DIST = join(process.cwd(), 'dist');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Semua file .html di dist/, path relatif dari dist/. */
export function listHtml(): string[] {
  return walk(DIST)
    .filter((f) => f.endsWith('.html'))
    .map((f) => relative(DIST, f).split('\\').join('/'))
    .sort();
}

export function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

export function loadHtml(rel: string): HTMLElement {
  return parse(readDist(rel));
}
