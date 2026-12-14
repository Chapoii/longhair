<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Check, Close, Trophy } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { growthStages } from '@/data/roadmap'
import { gearItems } from '@/data/arsenal'
import { useJourneyStore } from '@/stores/journey'
import StageBadge from '@/components/brand/StageBadge.vue'
import ScriptCopyCard from '@/components/brand/ScriptCopyCard.vue'

const route = useRoute()
const router = useRouter()
const journey = useJourneyStore()

const activePhase = ref(1)

function scrollToPhase(id: number) {
  activePhase.value = id
  const el = document.getElementById(`phase-${id}`)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 92
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function toggleMilestone(month: number) {
  if (!journey.startDate) {
    ElMessage.info('先在「蓄发档案」设定起始日期，即可解锁里程碑打卡')
    router.push('/tracker')
    return
  }
  journey.toggleMilestone(month)
}

function getGearName(id: string) {
  return gearItems.find((g) => g.id === id)?.name ?? id
}

onMounted(() => {
  if (journey.startDate) activePhase.value = journey.currentStage.id
  if (route.hash) {
    const id = Number(route.hash.replace('#phase-', ''))
    if (id >= 1 && id <= 3) {
      setTimeout(() => scrollToPhase(id), 80)
    }
  }
})
</script>

<template>
  <div class="roadmap-view">
    <section class="page-hero">
      <div class="mc-container">
        <span class="mc-eyebrow">Step 02 · Growth Roadmap</span>
        <h1 class="mc-display-title">1-2 年三阶段成长路线</h1>
        <p class="page-hero__desc">
          头发平均每月生长 1.0 - 1.5cm。把 24 个月拆解为可执行的阶段任务：<br class="desktop-br" />
          前期克制修剪，中期用工具过渡，后期专注发质养成。
        </p>
      </div>
    </section>

    <!-- STAGE NAVIGATOR -->
    <div class="phase-nav-wrap">
      <div class="mc-container">
        <div class="phase-nav">
          <button
            v-for="stage in growthStages"
            :key="stage.id"
            class="phase-nav__item"
            :class="{ 'is-active': activePhase === stage.id }"
            :style="{ '--stage-color': stage.color }"
            @click="scrollToPhase(stage.id)"
          >
            <span class="phase-nav__code">0{{ stage.id }}</span>
            <div class="phase-nav__text">
              <strong>{{ stage.name }}</strong>
              <span>{{ stage.months }}</span>
            </div>
            <span v-if="journey.startDate && journey.currentStage.id === stage.id" class="phase-nav__current">
              你在这里
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- STAGE DETAILS -->
    <section class="mc-container stages-detail">
      <article
        v-for="stage in growthStages"
        :id="`phase-${stage.id}`"
        :key="stage.id"
        class="phase-block"
        :style="{ '--stage-color': stage.color }"
      >
        <div class="phase-block__header">
          <div class="phase-block__num-col">
            <span class="mc-outline-number phase-block__big-num">0{{ stage.id }}</span>
            <span class="phase-block__code">{{ stage.code }}</span>
          </div>
          <div class="phase-block__intro">
            <div class="phase-block__badges">
              <StageBadge :stage="stage.id" :label="stage.months" />
              <span class="length-badge">长度参考：{{ stage.lengthRange }}</span>
            </div>
            <h2 class="phase-block__title">{{ stage.name }} <small>{{ stage.subName }}</small></h2>
            <p class="phase-block__slogan">“{{ stage.slogan }}”</p>
            <p class="phase-block__desc">{{ stage.description }}</p>
            <div class="phase-block__challenges">
              <span class="label">本阶段挑战：</span>
              <span v-for="c in stage.challenges" :key="c" class="c-chip">{{ c }}</span>
            </div>
          </div>
        </div>

        <!-- DO / DON'T -->
        <div class="dos-donts">
          <div class="dd-card dd-card--do">
            <h3><el-icon :size="18"><Check /></el-icon> 正确姿势 · DO</h3>
            <ul>
              <li v-for="(item, i) in stage.dos" :key="i">{{ item }}</li>
            </ul>
          </div>
          <div class="dd-card dd-card--dont">
            <h3><el-icon :size="18"><Close /></el-icon> 避雷红线 · DON'T</h3>
            <ul>
              <li v-for="(item, i) in stage.donts" :key="i">{{ item }}</li>
            </ul>
          </div>
        </div>

        <!-- MILESTONES -->
        <div class="milestones-section">
          <h3 class="sub-title">
            月度里程碑
            <span v-if="journey.startDate" class="sub-hint">点击卡片可标记达成</span>
          </h3>
          <div class="milestones-grid">
            <div
              v-for="m in stage.milestones"
              :key="m.month"
              class="milestone-card"
              :class="{
                'is-reached': journey.startDate && journey.currentMonth >= m.month,
                'is-done': journey.completedMilestones.includes(m.month),
              }"
              @click="toggleMilestone(m.month)"
            >
              <div class="milestone-card__head">
                <span class="milestone-card__month">MONTH {{ String(m.month).padStart(2, '0') }}</span>
                <el-icon v-if="journey.completedMilestones.includes(m.month)" class="trophy" :size="18">
                  <Trophy />
                </el-icon>
                <span v-else-if="journey.startDate && journey.currentMonth >= m.month" class="reached-tag">已到达</span>
              </div>
              <h4>{{ m.title }}</h4>
              <p>{{ m.detail }}</p>
            </div>
          </div>
        </div>

        <!-- BARBER SCRIPT -->
        <div class="script-section">
          <ScriptCopyCard :stage-name="stage.name" :script="stage.barberScript" :color="stage.color" />
        </div>

        <!-- RECOMMENDED GEAR -->
        <div class="phase-gear">
          <span class="phase-gear__label">本阶段推荐装备：</span>
          <button
            v-for="g in stage.recommendedGear"
            :key="g"
            class="phase-gear__chip"
            @click="router.push('/arsenal')"
          >
            {{ getGearName(g) }} →
          </button>
        </div>
      </article>
    </section>

    <!-- UNIVERSAL NO-CUT RULES -->
    <section class="mc-container no-cut-banner">
      <div class="no-cut-banner__inner">
        <span class="mc-eyebrow">The Golden Rules</span>
        <h2>全程「三不剪」铁律</h2>
        <div class="rules-grid">
          <div class="rule">
            <strong>01</strong>
            <h4>两侧不推高</h4>
            <p>拒绝高渐变（High Fade）与推白。两侧剪短也要保留 3-6cm 重量，才能与顶部自然衔接。</p>
          </div>
          <div class="rule">
            <strong>02</strong>
            <h4>顶区不动长度</h4>
            <p>任何阶段都不让理发师动顶区基准长度，只做内部去重量与发尾分叉修剪。</p>
          </div>
          <div class="rule">
            <strong>03</strong>
            <h4>冲动期不进店</h4>
            <p>因为烦躁想「剪短点算了」时，先戴帽子出门吹吹风，等 48 小时再决定。</p>
          </div>
        </div>
      </div>
    </section>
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

