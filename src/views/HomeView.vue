<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useJourneyStore } from '@/stores/journey'
import { hairStyles } from '@/data/styles'
import { growthStages } from '@/data/roadmap'
import { gearItems } from '@/data/arsenal'
import HairIllustration from '@/components/brand/HairIllustration.vue'
import HairStyleCard from '@/components/brand/HairStyleCard.vue'
import ProgressRing from '@/components/brand/ProgressRing.vue'
import StageBadge from '@/components/brand/StageBadge.vue'
import GearIcon from '@/components/brand/GearIcon.vue'
import StyleDetailDrawer from '@/components/brand/StyleDetailDrawer.vue'
import { ref } from 'vue'
import type { HairStyle } from '@/types'

const router = useRouter()
const journey = useJourneyStore()

const featuredStyles = computed(() => {
  const ids = ['samurai', 'wolf', 'curtain', 'straight']
  return hairStyles.filter((s) => ids.includes(s.id))
})

const previewGear = computed(() => gearItems.filter((g) => ['cap', 'headband', 'hair-clips', 'matte-clay'].includes(g.id)))

const drawerVisible = ref(false)
const activeStyle = ref<HairStyle | null>(null)

function openStyle(style: HairStyle) {
  activeStyle.value = style
  drawerVisible.value = true
}

function handleSetTarget(style: HairStyle) {
  journey.setTargetStyle(style.id)
  drawerVisible.value = false
  router.push('/tracker')
}

const nextMilestoneInfo = computed(() => {
  const m = journey.nextMilestone
  const all = growthStages.flatMap((s) => s.milestones)
  return all.find((item) => item.month === m)
})
</script>

