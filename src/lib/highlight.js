const KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'else', 'elif', 'while', 'for', 'in', 'par', 'parallel',
  'spawn', 'import', 'from', 'as', 'try', 'except', 'mut', 'ref', 'let', 'true', 'false',
  'None', 'and', 'or', 'not', 'break', 'continue', 'match', 'case', 'trait', 'impl',
  'public', 'private', 'static', 'comptime', 'type',
]);

const TYPES = new Set([
  'int', 'int8', 'int16', 'int32', 'int64', 'uint', 'uint8', 'uint16', 'uint32', 'uint64',
  'float32', 'float64', 'bool', 'str', 'byte', 'list', 'dict', 'Arc', 'Rc', 'Channel',
  'Mutex', 'JoinHandle', 'Thread', 'type', 'fn',
]);

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function span(kind, text) {
  return `<span class="tk-${kind}">${escapeHtml(text)}</span>`;
}

const TOKEN_RE =
  /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_]+)/g;

// Turns Magic source into safe, tokenised HTML. The site is static, but keep
// the escaping because snippets are content and may grow in the future.
export function highlightMagic(code) {
  let out = '';
  let match;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(code)) !== null) {
    const [token, comment, string, number, ident, space, punctuation] = match;
    if (comment) out += span('comment', comment);
    else if (string) out += span('str', string);
    else if (number) out += span('num', number);
    else if (space) out += space;
    else if (ident) {
      const after = code.slice(TOKEN_RE.lastIndex);
      const before = code.slice(0, match.index);
      const prevWord = before.match(/([A-Za-z_][A-Za-z0-9_]*)\s*$/)?.[1] ?? '';
      const isCall = after.startsWith('(');
      let kind = 'ident';
      if (KEYWORDS.has(ident)) kind = 'kw';
      else if (TYPES.has(ident) || /^[A-Z]/.test(ident) || prevWord === 'class' || prevWord === 'trait') kind = 'type';
      else if (isCall || prevWord === 'def') kind = 'fn';
      out += span(kind, token);
    } else if (punctuation) {
      out += span('punc', punctuation);
    } else {
      out += escapeHtml(token);
    }
  }
  return out;
}

// Recipe format: mostly bare key=value tokens and a leading record type.
export function highlightRecipe(code) {
  return code
    .split('\n')
    .map((line) => {
      const trimmed = line.trimStart();
      const indent = line.slice(0, line.length - trimmed.length);
      if (trimmed.startsWith('#')) return indent + span('comment', trimmed);
      if (!trimmed) return '';
      const words = trimmed.split(/(\s+)/);
      let recordTypeSeen = false;
      return (
        indent +
        words
          .map((word) => {
            if (!word || /^\s+$/.test(word)) return word;
            if (word.startsWith('#')) return span('comment', word);
            const eq = word.indexOf('=');
            if (eq > 0) {
              return span('key', word.slice(0, eq)) + span('op', '=') + span('value', word.slice(eq + 1));
            }
            if (!recordTypeSeen) {
              recordTypeSeen = true;
              return span('kw', word);
            }
            return span('ident', word);
          })
          .join('')
      );
    })
    .join('\n');
}
