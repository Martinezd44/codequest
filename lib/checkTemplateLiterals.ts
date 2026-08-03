import { readFileSync } from 'fs';

export interface BacktickIssue {
  file: string;
  line: number;
  text: string;
}

/**
 * Lesson content is written as template literals, so a stray backtick inside
 * one silently terminates the string and produces a confusing parse error far
 * from the real cause. This scans character by character, tracking whether we
 * are inside a template literal, and reports backticks that close one
 * mid-prose (i.e. where the next non-whitespace character is not `,` `)` `;`
 * or end-of-line followed by a property).
 *
 * It is deliberately simple: it flags a closing backtick whose template body
 * looks like prose/code content rather than a real terminator.
 */
export function findStrayBackticks(file: string): BacktickIssue[] {
  const src = readFileSync(file, 'utf8');
  const lines = src.split('\n');
  const issues: BacktickIssue[] = [];

  // Track which kind of string we are inside. Backticks are only meaningful
  // when we are in a template literal or in no string at all — a backtick
  // inside a normal 'single' or "double" quoted string is ordinary text.
  type State = 'none' | 'single' | 'double' | 'template';
  let state: State = 'none';
  let templateStartLine = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    for (let c = 0; c < line.length; c++) {
      const ch = line[c];

      if (ch === '\\') {
        c++; // skip the escaped character
        continue;
      }

      if (state === 'single') {
        if (ch === "'") state = 'none';
        continue;
      }
      if (state === 'double') {
        if (ch === '"') state = 'none';
        continue;
      }
      if (state === 'template') {
        if (ch !== '`') continue;
        // Closing a template: a legitimate terminator is followed only by
        // whitespace then , ) ; or end of line.
        const rest = line.slice(c + 1).trim();
        if (!(rest === '' || /^[,);]/.test(rest))) {
          issues.push({ file, line: i + 1, text: line.trim().slice(0, 100) });
        }
        state = 'none';
        continue;
      }

      // state === 'none'
      if (ch === "'") state = 'single';
      else if (ch === '"') state = 'double';
      else if (ch === '`') {
        state = 'template';
        templateStartLine = i + 1;
      }
    }

    // Single- and double-quoted strings cannot span lines in this codebase.
    if (state === 'single' || state === 'double') state = 'none';
  }

  const inTemplate = state === 'template';

  if (inTemplate) {
    issues.push({
      file,
      line: templateStartLine,
      text: 'UNTERMINATED template literal starting here',
    });
  }

  return issues;
}
