// Build-time compiler for lesson HTML fragments: expands
// <code-link file="…"></code-link> into plain GitHub + local links, applies the
// allowlist sanitizer, then renders \(...\) / \[...\] math to KaTeX HTML so SSR
// and client output are identical. parse5 and KaTeX stay on the build side.
import { parseFragment, serialize, defaultTreeAdapter } from 'parse5'
import katex from 'katex'
import { sanitizeHtml } from './sanitize-html.mjs'
import { renderCodeRef } from './code-links.mjs'
import { highlightPython } from './highlight-python.mjs'

const MATH = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g

function escapeText(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderText(value) {
  let out = ''
  let last = 0
  for (const match of value.matchAll(MATH)) {
    out += escapeText(value.slice(last, match.index))
    const display = match[2] !== undefined
    const tex = (match[1] ?? match[2]).trim()
    out += katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' })
    last = match.index + match[0].length
  }
  return out + escapeText(value.slice(last))
}

function compileMath(node) {
  const children = node.childNodes
  if (!children) return
  for (let i = 0; i < children.length; i += 1) {
    const child = children[i]
    if (defaultTreeAdapter.isTextNode(child)) {
      if (!child.value.includes('\\(') && !child.value.includes('\\[')) continue
      const replacement = parseFragment(renderText(child.value))
      children.splice(i, 1, ...replacement.childNodes)
      i += replacement.childNodes.length - 1
    } else {
      compileMath(child)
    }
  }
}

function expand(node, course) {
  const out = []
  for (const child of node.childNodes ?? []) {
    if (defaultTreeAdapter.isTextNode(child)) {
      out.push(child)
      continue
    }
    if (child.tagName && child.tagName.toLowerCase() === 'code-link') {
      const file = child.attrs.find((a) => a.name === 'file')?.value
      if (!file) throw new Error('<code-link> requires a file attribute')
      out.push(...parseFragment(renderCodeRef(course, file)).childNodes)
      continue
    }
    if (child.childNodes) child.childNodes = expand(child, course)
    out.push(child)
  }
  return out
}


function highlightCodeBlocks(node) {
  for (const child of node.childNodes ?? []) {
    if (defaultTreeAdapter.isTextNode(child)) continue
    if (child.tagName === 'pre') {
      const code = child.childNodes?.find((item) => item.tagName === 'code')
      const onlyText = code?.childNodes?.length && code.childNodes.every((item) => defaultTreeAdapter.isTextNode(item))
      if (code && onlyText) {
        const source = code.childNodes.map((item) => item.value).join('')
        code.childNodes = parseFragment(highlightPython(source)).childNodes
      }
      continue
    }
    highlightCodeBlocks(child)
  }
}

export function compileLessonHtml(source, course) {
  const expanded = parseFragment(String(source))
  expanded.childNodes = expand(expanded, course)
  const clean = sanitizeHtml(serialize(expanded))
  const fragment = parseFragment(clean)
  highlightCodeBlocks(fragment)
  compileMath(fragment)
  return serialize(fragment)
}
