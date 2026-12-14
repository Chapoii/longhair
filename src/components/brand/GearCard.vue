<script setup lang="ts">
import type { GearItem } from '@/types'
import GearIcon from './GearIcon.vue'
import StageBadge from './StageBadge.vue'

defineProps<{
  gear: GearItem
}>()

const emit = defineEmits<{
  (e: 'view', gear: GearItem): void
}>()
</script>

<template>
  <article class="gear-card mc-card mc-card--interactive" @click="emit('view', gear)">
    <div class="gear-card__top">
      <div class="gear-card__icon">
        <GearIcon :type="gear.icon" :size="30" />
      </div>
      <div class="gear-card__badges">
        <StageBadge v-for="s in gear.stages" :key="s" :stage="s" subtle />
      </div>
    </div>
    <div class="gear-card__body">
      <span class="gear-card__category">{{ gear.category }}装备</span>
      <h3 class="gear-card__name">{{ gear.name }}</h3>
      <p class="gear-card__tagline">{{ gear.tagline }}</p>
      <p class="gear-card__purpose">{{ gear.purpose }}</p>
    </div>
    <div class="gear-card__footer">
      <span>查看佩戴教程与避坑指南</span>
      <span class="arrow">→</span>
    </div>
  </article>
</template>

<style scoped lang="scss">
.gear-card {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  &__icon {
    width: 54px;
    height: 54px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--mc-copper);
    background: var(--mc-copper-glow);
    border: 1px solid var(--mc-copper-border);
    border-radius: var(--mc-radius-sm);
    transition: all 0.3s var(--mc-ease);
  }

  &:hover &__icon {
    background: var(--mc-copper);
    color: #14100b;
    transform: rotate(-5deg);
  }

  &__badges {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  &__body {
    flex: 1;
  }

  &__category {
    font-size: 11px;
    color: var(--mc-muted);
    letter-spacing: 0.1em;
  }

  &__name {
    font-size: 17px;
    font-weight: 700;
    color: var(--mc-ivory);
    margin-top: 4px;
  }

  &__tagline {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 13px;
    color: var(--mc-copper-light);
    margin-top: 4px;
  }

  &__purpose {
    font-size: 13px;
    line-height: 1.7;
    color: var(--mc-silver);
    margin-top: 10px;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 14px;
    border-top: 1px solid var(--mc-line);
    font-size: 12px;
    color: var(--mc-muted);
    transition: color 0.25s;

    .arrow {
      transition: transform 0.25s;
    }
  }

  &:hover &__footer {
    color: var(--mc-copper-light);

    .arrow {
      transform: translateX(4px);
    }
  }
}
</style>
