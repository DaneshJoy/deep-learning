// Validates the course code-link contract before build. Exits 1 with a list of
// problems otherwise; prints a pass line on success.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseFragment } from 'parse5'
import { CODE_FILE_RE, codeUrls, normalizeRepo } from './code-links.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const docsDir = join(root, 'docs')
const codeDir = join(docsDir, 'public', 'code')
const readmePath = join(docsDir, 'code', 'README.md')
const course = JSON.parse(readFileSync(join(root, 'course.json'), 'utf8'))

const errors = []
const referenced = new Set()

try {
  normalizeRepo(course)
} catch (err) {
  errors.push(err.message)
}

function checkTarget(file, where) {
  try {
    codeUrls(course, file)
  } catch (err) {
    errors.push(`${where}: ${err.message}`)
    return
  }
  referenced.add(file)
  if (!existsSync(join(codeDir, file))) {
    errors.push(`${where}: targets missing docs/public/code/${file}`)
  }
}

// 1. HTML lesson fragments: <code-link file="…">
const htmlDir = join(docsDir, 'lessons', 'html')
if (existsSync(htmlDir)) {
  for (const name of readdirSync(htmlDir).filter((f) => f.endsWith('.html'))) {
    const where = `docs/lessons/html/${name}`
    const fragment = parseFragment(readFileSync(join(htmlDir, name), 'utf8'))
    const visit = (node) => {
      for (const child of node.childNodes ?? []) {
        if (child.tagName && child.tagName.toLowerCase() === 'code-link') {
          const file = child.attrs.find((a) => a.name === 'file')?.value
          if (!file) errors.push(`${where}: <code-link> is missing the file attribute`)
          else checkTarget(file, where)
        }
        visit(child)
      }
    }
    visit(fragment)
  }
}

// 2. Markdown pages: <CodeLink file="…" />
const markdown = []
function collectMarkdown(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules') continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) collectMarkdown(full)
    else if (entry.name.endsWith('.md')) markdown.push(full)
  }
}
collectMarkdown(docsDir)

const codeLinkRe = /<CodeLink\b[^>]*\bfile="([^"]+)"/g
const readmeRefs = new Set()
for (const full of markdown) {
  const text = readFileSync(full, 'utf8')
  const rel = full.slice(root.length).replace(/\\/g, '/')
  if (text.includes('<code-link')) {
    errors.push(`${rel}: <code-link> is only allowed in HTML lesson fragments; use <CodeLink> in Markdown`)
  }
  for (const match of text.matchAll(codeLinkRe)) {
    checkTarget(match[1], rel)
    if (full === readmePath) readmeRefs.add(match[1])
  }
}

// 3. Every code file is referenced and listed in the guide's map table.
if (!existsSync(readmePath)) {
  errors.push('docs/code/README.md is missing')
} else {
  const codeFiles = readdirSync(codeDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && CODE_FILE_RE.test(entry.name))
    .map((entry) => entry.name)
    .sort()
  for (const file of codeFiles) {
    if (!referenced.has(file)) errors.push(`docs/public/code/${file}: not referenced by any <code-link> or <CodeLink>`)
    if (!readmeRefs.has(file)) errors.push(`docs/public/code/${file}: not listed in the docs/code/README.md map table`)
  }
}

if (errors.length) {
  console.error(`FAIL: code-link check found ${errors.length} problem(s):`)
  for (const err of errors) console.error(` - ${err}`)
  process.exit(1)
}

console.log(`PASS: repo ${course.repo}; all code links valid.`)
