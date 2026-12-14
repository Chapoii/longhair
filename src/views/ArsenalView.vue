<script setup lang="ts">
import { computed, ref } from 'vue'
import { WarningFilled } from '@element-plus/icons-vue'
import type { GearItem, StageId } from '@/types'
import { gearItems, gearCategories } from '@/data/arsenal'
import GearCard from '@/components/brand/GearCard.vue'
import GearIcon from '@/components/brand/GearIcon.vue'
import StageBadge from '@/components/brand/StageBadge.vue'

const activeCategory = ref<(typeof gearCategories)[number]>('全部')
const activeStage = ref<'all' | StageId>('all')

const dialogVisible = ref(false)
const activeGear = ref<GearItem | null>(null)

const filteredGear = computed(() => {
  return gearItems.filter((g) => {
    const matchCat = activeCategory.value === '全部' || g.category === activeCategory.value
    const matchStage = activeStage.value === 'all' || g.stages.includes(activeStage.value)
    return matchCat && matchStage
  })
})

function openGear(gear: GearItem) {
  activeGear.value = gear
  dialogVisible.value = true
}

const rescueFormulas = [
  {
    scene: '晨起扁塌 / 来不及洗头',
    formula: '干发喷雾 / 清水微湿发根 → 低头逆吹 10 秒 → 戴硬挺棒球帽',
    desc: '利用热气流重塑发根支撑，硬顶帽型瞬间拉高颅顶，碎发自然垂落帽檐即可。',
  },
  {
    scene: '刘海遮眼 / 两侧外翘',
    formula: '黄豆大哑光发泥掌心乳化 → 刘海向后斜推 → 鸭嘴夹固定耳侧',
    desc: '不要在发尾堆产品，重点在发根定向。耳侧碎发用扭转+夹住的方式最服帖。',
  },
  {
    scene: '运动健身 / 汗湿贴头皮',
    formula: '透气止汗发箍后推全刘海 → 后脑低马尾 → 运动后及时吹干发根',
    desc: '发箍比帽子更适合高强度运动散热，避免湿发紧贴头皮滋生细菌与异味。',
  },
]
</script>

<template>
  <div class="arsenal-view">
    <section class="page-hero">
      <div class="mc-container">
        <span class="mc-eyebrow">Step 03 · Awkward Stage Arsenal</span>
        <h1 class="mc-display-title">尴尬期生存装备库</h1>
        <p class="page-hero__desc">
          在第 6-12 个月，头发扎不起来、放下去乱翘。别急着一刀剪回短发——<br class="desktop-br" />
          帽子、发箍、发夹与正确的造型品，就是你体面度过尴尬期的武器。
        </p>
      </div>
    </section>

    <section class="mc-container filter-bar">
      <el-radio-group v-model="activeCategory">
        <el-radio-button v-for="cat in gearCategories" :key="cat" :value="cat">
          {{ cat }}
        </el-radio-button>
      </el-radio-group>
      <div class="filter-bar__right">
        <el-select v-model="activeStage" style="width: 150px" aria-label="按阶段筛选">
          <el-option label="全部阶段" value="all" />
          <el-option label="P1 · 短发期" :value="1" />
          <el-option label="P2 · 中长发尴尬期" :value="2" />
          <el-option label="P3 · 长发期" :value="3" />
        </el-select>
        <span class="result-count"><strong>{{ filteredGear.length }}</strong> 件装备</span>
      </div>
    </section>

    <section class="mc-container">
      <div class="gear-grid">
        <GearCard v-for="gear in filteredGear" :key="gear.id" :gear="gear" @view="openGear" />
      </div>
    </section>

    <!-- RESCUE FORMULAS -->
    <section class="mc-container rescue-section">
      <div class="rescue-section__head">
        <span class="mc-eyebrow">Emergency Styling</span>
        <h2 class="mc-display-title">3 个高频尴尬场景急救公式</h2>
      </div>
      <div class="formulas-grid">
        <div v-for="(item, idx) in rescueFormulas" :key="idx" class="formula-card mc-card">
          <div class="formula-card__scene">
            <span class="scene-tag">SCENE 0{{ idx + 1 }}</span>
            <h3>{{ item.scene }}</h3>
          </div>
          <div class="formula-card__formula">
            {{ item.formula }}
          </div>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <!-- GEAR DETAIL DIALOG -->
    <el-dialog
      v-model="dialogVisible"
      width="min(620px, 94%)"
      align-center
      class="gear-dialog"
    >
      <template #header>
        <div v-if="activeGear" class="gear-dialog__header">
          <div class="gear-dialog__icon">
            <GearIcon :type="activeGear.icon" :size="30" />
          </div>
          <div>
            <h3>{{ activeGear.name }}</h3>
            <p>{{ activeGear.englishName }} · {{ activeGear.category }}装备</p>
          </div>
        </div>
      </template>

      <div v-if="activeGear" class="gear-dialog__body">
        <p class="gear-dialog__tagline">“{{ activeGear.tagline }}”</p>

        <div class="gear-dialog__stages">
          <StageBadge v-for="s in activeGear.stages" :key="s" :stage="s" />
        </div>

        <div class="detail-block">
          <h4>核心作用</h4>
          <p>{{ activeGear.purpose }}</p>
        </div>

        <div class="detail-block">
          <h4>佩戴 / 使用教程</h4>
          <p>{{ activeGear.howTo }}</p>
        </div>

        <div class="detail-block">
          <h4>选购要点</h4>
          <ul>
            <li v-for="(tip, i) in activeGear.buyingGuide" :key="i">{{ tip }}</li>
          </ul>
        </div>

        <div class="pitfall-box">
          <div class="pitfall-box__title">
            <el-icon :size="16"><WarningFilled /></el-icon>
            避坑提醒
          </div>
          <p>{{ activeGear.pitfall }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.page-hero {
  padding: 60px 0 32px;

  .mc-display-title {
    margin-top: 14px;
  }

  &__desc {
    margin-top: 16px;
    font-size: 15px;
    line-height: 1.85;
    color: var(--mc-silver);
  }
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--mc-line);
  margin-bottom: 32px;

  &__right {
    display: flex;
    align-items: center;
    gap: 14px;

    .result-count {
      font-size: 13px;
      color: var(--mc-muted);

      strong {
        color: var(--mc-copper);
      }
    }
  }
}

