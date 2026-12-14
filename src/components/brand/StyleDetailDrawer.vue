<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { HairStyle } from '@/types'
import { hairStyles } from '@/data/styles'
import HairIllustration from './HairIllustration.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    style?: HairStyle | null
    isTarget?: boolean
  }>(),
  { style: null, isTarget: false },
)

const emit = defineEmits<{
  (e: 'update:modelValue', val: boolean): void
  (e: 'set-target', style: HairStyle): void
}>()

const router = useRouter()

const indexCode = computed(() => {
  if (!props.style) return '01'
  return String(hairStyles.findIndex((s) => s.id === props.style!.id) + 1).padStart(2, '0')
})

function goRoadmap() {
  emit('update:modelValue', false)
  router.push('/roadmap')
}
</script>

<template>
  <el-drawer
    :model-value="modelValue"
    direction="rtl"
    size="min(560px, 100%)"
    :with-header="false"
    destroy-on-close
    class="style-drawer"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div v-if="style" class="style-drawer__inner">
      <div class="style-drawer__hero">
        <HairIllustration :variant="style.illustration" :accent="style.accent" :code="indexCode" />
        <button class="style-drawer__close" aria-label="关闭" @click="emit('update:modelValue', false)">✕</button>
        <div class="style-drawer__hero-info">
          <span class="mc-slash-tag">{{ style.category }} · {{ style.englishName }}</span>
          <h2>{{ style.name }}</h2>
        </div>
      </div>

      <div class="style-drawer__content">
        <div class="spec-grid">
          <div class="spec-cell">
            <span class="spec-label">目标长度</span>
            <strong>{{ style.targetLength }}</strong>
          </div>
          <div class="spec-cell">
            <span class="spec-label">预计周期</span>
            <strong>{{ style.periodLabel }}</strong>
          </div>
          <div class="spec-cell">
            <span class="spec-label">打理难度</span>
            <strong>{{ '★'.repeat(style.difficulty) }}{{ '☆'.repeat(5 - style.difficulty) }}</strong>
          </div>
        </div>

        <section class="drawer-section">
          <h4>发型解析</h4>
          <p>{{ style.description }}</p>
        </section>

        <section class="drawer-section">
          <h4>适配特征</h4>
          <div class="tag-row">
            <span class="row-label">脸型</span>
            <el-tag v-for="f in style.faceShapes" :key="f" size="small" type="primary">{{ f }}</el-tag>
          </div>
          <div class="tag-row">
            <span class="row-label">发质</span>
            <el-tag v-for="t in style.hairTextures" :key="t" size="small" effect="plain">{{ t }}</el-tag>
          </div>
        </section>

        <section class="drawer-section">
          <div class="section-head">
            <h4>明星 / 人物参考</h4>
            <span class="ref-hint">风格化示范 · 已预留实拍替换位</span>
          </div>
          <div class="celeb-list">
            <div v-for="(celeb, i) in style.celebrities" :key="celeb.name" class="celeb-item">
              <div class="celeb-avatar" :style="{ borderColor: style.accent }">
                <svg viewBox="0 0 40 40" width="40" height="40">
                  <circle cx="20" cy="20" r="19" fill="#1D222B" />
                  <circle cx="20" cy="16" r="6" fill="#3A322C" />
                  <path d="M9 34C10 26 30 26 31 34" fill="#3A322C" />
                  <path :d="`M13 18 C12 10 28 10 27 18 C25 12 15 12 13 18Z`" :fill="style.accent" opacity="0.85" />
                </svg>
                <span class="celeb-index">0{{ i + 1 }}</span>
              </div>
              <div class="celeb-info">
                <strong>{{ celeb.name }}</strong>
                <span>{{ celeb.note }}</span>
              </div>
            </div>
          </div>
        </section>

        <section class="drawer-section">
          <h4>打理与养护要点</h4>
          <ul class="tip-list">
            <li v-for="(tip, i) in style.careTips" :key="i">{{ tip }}</li>
          </ul>
        </section>
      </div>

      <div class="style-drawer__footer">
        <el-button text @click="goRoadmap">查看阶段攻略 →</el-button>
        <el-button
          type="primary"
          size="large"
          :plain="isTarget"
          @click="emit('set-target', style)"
        >
          {{ isTarget ? '★ 已是我的目标发型' : '设为我的蓄发目标' }}
        </el-button>
      </div>
    </div>
  </el-drawer>
