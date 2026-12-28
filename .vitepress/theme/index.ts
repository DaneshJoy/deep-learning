import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import 'katex/dist/katex.min.css'
import './styles/custom.css'
import './styles/lesson.css'
import './styles/dl.css'
import Mermaid from './components/Mermaid.vue'
import ChartJs from './components/ChartJs.vue'
import Ltr from './components/Ltr.vue'
import HtmlLesson from './components/HtmlLesson.vue'
import CodeLink from './components/CodeLink.vue'
import SidebarToggle from './components/SidebarToggle.vue'
import ThemeToggle from './components/ThemeToggle.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'sidebar-nav-before': () => h(SidebarToggle, { mode: 'inside' }),
    'layout-bottom': () => h(SidebarToggle, { mode: 'edge' }),
    'nav-bar-content-after': () => h('div', { class: 'nav-toggles' }, [
      h(ThemeToggle)
    ])
  }),
  enhanceApp({ app }) {
    app.component('Mermaid', Mermaid)
    app.component('ChartJs', ChartJs)
    app.component('Ltr', Ltr)
    app.component('HtmlLesson', HtmlLesson)
    app.component('CodeLink', CodeLink)
  }
} satisfies Theme