.phase-nav-wrap {
  position: sticky;
  top: 68px;
  z-index: 50;
  background: rgba(11, 13, 16, 0.9);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--mc-line);
  border-bottom: 1px solid var(--mc-line);
  padding: 12px 0;
}

.phase-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  &__item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 16px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--mc-radius-sm);
    cursor: pointer;
    text-align: left;
    transition: all 0.25s;

    &:hover {
      background: var(--mc-slate);
    }

    &.is-active {
      background: color-mix(in srgb, var(--stage-color) 8%, var(--mc-slate));
      border-color: color-mix(in srgb, var(--stage-color) 40%, transparent);
    }
  }

  &__code {
    font-family: var(--mc-font-display);
    font-size: 26px;
    font-weight: 800;
    color: var(--stage-color);
    line-height: 1;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      font-size: 14px;
      color: var(--mc-ivory);
    }

    span {
      font-size: 11px;
      color: var(--mc-muted);
    }
  }

  &__current {
    margin-left: auto;
    font-size: 10px;
    color: #14100b;
    background: var(--stage-color);
    padding: 2px 6px;
    border-radius: 2px;
    font-weight: 600;
  }
}

.stages-detail {
  padding-top: 24px;
}

.phase-block {
  padding: 56px 0;
  border-bottom: 1px solid var(--mc-line);
  scroll-margin-top: 140px;

  &:last-child {
    border-bottom: none;
  }

  &__header {
    display: grid;
    grid-template-columns: 160px 1fr;
    gap: 36px;
    align-items: flex-start;
  }

  &__num-col {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__big-num {
    font-size: 128px;
    -webkit-text-stroke-color: color-mix(in srgb, var(--stage-color) 55%, var(--mc-line));
  }

  &__code {
    font-family: var(--mc-font-display);
    font-size: 13px;
    letter-spacing: 0.2em;
    color: var(--stage-color);
  }

  &__badges {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;

    .length-badge {
      font-size: 12px;
      color: var(--mc-silver);
    }
  }

  &__title {
    font-size: 34px;
    font-weight: 800;
    color: var(--mc-ivory);
    letter-spacing: 0.02em;

    small {
      font-size: 16px;
      font-weight: 400;
      color: var(--mc-muted);
      margin-left: 12px;
      letter-spacing: 0.06em;
    }
  }

  &__slogan {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 18px;
    color: var(--mc-copper-light);
    margin-top: 12px;
  }

  &__desc {
    font-size: 14px;
    line-height: 1.9;
    color: var(--mc-silver);
    margin-top: 16px;
    max-width: 840px;
  }

  &__challenges {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 18px;

    .label {
      font-size: 12px;
      color: var(--mc-muted);
    }

    .c-chip {
      font-size: 12px;
      color: var(--stage-color);
      background: color-mix(in srgb, var(--stage-color) 8%, transparent);
      border: 1px solid color-mix(in srgb, var(--stage-color) 22%, transparent);
      padding: 3px 10px;
      border-radius: 2px;
    }
  }
}

.dos-donts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 36px;
}