<template>
  <div class="home-view">
    <!-- HERO -->
    <section class="hero">
      <div class="mc-container hero__grid">
        <div class="hero__content">
          <span class="mc-eyebrow">Men's Long Hair Growth Guide</span>
          <h1 class="hero__title">
            把时间，<br />
            留成<span class="mc-serif-accent hero__accent">锋芒</span>。
          </h1>
          <p class="hero__subtitle">
            克制修剪，野蛮生长。<br />
            从短发到及肩，一场为期 1-2 年的男士蓄发长期主义实验。
          </p>
          <div class="hero__actions">
            <el-button type="primary" size="large" @click="router.push('/styles')">
              {{ journey.targetStyle ? '更换目标发型' : '选定目标发型' }} →
            </el-button>
            <el-button size="large" @click="router.push('/roadmap')">
              查看三阶段攻略
            </el-button>
          </div>
          <div class="hero__principles">
            <div class="principle">
              <strong>01</strong>
              <span>尽量不剪短<br /><small>只修轮廓与分叉</small></span>
            </div>
            <div class="principle">
              <strong>02</strong>
              <span>善用工具过渡<br /><small>帽子 / 发箍 / 发夹</small></span>
            </div>
            <div class="principle">
              <strong>03</strong>
              <span>按阶段护理<br /><small>发质决定最终气场</small></span>
            </div>
          </div>
        </div>

        <!-- HERO RIGHT: INTERACTIVE JOURNEY CARD -->
        <div class="hero__visual">
          <div class="hero-card">
            <div class="hero-card__header">
              <span class="hero-card__label">MY GROWTH CONTRACT</span>
              <span v-if="journey.startDate" class="hero-card__status">
                <i class="pulse-dot" /> 蓄发进行中
              </span>
              <span v-else class="hero-card__status hero-card__status--idle">待立约</span>
            </div>

            <template v-if="journey.targetStyle">
              <div class="hero-card__active">
                <div class="hero-card__illu">
                  <HairIllustration
                    :variant="journey.targetStyle.illustration"
                    :accent="journey.targetStyle.accent"
                    code="GO"
                  />
                </div>
                <div class="hero-card__stats">
                  <StageBadge :stage="journey.currentStage.id" />
                  <div class="hero-card__days">
                    <span class="num">{{ journey.daysElapsed }}</span>
                    <span class="unit">DAYS 已坚持</span>
                  </div>
                  <div class="hero-card__target-name">
                    目标：{{ journey.targetStyle.name }}
                  </div>
                </div>
              </div>
              <div class="hero-card__progress-row">
                <ProgressRing :percent="journey.progressPercent" :size="104" :stroke-width="7" />
                <div class="hero-card__next">
                  <span class="label">下一里程碑 · Month {{ journey.nextMilestone }}</span>
                  <strong>{{ nextMilestoneInfo?.title || '达成目标' }}</strong>
                  <p>{{ nextMilestoneInfo?.detail || '保持养护节奏，继续向前。' }}</p>
                </div>
              </div>
              <el-button type="primary" class="hero-card__cta" @click="router.push('/tracker')">
                进入我的蓄发档案 →
              </el-button>
            </template>

            <template v-else>
              <div class="hero-card__empty">
                <div class="hero-card__empty-illu">
                  <HairIllustration variant="samurai" accent="#d4924e" code="01" />
                </div>
                <div class="hero-card__empty-info">
                  <span class="step-hint">STEP 1 / 3</span>
                  <h3>先选定期待的发型</h3>
                  <p>武士束发、狼尾、复古背头、及肩直发……找到与你脸型和生活方式匹配的目标模板。</p>
                  <ul>
                    <li>8 款经典男士长发图解</li>
                    <li>明星 / 人物范本参考</li>
                    <li>按月拆解修剪与造型任务</li>
                  </ul>
                  <el-button type="primary" @click="router.push('/styles')">
                    浏览目标发型库 →
                  </el-button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS STRIP -->
    <div class="stats-strip">
      <div class="mc-container stats-strip__inner">
        <div class="stat"><strong>1-2<small>年</small></strong><span>完整蓄发周期</span></div>
        <div class="stat"><strong>3<small>阶段</small></strong><span>科学拆解生长</span></div>
        <div class="stat"><strong>8<small>款</small></strong><span>目标发型模板</span></div>
        <div class="stat"><strong>11<small>件</small></strong><span>尴尬期过渡装备</span></div>
        <div class="stat"><strong>1.2<small>cm/月</small></strong><span>平均头发生长速度</span></div>
      </div>
    </div>

    <!-- THREE STAGES -->
    <section class="mc-section">
      <div class="mc-container">
        <div class="section-head">
          <div>
            <span class="mc-eyebrow">Growth Roadmap</span>
            <h2 class="mc-display-title">三个阶段，一场修行</h2>
          </div>
          <p class="section-head__desc">
            头发平均每月生长约 1.2cm。<br />
            把大目标拆进每一个月，尴尬期就不再难熬。
          </p>
        </div>

        <div class="stages-grid">
          <article
            v-for="stage in growthStages"
            :key="stage.id"
            class="stage-card mc-card mc-card--interactive"
            :style="{ '--stage-color': stage.color }"
            @click="router.push({ path: '/roadmap', hash: `#phase-${stage.id}` })"
          >
            <div class="stage-card__top">
              <span class="stage-card__code">{{ stage.code }}</span>
              <span class="mc-outline-number stage-card__num">0{{ stage.id }}</span>
            </div>
            <div class="stage-card__meta">
              <span class="stage-card__months">{{ stage.months }}</span>
              <span class="stage-card__length">{{ stage.lengthRange }}</span>
            </div>
            <h3 class="stage-card__name">{{ stage.name }}</h3>
            <p class="stage-card__sub">{{ stage.subName }}</p>
            <p class="stage-card__slogan">“{{ stage.slogan }}”</p>
            <p class="stage-card__desc">{{ stage.description }}</p>
            <div class="stage-card__challenges">
              <span v-for="c in stage.challenges.slice(0, 3)" :key="c" class="challenge-chip">{{ c }}</span>
            </div>
            <div class="stage-card__link">
              查看该阶段完整攻略 <span>→</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- FEATURED STYLES -->
    <section class="mc-section featured-section">
      <div class="mc-container">
        <div class="section-head">
          <div>
            <span class="mc-eyebrow">Target Templates</span>
            <h2 class="mc-display-title">找到你的终点发型</h2>
          </div>
          <el-button text type="primary" @click="router.push('/styles')">
            查看全部 8 款模板 →
          </el-button>
        </div>
        <div class="styles-grid">
          <HairStyleCard
            v-for="style in featuredStyles"
            :key="style.id"
            :style="style"
            :is-target="journey.targetStyleId === style.id"
            @select="openStyle"
            @set-target="handleSetTarget"
          />
        </div>
      </div>
    </section>

    <!-- ARSENAL PREVIEW -->
    <section class="mc-section arsenal-preview">
      <div class="mc-container">
        <div class="section-head">
          <div>
            <span class="mc-eyebrow">Awkward Stage Arsenal</span>
            <h2 class="mc-display-title">尴尬期，用装备说话</h2>
          </div>
          <p class="section-head__desc">
            第 6-12 个月，头发不上不下。<br />
            别急着剪短，试试这些过渡神器。
          </p>
        </div>
        <div class="gear-strip">
          <div
            v-for="gear in previewGear"
            :key="gear.id"
            class="gear-mini mc-card mc-card--interactive"
            @click="router.push('/arsenal')"
          >
            <div class="gear-mini__icon"><GearIcon :type="gear.icon" :size="32" /></div>
            <div class="gear-mini__text">
              <h4>{{ gear.name }}</h4>
              <p>{{ gear.tagline }}</p>
            </div>
            <span class="gear-mini__arrow">→</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MANIFESTO CTA -->
    <section class="mc-container manifesto">
      <div class="manifesto__inner">
        <span class="mc-outline-number manifesto__bg">MANE</span>
        <p class="manifesto__quote">
          “不剪，不是放任自流；<br />
          而是知道<em>每一厘米</em>该往哪里长。”
        </p>
        <div class="manifesto__actions">
          <el-button type="primary" size="large" @click="router.push('/tracker')">
            开启我的蓄发打卡
          </el-button>
          <el-button size="large" plain type="primary" @click="router.push('/partners')">
            预约蓄发友好门店
          </el-button>
        </div>
      </div>
    </section>

    <StyleDetailDrawer
      v-model="drawerVisible"
      :style="activeStyle"
      :is-target="activeStyle?.id === journey.targetStyleId"
      @set-target="handleSetTarget"
    />
  </div>
