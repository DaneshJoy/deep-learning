<script setup>
import { computed } from 'vue'
import course from '../../../course.json'
import { renderCodeRef } from '../../../scripts/code-links.mjs'

const props = defineProps({
  file: { type: String, required: true }
})

const html = computed(() => renderCodeRef(course, props.file))
</script>

<template>
  <span v-html="html"></span>
</template>