.dd-card {
  padding: 24px 28px;
  border-radius: var(--mc-radius-md);
  border: 1px solid var(--mc-line);
  background: var(--mc-charcoal);

  h3 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    margin-bottom: 18px;
    letter-spacing: 0.04em;
  }

  &--do {
    border-top: 2px solid var(--mc-success);
    h3 { color: #9DBBA6; }
  }

  &--dont {
    border-top: 2px solid var(--mc-danger);
    h3 { color: #E09182; }
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 14px;

    li {
      position: relative;
      padding-left: 18px;
      font-size: 13px;
      line-height: 1.8;
      color: var(--mc-silver);

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 9px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: currentColor;
        opacity: 0.6;
      }
    }
  }
}

.sub-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--mc-ivory);
  margin-bottom: 18px;
  display: flex;
  align-items: baseline;
  gap: 12px;

  .sub-hint {
    font-size: 12px;
    font-weight: 400;
    color: var(--mc-muted);
  }
}

.milestones-section {
  margin-top: 36px;
}

.milestones-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.milestone-card {
  padding: 20px;
  background: var(--mc-slate);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-sm);
  cursor: pointer;
  transition: all 0.25s;

  &:hover {
    border-color: var(--stage-color);
  }

  &.is-reached {
    border-color: color-mix(in srgb, var(--stage-color) 50%, transparent);
  }

  &.is-done {
    background: color-mix(in srgb, var(--stage-color) 8%, var(--mc-slate));
    border-color: var(--stage-color);
  }

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  &__month {
    font-family: var(--mc-font-display);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--stage-color);
  }

  .trophy {
    color: var(--stage-color);
  }

  .reached-tag {
    font-size: 10px;
    color: var(--stage-color);
    border: 1px solid color-mix(in srgb, var(--stage-color) 40%, transparent);
    padding: 1px 6px;
    border-radius: 2px;
  }

  h4 {
    font-size: 16px;
    color: var(--mc-ivory);
    margin-bottom: 8px;
  }

  p {
    font-size: 12px;
    line-height: 1.75;
    color: var(--mc-silver);
  }
}

.script-section {
  margin-top: 24px;
}

.phase-gear {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;

  &__label {
    font-size: 13px;
    color: var(--mc-muted);
  }

  &__chip {
    background: transparent;
    border: 1px solid var(--mc-line-light);
    color: var(--mc-ivory);
    font-size: 12px;
    padding: 5px 12px;
    border-radius: 2px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: var(--stage-color);
      color: var(--stage-color);
    }
  }
}

.no-cut-banner {
  margin-top: 24px;
  margin-bottom: 24px;

  &__inner {
    background: var(--mc-charcoal);
    border: 1px solid var(--mc-line-light);
    border-radius: var(--mc-radius-lg);
    padding: 44px;

    h2 {
      font-size: 28px;
      color: var(--mc-ivory);
      margin-top: 12px;
      margin-bottom: 32px;
    }
  }

  .rules-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  .rule {
    strong {
      font-family: var(--mc-font-display);
      font-size: 28px;
      color: var(--mc-copper);
    }

    h4 {
      font-size: 16px;
      color: var(--mc-ivory);
      margin: 8px 0 10px;
    }

    p {
      font-size: 13px;
      line-height: 1.8;
      color: var(--mc-silver);
    }
  }
}

@media (max-width: 900px) {
  .phase-block__header {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .phase-block__num-col {
    flex-direction: row;
    align-items: baseline;
    gap: 16px;
  }

  .phase-block__big-num {
    font-size: 84px;
  }

  .dos-donts,
  .milestones-grid,
  .no-cut-banner .rules-grid {
    grid-template-columns: 1fr;
  }

  .phase-nav__current {
    display: none;
  }
}

@media (max-width: 560px) {
  .phase-nav {
    gap: 6px;

    &__item {
      padding: 8px;
      gap: 8px;
    }

    &__code {
      font-size: 20px;
    }

    &__text strong {
      font-size: 12px;
    }

    &__text span {
      font-size: 10px;
    }
  }

  .phase-block__title small {
    display: block;
    margin-left: 0;
    margin-top: 6px;
  }

  .desktop-br {
    display: none;
  }
}
</style>
