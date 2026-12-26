// Assert-based self-check for the lesson-HTML sanitizer, the <code-link>
// compiler and the lesson fragment contract. Exits 1 on the first failed
// assertion; prints a pass line otherwise.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parseFragment, defaultTreeAdapter } from 'parse5'
import { sanitizeHtml } from './sanitize-html.mjs'
import { compileLessonHtml } from './compile-html.mjs'

const malicious = [
  '<p>متن سالم</p>',
  '<script>alert("x")<',
  '/script>',
  '<style>.x{color:red}</style>',
  '<iframe srcdoc="&lt;script&gt;alert(1)&lt;/script&gt;"></iframe>',
  '<form action="javascript:alert(1)"><input onfocus=alert(1)><button onclick=alert(1)>b</button></form>',
  '<img src="data:image/svg+xml;base64,AAAA" onerror="alert(1)">',
  '<a href="javascript:alert(1)" xlink:href="javascript:alert(1)">link</a>',
  '<a href="jav&#x09;ascript:alert(1)">tab</a>',
  '<a href=" jAvaScript:alert(1) ">case</a>',
  '<a href="&#x01;javascript:alert(1)">c0-low</a>',
  '<a href="&#x1f;javascript:alert(1)">c0-high</a>',
  '<a href="vbscript:msgbox(1)">v</a>',
  '<svg><circle onload="alert(1)"/></svg>',
  '<math><mi>x</mi></math>',
  '<template><script>1</script></template>',
  '<noscript><img src=x onerror=1></noscript>',
  '<object data="x"></object><embed src="y">',
  '<link rel=stylesheet href="http://evil.example/x.css"><meta charset=utf-8><base href="/">',
  '<img src="https://evil.example/x.png">',
  '<img src="//evil.example/x.png">',
  '<custom-el onclick="1">kept text</custom-el>',
  '<a href="https://example.com" target="_blank">ext</a>',
  '<a href="page.html">rel</a>',
  '<span data-x="1" title="t">attr</span>'
].join('\n')

const out = sanitizeHtml(malicious)
for (const forbidden of ['script', 'iframe', 'srcdoc', 'onerror', 'javascript:', 'xlink', 'data:']) {
  assert.ok(!out.includes(forbidden), `output must not contain ${forbidden}\n---\n${out}`)
}
assert.ok(out.includes('متن سالم'), 'safe text must survive')
assert.ok(out.includes('kept text'), 'unwrapped element text must survive')
assert.ok(out.includes('href="https://example.com"'), 'https href kept')
assert.ok(out.includes('rel="noopener noreferrer"'), '_blank gets safe rel')
assert.ok(out.includes('href="page.html"'), 'relative href kept')
assert.ok(out.includes('data-x="1"'), 'data-* kept')
assert.ok(!out.includes('<custom'), 'unknown element unwrapped')
assert.ok(!out.includes('href="javascript'), 'no javascript href')
for (const probe of [
  '<a href="&#x01;javascript:alert(1)">x</a>',
  '<a href="&#x1f;javascript:alert(1)">x</a>'
]) {
  const clean = sanitizeHtml(probe)
  assert.ok(!/javascript:/i.test(clean), `C0-prefixed javascript URL must not survive\n---\n${clean}`)
}

// <code-link> compiles to GitHub + local anchors before sanitization.
const demoCourse = { id: 'demo-course', repo: 'https://github.com/DaneshJoy/demo-course' }
const compiled = compileLessonHtml(
  '<div class="l-lesson"><p>کد: <code-link file="00-demo.py" onclick="alert(1)"></code-link></p></div>',
  demoCourse
)
assert.ok(!compiled.includes('code-link'), 'code-link element must be replaced')
assert.ok(!compiled.includes('onclick'), 'code-link attributes must be dropped')
assert.ok(
  compiled.includes('href="https://github.com/DaneshJoy/demo-course/blob/main/docs/public/code/00-demo.py"'),
  'GitHub link present'
)
assert.ok(compiled.includes('href="/courses/demo-course/code/00-demo.py"'), 'local link present')
assert.ok(compiled.includes(' download'), 'local link is downloadable')
assert.throws(
  () => compileLessonHtml('<div class="l-lesson"><code-link></code-link></div>', demoCourse),
  /requires a file attribute/
)
assert.throws(
  () => compileLessonHtml('<div class="l-lesson"><code-link file="../escape.py"></code-link></div>', demoCourse),
  /invalid code file name/
)

// Contract: every lesson fragment sanitizes to exactly one top-level element
// carrying the l-lesson class.
const dir = fileURLToPath(new URL('../docs/lessons/html/', import.meta.url))
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.html')) : []
for (const file of files) {
  const clean = compileLessonHtml(readFileSync(dir + file, 'utf8'), demoCourse)
  const top = parseFragment(clean).childNodes.filter((n) => !defaultTreeAdapter.isTextNode(n) || n.value.trim())
  assert.equal(top.length, 1, `${file}: expected exactly one top-level node, got ${top.length}`)
  const el = top[0]
  assert.equal(defaultTreeAdapter.getTagName(el), 'div', `${file}: top-level element must be div`)
  const cls = el.attrs.find((a) => a.name === 'class')?.value || ''
  assert.ok(cls.split(/\s+/).includes('l-lesson'), `${file}: top-level element must carry l-lesson class`)
}

console.log('PASS: sanitizer fixtures clean, code-link compiles to GitHub + local links, lesson fragments match the l-lesson contract.')
