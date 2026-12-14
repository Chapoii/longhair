<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    percent: number
    size?: number
    strokeWidth?: number
    color?: string
    trackColor?: string
  }>(),
  {
    size: 140,
    strokeWidth: 8,
    color: 'var(--mc-copper)',
    trackColor: 'var(--mc-elevated)',
  },
)

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => circumference.value * (1 - Math.min(100, Math.max(0, props.percent)) / 100))
</script>

<template>
  <div class="progress-ring" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="trackColor"
        :stroke-width="strokeWidth"
      />
      <circle
        class="progress-ring__bar"
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        :transform="`rotate(-90 ${size / 2} ${size / 2})`"
      />
    </svg>
    <div class="progress-ring__content">
      <slot>
        <span class="progress-ring__value">{{ percent }}<small>%</small></span>
      </slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.progress-ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &__bar {
    transition: stroke-dashoffset 0.8s var(--mc-ease);
    filter: drop-shadow(0 0 6px rgba(212, 146, 78, 0.35));
  }

  &__content {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  &__value {
    font-family: var(--mc-font-display);
    font-size: 32px;
    font-weight: 800;
    color: var(--mc-ivory);
    line-height: 1;

    small {
      font-size: 14px;
      color: var(--mc-copper);
      margin-left: 2px;
    }
  }
}
</style>
