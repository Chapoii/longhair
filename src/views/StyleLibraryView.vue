<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { HairStyle } from '@/types'
import { hairStyles, styleCategories, faceShapeFilters } from '@/data/styles'
import { useJourneyStore } from '@/stores/journey'
import HairStyleCard from '@/components/brand/HairStyleCard.vue'
import StyleDetailDrawer from '@/components/brand/StyleDetailDrawer.vue'
import HairIllustration from '@/components/brand/HairIllustration.vue'

const router = useRouter()
const journey = useJourneyStore()

const activeCategory = ref<(typeof styleCategories)[number]>('全部')
const activeFace = ref<(typeof faceShapeFilters)[number]>('全部脸型')
const sortBy = ref<'default' | 'duration' | 'difficulty'>('default')

const drawerVisible = ref(false)
const activeStyle = ref<HairStyle | null>(null)

const contractDialogVisible = ref(false)
const pendingStyle = ref<HairStyle | null>(null)
const contractDate = ref<string>(new Date().toISOString().slice(0, 10))

const filteredStyles = computed(() => {
  let list = hairStyles.filter((s) => {
    const matchCat = activeCategory.value === '全部' || s.category === activeCategory.value
    const matchFace = activeFace.value === '全部脸型' || s.faceShapes.includes(activeFace.value)
    return matchCat && matchFace
  })

  if (sortBy.value === 'duration') {
    list = [...list].sort((a, b) => a.minMonths - b.minMonths)
  } else if (sortBy.value === 'difficulty') {
    list = [...list].sort((a, b) => a.difficulty - b.difficulty)
  }
  return list
})

function openDetail(style: HairStyle) {
  activeStyle.value = style
  drawerVisible.value = true
}

function promptSetTarget(style: HairStyle) {
  if (journey.targetStyleId === style.id) {
    router.push('/tracker')
    return
  }
  pendingStyle.value = style
  contractDate.value = journey.startDate ?? new Date().toISOString().slice(0, 10)
  contractDialogVisible.value = true
}

function confirmContract() {
  if (!pendingStyle.value || !contractDate.value) return
  if (journey.startDate) {
    journey.setTargetStyle(pendingStyle.value.id)
  } else {
    journey.setTargetStyle(pendingStyle.value.id, contractDate.value)
  }
  contractDialogVisible.value = false
  drawerVisible.value = false
  ElMessage.success(`已设定目标：${pendingStyle.value.name}，蓄发契约生效！`)
  router.push('/tracker')
}
</script>

