<script setup lang="ts">
import { computed } from 'vue'
import type { StageId } from '@/types'

const props = defineProps<{
  stage: StageId
  label?: string
  subtle?: boolean
}>()

const stageMeta = computed(() => {
  const map = {
    1: { code: 'P1', name: '短发期', color: 'var(--mc-stage-1)' },
    2: { code: 'P2', name: '尴尬期', color: 'var(--mc-stage-2)' },
    3: { code: 'P3', name: '长发期', color: 'var(--mc-stage-3)' },
  }
  return map[props.stage]
})
</script>

<template>
  <span
    class="stage-badge"
    :class="{ 'stage-badge--subtle': subtle }"
    :style="{ '--stage-color': stageMeta.color }"
  >
    <span class="stage-badge__dot" />
    {{ stageMeta.code }} · {{ label || stageMeta.name }}
  </span>
</template>

<style scoped lang="scss">
.stage-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: var(--mc-radius-xs);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--stage-color);
  background: color-mix(in srgb, var(--stage-color) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--stage-color) 32%, transparent);
  white-space: nowrap;

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--stage-color);
    box-shadow: 0 0 6px var(--stage-color);
  }

  &--subtle {
    background: transparent;
    border-color: var(--mc-line);
    color: var(--mc-silver);
    .stage-badge__dot {
      box-shadow: none;
    }
  }
}
</style>
