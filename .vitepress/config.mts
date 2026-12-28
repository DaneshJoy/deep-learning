import { defineConfig } from 'vitepress'
import { katex } from '@mdit/plugin-katex'
import postcssRtlcss from 'postcss-rtlcss'
import { readFileSync } from 'node:fs'
import { compileLessonHtml } from '../scripts/compile-html.mjs'
import course from '../course.json'

const base = `/courses/${course.id}/`

const faNum = (n: number) =>
  String(n).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

const mainLessons = course.lessons.filter((lesson) => !lesson.kind)
const setupLessons = course.lessons.filter((lesson) => lesson.kind === 'setup')
const appendixLessons = course.lessons.filter((lesson) => lesson.kind === 'appendix')
const guideLessons = course.lessons.filter((lesson) => lesson.kind === 'guide')
const lessonLink = (lesson) => '/' + lesson.file.replace(/\.md$/, '.html')

const sidebar = [
  ...(setupLessons.length
    ? [{
        text: 'آماده‌سازی',
        items: setupLessons.map((lesson) => ({
          text: lesson.title.fa,
          link: lessonLink(lesson)
        }))
      }]
    : []),
  ...(mainLessons.length
    ? [{
        text: 'جلسه‌ها',
        items: mainLessons.map((lesson, index) => ({
          text: `${faNum(index + 1)}. ${lesson.title.fa}`,
          link: lessonLink(lesson)
        }))
      }]
    : []),
  ...(appendixLessons.length
    ? [{
        text: 'ضمیمه',
        items: appendixLessons.map((lesson) => ({
          text: lesson.title.fa,
          link: lessonLink(lesson)
        }))
      }]
    : []),
  {
    text: 'راهنما',
    items: [
      ...guideLessons.map((lesson) => ({
        text: lesson.title.fa,
        link: lessonLink(lesson)
      })),
      ...(guideLessons.length ? [] : [{ text: 'کدهای دوره', link: '/code/README.html' }])
    ]
  }
]

export default defineConfig({
  lang: 'fa-IR',
  dir: 'rtl',
  title: course.title.fa,
  description: course.summary.fa,
  base,
  srcDir: 'docs',
  cleanUrls: false,
  appearance: false,
  // Apply the stored theme and sidebar state before first paint.
  head: [
    ['script', {}, "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var r=document.documentElement;r.dataset.theme=t;if(t==='dark')r.classList.add('dark')}catch(e){}"],
    ['script', {}, "try{if(localStorage.getItem('vp-sidebar-collapsed')==='1')document.documentElement.classList.add('sidebar-collapsed')}catch(e){}"],
    // The course root is the static card landing (outside VitePress), so the nav
    // title must do a full navigation instead of routing to the VitePress index.
    ['script', {}, "document.addEventListener('click',function(e){if(e.button!==0||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;var a=e.target instanceof Element&&e.target.closest('.VPNavBarTitle a');if(!a||new URL(a.href,location.href).origin!==location.origin)return;e.preventDefault();location.assign(a.href)},true)"]
  ],
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' },
    codeCopyButtonTitle: 'کپی',
    config(md) {
      // "all" keeps $...$ / $$...$$ and adds the \(...\) / \[...\] form.
      md.use(katex, { throwOnError: true, delimiters: 'all' })
      // @mdit/plugin-katex catches KaTeX ParseError and emits .katex-error, so
      // throwOnError alone never fails the build; turn bad formulas into errors.
      const failOnKatexError = (name) => {
        const rule = md.renderer.rules[name]
        md.renderer.rules[name] = (tokens, idx, options, env, self) => {
          const result = rule(tokens, idx, options, env, self)
          if (result.includes('katex-error')) {
            throw new Error('KaTeX parse error: ' + tokens[idx].content)
          }
          return result
        }
      }
      failOnKatexError('math_inline')
      failOnKatexError('math_block')

      const defaultFence = md.renderer.rules.fence
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim().split(/\s+/)[0] === 'mermaid') {
          return `<Mermaid source="${encodeURIComponent(token.content)}" />`
        }
        return defaultFence(tokens, idx, options, env, self)
      }
    }
  },
  vite: {
    plugins: [
      {
        // Compile lesson HTML fragments at build time so the ?raw string
        // HtmlLesson renders is identical on SSR and client and parse5 stays out
        // of the client bundle. Must run before Vite's own ?raw loader.
        name: 'compile-lesson-html-raw',
        enforce: 'pre',
        load(id) {
          if (id.endsWith('.html?raw') && id.replace(/\\/g, '/').includes('/docs/lessons/html/')) {
            const source = readFileSync(id.slice(0, -'raw'.length - 1), 'utf8')
            return `export default ${JSON.stringify(compileLessonHtml(source, course))}`
          }
        }
      },
      {
        // KaTeX CSS is positionally exact (absolute/relative margins); rtlcss mirroring
        // shifts math internals, so keep it byte-identical to upstream. enforce:pre is
        // required: normal-enforce plugins run after Vite's core css plugin.
        name: 'rtlcss-ignore-katex-css',
        enforce: 'pre',
        transform(code, id) {
          if (id.includes('katex.min.css')) {
            return `/*rtl:begin:ignore*/\n${code}\n/*rtl:end:ignore*/\n`
          }
        }
      }
    ],
    css: {
      postcss: {
        plugins: [
          postcssRtlcss({
            ltrPrefix: ':where([dir="ltr"])',
            rtlPrefix: ':where([dir="rtl"])'
          })
        ]
      }
    }
  },
  themeConfig: {
    sidebar,
    outline: { label: 'در این صفحه', level: [2, 3] },
    aside: false,
    docFooter: { prev: 'قبلی', next: 'بعدی' },
    darkModeSwitchLabel: 'تم',
    sidebarMenuLabel: 'فهرست',
    returnToTopLabel: 'بازگشت به بالا'
  }
})
