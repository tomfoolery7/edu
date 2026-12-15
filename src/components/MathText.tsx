import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  formulaMode?: boolean;
}

interface MathSegment {
  type: 'text' | 'inline' | 'display';
  value: string;
}

function stripLatexTextBlocks(s: string): string {
  return s.replace(/\\(?:text|textbf|textit|textrm|operatorname|mathrm|mathbf)\s*\{[^{}]*\}/g, ' ');
}

function looksLikeProseBetweenDollars(
  candidate: string,
  afterCloseChar: string | undefined
): boolean {
  if (!candidate || /^\s/.test(candidate) || /\s$/.test(candidate)) {
    return true;
  }
  if (afterCloseChar && /[0-9]/.test(afterCloseChar)) {
    return true;
  }
  const stripped = stripLatexTextBlocks(candidate);
  const withoutCmds = stripped.replace(/\\[a-zA-Z]+/g, ' ');
  if (/[a-zA-Z]{2,}\s+[a-zA-Z]{2,}/.test(withoutCmds)) {
    return true;
  }
  return false;
}

export function parseMathText(text: string): MathSegment[] {
  const segments: MathSegment[] = [];
  let i = 0;
  let buf = '';

  const flushBuf = () => {
    if (buf) {
      segments.push({ type: 'text', value: buf });
      buf = '';
    }
  };

  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }

    if (text[i] === '$' && text[i + 1] === '$') {
      let j = i + 2;
      let found = -1;
      while (j < text.length - 1) {
        if (text[j] === '\\' && (text[j + 1] === '$' || text[j + 1] === '\\')) {
          j += 2;
          continue;
        }
        if (text[j] === '$' && text[j + 1] === '$') {
          found = j;
          break;
        }
        j++;
      }
      if (found !== -1) {
        flushBuf();
        segments.push({ type: 'display', value: text.slice(i + 2, found).trim() });
        i = found + 2;
        continue;
      }
    }

    if (text[i] === '$') {
      let j = i + 1;
      let found = -1;
      while (j < text.length) {
        if (text[j] === '\n') break;
        if (text[j] === '\\' && (text[j + 1] === '$' || text[j + 1] === '\\')) {
          j += 2;
          continue;
        }
        if (text[j] === '$') {
          if (text[j + 1] === '$') {
            j += 2;
            continue;
          }
          found = j;
          break;
        }
        j++;
      }

      if (found !== -1) {
        const candidate = text.slice(i + 1, found);
        const afterClose = text[found + 1];
        if (!looksLikeProseBetweenDollars(candidate, afterClose)) {
          flushBuf();
          segments.push({ type: 'inline', value: candidate.trim() });
          i = found + 1;
          continue;
        }
      }

      buf += '$';
      i += 1;
      continue;
    }

    buf += text[i];
    i += 1;
  }

  flushBuf();
  return segments;
}

/**
 * Renders plain prose mixed with inline ($...$) or display ($$...$$) LaTeX expressions via KaTeX,
 * while safely preserving currency dollar signs and escaped \$ inside math.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className, formulaMode = false }) => {
  const segments = parseMathText(text);
  const isSingleFormulaBlock =
    formulaMode && segments.length === 1 && segments[0].type !== 'text';

  const containerClass = [formulaMode ? 'katex-formula' : '', className]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <span className={containerClass}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display' || isSingleFormulaBlock) {
          try {
            const html = katex.renderToString(seg.value, {
              displayMode: true,
              throwOnError: false,
            });
            return (
              <span
                key={idx}
                className="block my-1 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={idx}>{seg.value}</span>;
          }
        }

        if (seg.type === 'inline') {
          const expr = formulaMode ? `\\displaystyle ${seg.value}` : seg.value;
          try {
            const html = katex.renderToString(expr, {
              displayMode: false,
              throwOnError: false,
            });
            return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
          } catch {
            return <span key={idx}>{seg.value}</span>;
          }
        }

        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