</template>

<style scoped lang="scss">
.hero {
  padding: 72px 0 64px;
  overflow: hidden;

  &__grid {
    display: grid;
    grid-template-columns: 1.08fr 1fr;
    gap: 56px;
    align-items: center;
  }

  &__title {
    font-family: var(--mc-font-display);
    font-size: clamp(48px, 6.2vw, 82px);
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: 0.02em;
    margin: 20px 0 24px;
    color: var(--mc-ivory);
  }

  &__accent {
    font-size: 1.05em;
    padding-left: 6px;
    text-shadow: 0 0 40px rgba(212, 146, 78, 0.3);
  }

  &__subtitle {
    font-size: 17px;
    line-height: 1.9;
    color: var(--mc-silver);
    letter-spacing: 0.02em;
  }

  &__actions {
    display: flex;
    gap: 14px;
    margin-top: 34px;
  }

  &__principles {
    display: flex;
    gap: 28px;
    margin-top: 48px;
    padding-top: 28px;
    border-top: 1px solid var(--mc-line);

    .principle {
      display: flex;
      align-items: flex-start;
      gap: 10px;

      strong {
        font-family: var(--mc-font-display);
        font-size: 20px;
        color: var(--mc-copper);
        line-height: 1.2;
      }

      span {
        font-size: 13px;
        line-height: 1.5;
        color: var(--mc-ivory);

        small {
          font-size: 11px;
          color: var(--mc-muted);
        }
      }
    }
  }
}