<template>
  <div class="styles-view">
    <section class="page-hero">
      <div class="mc-container">
        <span class="mc-eyebrow">Step 01 · Target Styles</span>
        <h1 class="mc-display-title">选定你的目标发型</h1>
        <p class="page-hero__desc">
          先看见终点，再走好脚下的每一步。以下是 8 款经过验证的男士长发模板，<br class="desktop-br" />
          结合脸型、发质与打理成本，找到你愿意为之坚持 1-2 年的那一款。
        </p>
      </div>
    </section>

    <section class="mc-container filter-bar">
      <div class="filter-bar__row">
        <el-radio-group v-model="activeCategory" size="default">
          <el-radio-button v-for="cat in styleCategories" :key="cat" :value="cat">
            {{ cat }}
          </el-radio-button>
        </el-radio-group>
      </div>
      <div class="filter-bar__selects">
        <el-select v-model="activeFace" style="width: 140px" aria-label="按脸型筛选">
          <el-option v-for="face in faceShapeFilters" :key="face" :label="face" :value="face" />
        </el-select>
        <el-select v-model="sortBy" style="width: 160px" aria-label="排序方式">
          <el-option label="默认推荐排序" value="default" />
          <el-option label="养成周期：短 → 长" value="duration" />
          <el-option label="打理难度：低 → 高" value="difficulty" />
        </el-select>
        <span class="result-count">共 <strong>{{ filteredStyles.length }}</strong> 款目标</span>
      </div>
    </section>

    <section class="mc-container styles-content">
      <div v-if="filteredStyles.length" class="styles-grid">
        <HairStyleCard
          v-for="style in filteredStyles"
          :key="style.id"
          :style="style"
          :is-target="journey.targetStyleId === style.id"
          @select="openDetail"
          @set-target="promptSetTarget"
        />
      </div>
      <el-empty v-else description="该脸型下暂无完全匹配的模板，试试切换「全部脸型」查看通用款" />
    </section>

    <!-- TIPS BANNER -->
    <section class="mc-container selection-guide">
      <div class="selection-guide__inner mc-card">
        <div class="guide-item">
          <span class="guide-num">Q1</span>
          <div>
            <h4>完全不想烫染，能留长发吗？</h4>
            <p>完全可以。武士束发、复古背头、港风侧分与及肩直发都无需烫染，原生黑直发反而更有质感。</p>
          </div>
        </div>
        <div class="guide-item">
          <span class="guide-num">Q2</span>
          <div>
            <h4>细软塌发质适合什么？</h4>
            <p>避开厚重齐刘海，优先选择微分窗帘头或复古背头，配合海盐喷雾与吹风机制造根部支撑。</p>
          </div>
        </div>
        <div class="guide-item">
          <span class="guide-num">Q3</span>
          <div>
            <h4>不确定选哪款怎么办？</h4>
            <p>推荐从「都市武士束发」开始。它的尴尬期最短、可披可束，后期随时能转向狼尾或及肩长发。</p>
          </div>
        </div>
      </div>
    </section>

    <StyleDetailDrawer
      v-model="drawerVisible"
      :style="activeStyle"
      :is-target="activeStyle?.id === journey.targetStyleId"
      @set-target="promptSetTarget"
    />

    <!-- CONTRACT DIALOG -->
    <el-dialog
      v-model="contractDialogVisible"
      title="立下你的蓄发契约"
      width="min(480px, 92%)"
      align-center
    >
      <div v-if="pendingStyle" class="contract-dialog">
        <div class="contract-dialog__preview">
          <div class="contract-dialog__thumb">
            <HairIllustration :variant="pendingStyle.illustration" :accent="pendingStyle.accent" code="GO" />
          </div>
          <div>
            <h3>{{ pendingStyle.name }}</h3>
            <p>{{ pendingStyle.englishName }}</p>
            <div class="contract-meta">
              <span>目标长度：{{ pendingStyle.targetLength }}</span>
              <span>预计周期：{{ pendingStyle.periodLabel }}</span>
            </div>
          </div>
        </div>

        <div v-if="!journey.startDate" class="contract-dialog__date">
          <label>你的蓄发起始日期</label>
          <el-date-picker
            v-model="contractDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择开始留长发的日期"
            style="width: 100%"
            :clearable="false"
          />
          <p class="date-hint">* 如果之前已经开始留了，可以选择过去的日期，系统会自动计算你当前的阶段。</p>
        </div>
        <div v-else class="contract-dialog__keep-date">
          将保留你的原始蓄发起始日（{{ journey.startDate }}），仅更新目标发型。
        </div>
      </div>
      <template #footer>
        <el-button @click="contractDialogVisible = false">再想想</el-button>
        <el-button type="primary" :disabled="!contractDate" @click="confirmContract">
          确认，开始蓄发 →
        </el-button>
      </template>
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

  &__selects {
    display: flex;
    align-items: center;
    gap: 12px;

    .result-count {
      font-size: 13px;
      color: var(--mc-muted);
      margin-left: 8px;

      strong {
        color: var(--mc-copper);
      }
    }
  }
}

.styles-content {
  min-height: 480px;
}

.styles-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.selection-guide {
  margin-top: 56px;

  &__inner {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
    padding: 28px 32px;
  }

  .guide-item {
    display: flex;
    gap: 14px;
    align-items: flex-start;

    .guide-num {
      font-family: var(--mc-font-display);
      font-size: 18px;
      font-weight: 800;
      color: var(--mc-copper);
      line-height: 1.3;
    }

    h4 {
      font-size: 14px;
      color: var(--mc-ivory);
      margin-bottom: 8px;
    }

    p {
      font-size: 12px;
      line-height: 1.75;
      color: var(--mc-silver);
    }
  }
}

.contract-dialog {
  &__preview {
    display: flex;
    gap: 16px;
    align-items: center;
    padding: 14px;
    background: var(--mc-slate);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);
  }

  &__thumb {
    width: 88px;
    height: 104px;
    flex-shrink: 0;
    border-radius: 4px;
    overflow: hidden;
  }

  h3 {
    font-size: 18px;
    color: var(--mc-ivory);
  }

  p {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 12px;
    color: var(--mc-copper);
    margin-top: 3px;
  }

  .contract-meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 10px;
    font-size: 12px;
    color: var(--mc-silver);
  }

  &__date {
    margin-top: 20px;

    label {
      display: block;
      font-size: 13px;
      color: var(--mc-ivory);
      margin-bottom: 8px;
    }

    .date-hint {
      font-size: 11px;
      line-height: 1.6;
      color: var(--mc-muted);
      margin-top: 8px;
    }
  }

  &__keep-date {
    margin-top: 16px;
    font-size: 12px;
    color: var(--mc-silver);
    padding: 10px 12px;
    border-left: 2px solid var(--mc-copper);
    background: var(--mc-copper-glow);
  }
}

@media (max-width: 1100px) {
  .styles-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 860px) {
  .styles-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .selection-guide__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .styles-grid {
    grid-template-columns: 1fr;
  }
  .desktop-br {
    display: none;
  }
}
</style>
