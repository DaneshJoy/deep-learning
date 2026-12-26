// Shared link contract for course code files (.py / .ipynb).
// Used by the build-time HTML compiler, the CodeLink Vue component and check-code.

export const CODE_FILE_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.(py|ipynb)$/
const REPO_PREFIX = 'https://github.com/DaneshJoy/'

export function normalizeRepo(course) {
  const repo = typeof course.repo === 'string' ? course.repo.replace(/\/+$/, '') : ''
  if (repo !== REPO_PREFIX + course.id) {
    throw new Error(`course.json repo must be "${REPO_PREFIX}${course.id}", got "${course.repo ?? ''}"`)
  }
  return repo
}

export function codeUrls(course, file) {
  if (typeof file !== 'string' || !CODE_FILE_RE.test(file)) {
    throw new Error(`invalid code file name: "${file}"`)
  }
  const repo = normalizeRepo(course)
  return {
    file,
    githubUrl: `${repo}/blob/main/docs/public/code/${file}`,
    localUrl: `/courses/${course.id}/code/${file}`
  }
}

export function renderCodeRef(course, file) {
  const { githubUrl, localUrl } = codeUrls(course, file)
  return (
    `<span class="code-ref">` +
    `<bdi class="code-ref-name" dir="ltr">${file}</bdi>` +
    `<a class="code-ref-github" href="${githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>` +
    `<a class="code-ref-local" href="${localUrl}" download>دریافت فایل</a>` +
    `</span>`
  )
}
