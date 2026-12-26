// Build-time compiler for lesson HTML fragments: expands
// <code-link file="…"></code-link> into plain GitHub + local links, then applies
// the allowlist sanitizer. parse5 stays on the build side.
import { parseFragment, serialize, defaultTreeAdapter } from 'parse5'
import { sanitizeHtml } from './sanitize-html.mjs'
import { renderCodeRef } from './code-links.mjs'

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

export function compileLessonHtml(source, course) {
  const fragment = parseFragment(String(source))
  fragment.childNodes = expand(fragment, course)
  return sanitizeHtml(serialize(fragment))
}
