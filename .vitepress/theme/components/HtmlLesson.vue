<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { mountLessonRuntime } from '../lesson-runtime'

const props = defineProps({
  id: { type: String, required: true }
})

const fragments = import.meta.glob('../../../docs/lessons/html/*.html', {
  query: '?raw',
  import: 'default',
  eager: true
})
// The ?raw strings are already allowlist-sanitized and KaTeX-compiled at build
// time in .vitepress/config.mts. Lesson scripts are ES modules exporting
// mount(root, context) / unmount(root, context).
const scripts = import.meta.glob('../../../src/lessons/*.js')

const { isDark } = useData()
const el = ref(null)
const html = computed(() => fragments[`../../../docs/lessons/html/${props.id}.html`] ?? '')

let active = true
let stopWatch
let cleanupRuntime
let lessonModule

onMounted(async () => {
  const root = el.value
  if (!root) return
  cleanupRuntime = mountLessonRuntime(root)

  stopWatch = watch(isDark, async () => {
    await nextTick()
    if (root.isConnected) document.dispatchEvent(new Event('themechange'))
  })

  const load = scripts[`../../../src/lessons/${props.id}.js`]
  if (!load) return
  try {
    lessonModule = await load()
    if (!active || !root.isConnected) return
    lessonModule.mount?.(root, { id: props.id })
  } catch (error) {
    console.error(`[dl lesson] ${props.id}`, error)
  }
})

onUnmounted(() => {
  active = false
  stopWatch?.()
  cleanupRuntime?.()
  try {
    if (el.value) lessonModule?.unmount?.(el.value, { id: props.id })
  } catch (error) {
    console.error(`[dl lesson] ${props.id}`, error)
  }
  lessonModule = null
})
</script>

<template>
  <div v-if="html" ref="el" class="html-lesson" :data-lesson-id="id" v-html="html"></div>
  <p v-else class="html-lesson-missing" role="alert">
    منبع این جلسهٔ HTML پیدا نشد: {{ id }}
  </p>
</template>
