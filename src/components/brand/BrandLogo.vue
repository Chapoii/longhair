<script setup lang="ts">
withDefaults(
  defineProps<{
    compact?: boolean
    size?: number
  }>(),
  { compact: false, size: 36 },
)
</script>

<template>
  <div class="brand-logo">
    <svg
      class="brand-logo__mark"
      :width="size"
      :height="size"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="38" height="38" rx="6" stroke="url(#logoStroke)" stroke-width="1.5" />
      <path d="M10 29V12L20 23L30 12V29" stroke="#F2EFE9" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter" />
      <path d="M20 23C20 28 17 31 14 33" stroke="#D4924E" stroke-width="1.5" stroke-linecap="round" />
      <path d="M30 12C30 20 26 26 24 29" stroke="#D4924E" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />
      <defs>
        <linearGradient id="logoStroke" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stop-color="#D4924E" />
          <stop offset="1" stop-color="#2A303B" />
        </linearGradient>
      </defs>
    </svg>
    <div v-if="!compact" class="brand-logo__text">
      <span class="brand-logo__en">MANE</span>
      <span class="brand-logo__dot">·</span>
      <span class="brand-logo__cn">蓄</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;

  &__mark {
    flex-shrink: 0;
    transition: transform 0.3s var(--mc-ease);
  }

  &:hover &__mark {
    transform: rotate(-4deg);
  }

  &__text {
    display: flex;
    align-items: baseline;
    gap: 5px;
    line-height: 1;
  }

  &__en {
    font-family: var(--mc-font-display);
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--mc-ivory);
  }

  &__dot {
    color: var(--mc-copper);
    font-size: 18px;
  }

  &__cn {
    font-size: 18px;
    font-weight: 600;
    color: var(--mc-ivory);
    letter-spacing: 0.05em;
  }
}
</style>