.hero-card {
  position: relative;
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line-light);
  border-radius: var(--mc-radius-lg);
  padding: 22px;
  box-shadow: var(--mc-shadow-card), var(--mc-shadow-glow);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 24px;
    right: 24px;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--mc-copper), transparent);
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  &__label {
    font-family: var(--mc-font-display);
    font-size: 11px;
    letter-spacing: 0.18em;
    color: var(--mc-muted);
  }

  &__status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--mc-copper-light);

    &--idle {
      color: var(--mc-muted);
    }
  }

  .pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--mc-copper);
    box-shadow: 0 0 0 0 rgba(212, 146, 78, 0.5);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(212, 146, 78, 0.45); }
    70% { box-shadow: 0 0 0 8px rgba(212, 146, 78, 0); }
    100% { box-shadow: 0 0 0 0 rgba(212, 146, 78, 0); }
  }

  &__active {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 18px;
    align-items: center;
  }

  &__illu {
    border-radius: var(--mc-radius-md);
    overflow: hidden;
    border: 1px solid var(--mc-line);
  }

  &__stats {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  &__days {
    display: flex;
    flex-direction: column;

    .num {
      font-family: var(--mc-font-display);
      font-size: 52px;
      font-weight: 900;
      line-height: 1;
      color: var(--mc-ivory);
    }

    .unit {
      font-size: 11px;
      letter-spacing: 0.12em;
      color: var(--mc-copper);
      margin-top: 4px;
    }
  }

  &__target-name {
    font-size: 13px;
    color: var(--mc-silver);
  }

  &__progress-row {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 20px;
    padding: 16px;
    background: var(--mc-slate);
    border-radius: var(--mc-radius-md);
    border: 1px solid var(--mc-line);
  }

  &__next {
    flex: 1;

    .label {
      font-size: 11px;
      color: var(--mc-copper);
      letter-spacing: 0.04em;
    }

    strong {
      display: block;
      font-size: 17px;
      color: var(--mc-ivory);
      margin: 6px 0;
    }

    p {
      font-size: 12px;
      line-height: 1.6;
      color: var(--mc-silver);
    }
  }

  &__cta {
    width: 100%;
    margin-top: 18px;
  }

  &__empty {
    display: grid;
    grid-template-columns: 44% 1fr;
    gap: 18px;
    align-items: center;
  }

  &__empty-illu {
    border-radius: var(--mc-radius-md);
    overflow: hidden;
    border: 1px solid var(--mc-line);
  }

  &__empty-info {
    .step-hint {
      font-family: var(--mc-font-display);
      font-size: 11px;
      letter-spacing: 0.14em;
      color: var(--mc-copper);
    }

    h3 {
      font-size: 20px;
      color: var(--mc-ivory);
      margin: 8px 0 10px;
    }

    p {
      font-size: 12px;
      line-height: 1.7;
      color: var(--mc-silver);
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 12px 0 16px;
      display: grid;
      gap: 6px;

      li {
        font-size: 12px;
        color: var(--mc-ivory);
        padding-left: 14px;
        position: relative;

        &::before {
          content: '—';
          position: absolute;
          left: 0;
          color: var(--mc-copper);
        }
      }
    }
  }
}

.stats-strip {
  border-top: 1px solid var(--mc-line);
  border-bottom: 1px solid var(--mc-line);
  background: var(--mc-charcoal);

  &__inner {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    padding-top: 24px;
    padding-bottom: 24px;
  }

  .stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    border-right: 1px solid var(--mc-line);

    &:last-child {
      border-right: none;
    }

    strong {
      font-family: var(--mc-font-display);
      font-size: 32px;
      font-weight: 800;
      color: var(--mc-ivory);
      line-height: 1;

      small {
        font-size: 13px;
        color: var(--mc-copper);
        margin-left: 3px;
        font-family: var(--mc-font-body);
      }
    }

    span {
      font-size: 12px;
      color: var(--mc-muted);
    }
  }
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  margin-bottom: 40px;

  .mc-display-title {
    margin-top: 12px;
  }

  &__desc {
    font-size: 14px;
    line-height: 1.8;
    color: var(--mc-silver);
    text-align: right;
  }
}