</template>

<style scoped lang="scss">
.style-drawer {
  &__inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    position: relative;
  }

  &__hero {
    position: relative;
    height: 320px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--mc-line);

    :deep(.hair-illustration) {
      height: 100%;
      svg {
        transform: scale(1.15) translateY(12px);
      }
    }
  }

  &__close {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 5;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid var(--mc-line-light);
    background: rgba(11, 13, 16, 0.7);
    color: var(--mc-ivory);
    cursor: pointer;
    backdrop-filter: blur(6px);
    transition: all 0.2s;

    &:hover {
      border-color: var(--mc-copper);
      color: var(--mc-copper-light);
      transform: rotate(90deg);
    }
  }

  &__hero-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 48px 28px 20px;
    background: linear-gradient(to top, var(--mc-charcoal), transparent);

    h2 {
      font-size: 28px;
      font-weight: 800;
      color: var(--mc-ivory);
      margin-top: 10px;
      letter-spacing: 0.03em;
    }
  }

  &__content {
    flex: 1;
    overflow-y: auto;
    padding: 24px 28px 32px;
  }

  .spec-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);
    overflow: hidden;
    margin-bottom: 28px;

    .spec-cell {
      background: var(--mc-slate);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-right: 1px solid var(--mc-line);

      &:last-child {
        border-right: none;
      }

      .spec-label {
        font-size: 11px;
        color: var(--mc-muted);
      }

      strong {
        font-size: 14px;
        color: var(--mc-copper-light);
      }
    }
  }

  .drawer-section {
    margin-bottom: 28px;

    h4 {
      font-size: 15px;
      font-weight: 700;
      color: var(--mc-ivory);
      margin-bottom: 12px;
      letter-spacing: 0.04em;
      display: flex;
      align-items: center;
      gap: 8px;

      &::before {
        content: '';
        width: 3px;
        height: 14px;
        background: var(--mc-copper);
      }
    }

    p {
      font-size: 14px;
      line-height: 1.85;
      color: var(--mc-silver);
    }
  }

  .section-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;

    .ref-hint {
      font-size: 11px;
      color: var(--mc-muted);
    }
  }

  .tag-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 10px;

    .row-label {
      font-size: 12px;
      color: var(--mc-muted);
      width: 36px;
    }
  }

  .celeb-list {
    display: grid;
    gap: 10px;
  }

  .celeb-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 14px;
    background: var(--mc-slate);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);

    .celeb-avatar {
      position: relative;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid;
      overflow: hidden;
      flex-shrink: 0;

      .celeb-index {
        position: absolute;
        bottom: 0;
        right: 0;
        font-size: 9px;
        background: var(--mc-obsidian);
        color: var(--mc-copper);
        padding: 0 3px;
      }
    }

    .celeb-info {
      display: flex;
      flex-direction: column;
      gap: 3px;

      strong {
        font-size: 14px;
        color: var(--mc-ivory);
      }

      span {
        font-size: 12px;
        color: var(--mc-silver);
      }
    }
  }

  .tip-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;

    li {
      position: relative;
      padding-left: 18px;
      font-size: 13px;
      line-height: 1.75;
      color: var(--mc-silver);

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 8px;
        width: 6px;
        height: 6px;
        border: 1px solid var(--mc-copper);
        transform: rotate(45deg);
      }
    }
  }

  &__footer {
    padding: 16px 28px;
    border-top: 1px solid var(--mc-line);
    background: var(--mc-charcoal);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
}
</style>
