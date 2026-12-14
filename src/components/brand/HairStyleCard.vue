<script setup lang="ts">
import { computed } from 'vue'
import type { HairStyle } from '@/types'
import { hairStyles } from '@/data/styles'
import HairIllustration from './HairIllustration.vue'

const props = defineProps<{
  style: HairStyle
  isTarget?: boolean
}>()

const emit = defineEmits<{
  (e: 'select', style: HairStyle): void
  (e: 'set-target', style: HairStyle): void
}>()

const indexCode = computed(() => {
  const idx = hairStyles.findIndex((s) => s.id === props.style.id)
  return String(idx + 1).padStart(2, '0')
})
</script>

<template>
  <article class="style-card mc-card mc-card--interactive" @click="emit('select', style)">
    <div class="style-card__visual">
      <HairIllustration :variant="style.illustration" :accent="style.accent" :code="indexCode" />
      <div class="style-card__top-tags">
        <span class="mc-slash-tag">{{ style.category }}</span>
        <span v-if="isTarget" class="style-card__target-flag">
          <span class="star">★</span> 我的目标
        </span>
      </div>
      <div class="style-card__overlay">
        <span>查看完整档案与明星参考</span>
        <span class="arrow">→</span>
      </div>
    </div>

    <div class="style-card__body">
      <div class="style-card__header">
        <div>
          <h3 class="style-card__title">{{ style.name }}</h3>
          <p class="style-card__en">{{ style.englishName }}</p>
        </div>
      </div>

      <p class="style-card__desc">{{ style.description }}</p>

      <div class="style-card__meta">
        <div class="meta-item">
          <span class="meta-label">目标长度</span>
          <span class="meta-value">{{ style.targetLength }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">预计周期</span>
          <span class="meta-value">{{ style.periodLabel }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">打理难度</span>
          <span class="meta-dots">
            <i v-for="n in 5" :key="n" :class="{ active: n <= style.difficulty }" />
          </span>
        </div>
      </div>

      <div class="style-card__footer">
        <div class="style-card__faces">
          <span v-for="face in style.faceShapes.slice(0, 3)" :key="face" class="face-chip">{{ face }}</span>
        </div>
        <el-button
          size="small"
          :type="isTarget ? 'default' : 'primary'"
          :plain="isTarget"
          @click.stop="emit('set-target', style)"
        >
          {{ isTarget ? '当前目标' : '设为目标' }}
        </el-button>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.style-card {
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;

  &__visual {
    position: relative;
    aspect-ratio: 5 / 5.4;
    overflow: hidden;

    :deep(.hair-illustration) {
      height: 100%;
    }
  }

  &:hover &__visual :deep(.hair-illustration__svg) {
    transform: scale(1.035);
  }

  &__top-tags {
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 2;
  }

  &__target-flag {
    font-size: 11px;
    font-weight: 600;
    color: #14100b;
    background: var(--mc-copper);
    padding: 3px 8px;
    border-radius: 2px;
    letter-spacing: 0.04em;

    .star {
      margin-right: 2px;
    }
  }

  &__overlay {
    position: absolute;
    inset: auto 0 0 0;
    padding: 28px 16px 14px;
    background: linear-gradient(to top, rgba(11, 13, 16, 0.92), transparent);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--mc-copper-light);
    letter-spacing: 0.04em;
    opacity: 0;
    transform: translateY(8px);
    transition: all 0.3s var(--mc-ease);
    z-index: 2;

    .arrow {
      font-size: 16px;
    }
  }

  &:hover &__overlay {
    opacity: 1;
    transform: translateY(0);
  }

  &__body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 12px;
  }

  &__title {
    font-size: 18px;
    font-weight: 700;
    color: var(--mc-ivory);
    letter-spacing: 0.02em;
  }

  &__en {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 12px;
    color: var(--mc-copper);
    margin-top: 3px;
    letter-spacing: 0.04em;
  }

  &__desc {
    font-size: 13px;
    line-height: 1.7;
    color: var(--mc-silver);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1;
  }

  &__meta {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 8px;
    padding: 12px 0;
    border-top: 1px solid var(--mc-line);
    border-bottom: 1px solid var(--mc-line);

    .meta-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .meta-label {
      font-size: 11px;
      color: var(--mc-muted);
    }

    .meta-value {
      font-size: 12px;
      font-weight: 600;
      color: var(--mc-ivory);
    }

    .meta-dots {
      display: flex;
      gap: 3px;
      padding-top: 4px;

      i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--mc-line-light);

        &.active {
          background: var(--mc-copper);
        }
      }
    }
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__faces {
    display: flex;
    gap: 6px;

    .face-chip {
      font-size: 11px;
      color: var(--mc-silver);
      background: var(--mc-slate);
      padding: 2px 7px;
      border-radius: 2px;
      border: 1px solid var(--mc-line);
    }
  }
}
</style>
