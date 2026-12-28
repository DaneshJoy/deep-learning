// Minimal build-time Python highlighter for lesson code blocks. Keeps the
// markup tiny (no highlighter dependency) and matches the semantic classes
// already used by the scikit-learn appendix: kw, imp, fn, str, num, cmt.
const KEYWORDS = new Set([
  'from', 'import', 'as', 'def', 'class', 'return', 'for', 'in', 'if', 'else',
  'elif', 'while', 'with', 'try', 'except', 'finally', 'raise', 'assert',
  'lambda', 'yield', 'pass', 'break', 'continue', 'and', 'or', 'not', 'is',
  'None', 'True', 'False', 'global', 'nonlocal'
])

const STRING_START = /^(?:[rRbBuUfF]{1,2})?("""|'''|"|')/
const NUMBER_START = /^(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|(?:\d[\d_]*)(?:\.[\d_]*)?(?:[eE][+-]?\d+)?|\.\d[\d_]*(?:[eE][+-]?\d+)?)/
const IDENT_START = /[A-Za-z_]/
const IDENT_PART = /[A-Za-z0-9_]/

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function highlightPython(source) {
  const text = String(source)
  const len = text.length
  let out = ''
  let i = 0
  let importState = null
  let defName = false

  const emit = (cls, value) => {
    out += `<span class="${cls}">${escapeHtml(value)}</span>`
  }

  while (i < len) {
    const ch = text[i]

    if (ch === '\n') {
      out += '\n'
      i += 1
      importState = null
      defName = false
      continue
    }

    if (ch === '#') {
      let end = text.indexOf('\n', i)
      if (end < 0) end = len
      emit('cmt', text.slice(i, end))
      i = end
      continue
    }

    if (/\s/.test(ch)) {
      let end = i + 1
      while (end < len && /\s/.test(text[end]) && text[end] !== '\n') end += 1
      out += escapeHtml(text.slice(i, end))
      i = end
      continue
    }

    const stringMatch = STRING_START.exec(text.slice(i))
    if (stringMatch) {
      const quote = stringMatch[1]
      let end = i + stringMatch[0].length
      while (end < len) {
        if (text[end] === '\\') {
          end += 2
          continue
        }
        if (text.startsWith(quote, end)) {
          end += quote.length
          break
        }
        if (quote.length === 1 && text[end] === '\n') break
        end += 1
      }
      emit('str', text.slice(i, end))
      i = end
      continue
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(text[i + 1] || ''))) {
      const numberMatch = NUMBER_START.exec(text.slice(i))
      if (numberMatch) {
        emit('num', numberMatch[0])
        i += numberMatch[0].length
        continue
      }
    }

    if (IDENT_START.test(ch)) {
      let end = i + 1
      while (end < len && IDENT_PART.test(text[end])) end += 1
      const word = text.slice(i, end)

      if (importState === 'module' || importState === 'from-module') {
        let pathEnd = end
        while (text[pathEnd] === '.' && IDENT_START.test(text[pathEnd + 1] || '')) {
          pathEnd += 2
          while (pathEnd < len && IDENT_PART.test(text[pathEnd])) pathEnd += 1
        }
        emit('imp', text.slice(i, pathEnd))
        i = pathEnd
        importState = importState === 'from-module' ? 'from-await-import' : 'after-module'
        continue
      }

      if (KEYWORDS.has(word)) {
        emit('kw', word)
        if (word === 'from') importState = 'from-module'
        else if (word === 'import') importState = importState === 'from-await-import' ? 'names' : 'module'
        else if (word === 'as' && (importState === 'after-module' || importState === 'names')) {
          importState = 'alias'
        }
        if (word === 'def' || word === 'class') defName = true
        i = end
        continue
      }

      if (importState === 'names' || importState === 'alias') {
        emit('fn', word)
        if (importState === 'alias') importState = null
        i = end
        continue
      }

      if (defName) {
        emit('fn', word)
        defName = false
        i = end
        continue
      }

      let look = end
      while (look < len && (text[look] === ' ' || text[look] === '\t')) look += 1
      if (text[look] === '(') emit('fn', word)
      else out += escapeHtml(word)
      i = end
      continue
    }

    out += escapeHtml(ch)
    i += 1
  }

  return out
}