.gear-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.rescue-section {
  margin-top: 72px;

  &__head {
    margin-bottom: 32px;

    .mc-display-title {
      margin-top: 12px;
      font-size: clamp(24px, 3vw, 36px);
    }
  }
}

.formulas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.formula-card {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__scene {
    .scene-tag {
      font-family: var(--mc-font-display);
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--mc-copper);
    }

    h3 {
      font-size: 18px;
      color: var(--mc-ivory);
      margin-top: 6px;
    }
  }

  &__formula {
    padding: 14px;
    background: var(--mc-copper-glow);
    border-left: 2px solid var(--mc-copper);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.7;
    color: var(--mc-copper-light);
  }

  p {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
  }
}

.gear-dialog {
  &__header {
    display: flex;
    align-items: center;
    gap: 14px;

    h3 {
      font-size: 18px;
      color: var(--mc-ivory);
    }

    p {
      font-size: 12px;
      color: var(--mc-muted);
      margin-top: 4px;
    }
  }

  &__icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--mc-copper);
    background: var(--mc-copper-glow);
    border: 1px solid var(--mc-copper-border);
    border-radius: var(--mc-radius-sm);
  }

  &__tagline {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 18px;
    color: var(--mc-copper-light);
    margin-bottom: 12px;
  }

  &__stages {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .detail-block {
    margin-bottom: 22px;

    h4 {
      font-size: 14px;
      color: var(--mc-ivory);
      margin-bottom: 8px;
      padding-left: 10px;
      border-left: 2px solid var(--mc-copper);
    }

    p {
      font-size: 13px;
      line-height: 1.85;
      color: var(--mc-silver);
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 8px;

      li {
        position: relative;
        padding-left: 16px;
        font-size: 13px;
        line-height: 1.7;
        color: var(--mc-silver);

        &::before {
          content: '·';
          position: absolute;
          left: 2px;
          color: var(--mc-copper);
          font-weight: 900;
        }
      }
    }
  }

  .pitfall-box {
    padding: 14px 16px;
    background: rgba(201, 106, 90, 0.07);
    border: 1px solid rgba(201, 106, 90, 0.25);
    border-radius: var(--mc-radius-sm);

    &__title {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #E09182;
      margin-bottom: 6px;
    }

    p {
      font-size: 12px;
      line-height: 1.75;
      color: var(--mc-silver);
    }
  }
}

@media (max-width: 1100px) {
  .gear-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 860px) {
  .gear-grid,
  .formulas-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 580px) {
  .gear-grid,
  .formulas-grid {
    grid-template-columns: 1fr;
  }
  .desktop-br {
    display: none;
  }
}
</style>