.stages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.stage-card {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: hidden;

  &:hover {
    border-color: color-mix(in srgb, var(--stage-color) 50%, transparent) !important;
  }

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  &__code {
    font-family: var(--mc-font-display);
    font-size: 12px;
    letter-spacing: 0.16em;
    color: var(--stage-color);
    padding-top: 6px;
  }

  &__num {
    font-size: 68px;
    -webkit-text-stroke-color: color-mix(in srgb, var(--stage-color) 40%, var(--mc-line));
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--mc-line);
  }

  &__months {
    font-size: 14px;
    font-weight: 700;
    color: var(--stage-color);
  }

  &__length {
    font-size: 12px;
    color: var(--mc-muted);
  }

  &__name {
    font-size: 24px;
    font-weight: 800;
    color: var(--mc-ivory);
    letter-spacing: 0.02em;
  }

  &__sub {
    font-size: 12px;
    letter-spacing: 0.12em;
    color: var(--mc-muted);
    margin-top: -8px;
  }

  &__slogan {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: 14px;
    line-height: 1.6;
    color: var(--mc-copper-light);
  }

  &__desc {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
    flex: 1;
  }

  &__challenges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    .challenge-chip {
      font-size: 11px;
      padding: 3px 8px;
      background: var(--mc-slate);
      border: 1px solid var(--mc-line);
      color: var(--mc-silver);
      border-radius: 2px;
    }
  }

  &__link {
    display: flex;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid var(--mc-line);
    font-size: 13px;
    color: var(--mc-ivory);

    span {
      color: var(--stage-color);
      transition: transform 0.25s;
    }
  }

  &:hover &__link span {
    transform: translateX(5px);
  }
}

.featured-section {
  background: linear-gradient(to bottom, transparent, rgba(18, 21, 26, 0.6), transparent);
}

.styles-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.gear-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.gear-mini {
  display: flex;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  padding: 20px 24px;

  &__icon {
    width: 60px;
    height: 60px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--mc-copper);
    background: var(--mc-copper-glow);
    border: 1px solid var(--mc-copper-border);
    border-radius: var(--mc-radius-sm);
  }

  &__text {
    flex: 1;

    h4 {
      font-size: 16px;
      color: var(--mc-ivory);
      margin-bottom: 6px;
    }

    p {
      font-size: 13px;
      color: var(--mc-silver);
    }
  }

  &__arrow {
    color: var(--mc-copper);
    font-size: 18px;
    transition: transform 0.25s;
  }

  &:hover &__arrow {
    transform: translateX(5px);
  }
}

.manifesto {
  margin-top: 40px;
  margin-bottom: 20px;

  &__inner {
    position: relative;
    text-align: center;
    padding: 72px 32px;
    background: var(--mc-charcoal);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-lg);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 28px;
  }

  &__bg {
    position: absolute;
    font-size: 180px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.35;
    pointer-events: none;
    letter-spacing: 0.08em;
  }

  &__quote {
    position: relative;
    z-index: 1;
    font-size: clamp(22px, 3vw, 32px);
    font-weight: 600;
    line-height: 1.7;
    color: var(--mc-ivory);
    letter-spacing: 0.04em;

    em {
      font-family: var(--mc-font-serif);
      font-style: italic;
      color: var(--mc-copper-light);
    }
  }

  &__actions {
    position: relative;
    z-index: 1;
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    justify-content: center;
  }
}

@media (max-width: 1080px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .styles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 860px) {
  .stages-grid {
    grid-template-columns: 1fr;
  }

  .stats-strip__inner {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 24px;

    .stat:nth-child(3) {
      border-right: none;
    }
  }

  .section-head {
    flex-direction: column;
    align-items: flex-start;

    &__desc {
      text-align: left;
    }
  }
}

@media (max-width: 600px) {
  .hero {
    padding: 40px 0;

    &__principles {
      flex-direction: column;
      gap: 16px;
    }
  }

  .hero-card__empty,
  .hero-card__active {
    grid-template-columns: 1fr;
  }

  .hero-card__empty-illu,
  .hero-card__illu {
    max-height: 260px;
  }

  .styles-grid,
  .gear-strip {
    grid-template-columns: 1fr;
  }

  .stats-strip__inner {
    grid-template-columns: repeat(2, 1fr);

    .stat {
      border-right: none;
    }
  }
}
</style>
