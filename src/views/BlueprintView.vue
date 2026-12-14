<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { brandInfo, colorTokens } from '@/data/brand'
import { gearItems } from '@/data/arsenal'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import StageBadge from '@/components/brand/StageBadge.vue'
import ProgressRing from '@/components/brand/ProgressRing.vue'
import GearIcon from '@/components/brand/GearIcon.vue'
import HairIllustration from '@/components/brand/HairIllustration.vue'

async function copyHex(hex: string) {
  try {
    await navigator.clipboard.writeText(hex)
    ElMessage.success(`已复制色值 ${hex}`)
  } catch {
    ElMessage.info(`色值：${hex}`)
  }
}

const demoInput = ref('武士束发 · Month 06')
const demoSwitch = ref(true)
const demoSlider = ref(35)
const demoCheck = ref(['不推高两侧', '保留顶区长度'])
const demoSelect = ref('圆脸')
</script>

<template>
  <div class="blueprint-view">
    <section class="page-hero">
      <div class="mc-container">
        <span class="mc-eyebrow">Brand Identity & Product PRD</span>
        <h1 class="mc-display-title">品牌蓝图与产品需求文档</h1>
        <p class="page-hero__desc">
          这里沉淀了 MANE · 蓄 的品牌 VI 规范、产品定位、核心功能架构与迭代规划，<br class="desktop-br" />
          以及基于 Element Plus 深度定制的品牌组件库实装预览。
        </p>
      </div>
    </section>

    <!-- 1. BRAND IDENTITY -->
    <section class="mc-container bp-section">
      <div class="bp-card brand-hero-card">
        <div class="brand-hero-card__left">
          <BrandLogo :size="52" />
          <h2 class="brand-hero-card__slogan">“{{ brandInfo.slogan }}”</h2>
          <p class="brand-hero-card__sub">{{ brandInfo.subSlogan }}</p>
          <div class="brand-hero-card__tags">
            <span v-for="p in brandInfo.personality" :key="p" class="mc-slash-tag">{{ p }}</span>
          </div>
        </div>
        <div class="brand-hero-card__right">
          <span class="bp-label">01 / 品牌定位 Positioning</span>
          <p>{{ brandInfo.positioning }}</p>
          <div class="brand-hero-card__visuals">
            <div class="mini-illu"><HairIllustration variant="curtain" accent="#7e93b0" code="VI" /></div>
            <div class="mini-illu"><HairIllustration variant="wavy" accent="#c87d5a" code="01" /></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PAIN POINTS & SOLUTIONS -->
    <section class="mc-container bp-section">
      <div class="bp-section__head">
        <span class="bp-label">02 / 用户痛点与产品解法 Pain Points → Solutions</span>
        <h2>为什么需要 MANE · 蓄？</h2>
      </div>
      <div class="pain-grid">
        <div v-for="(item, idx) in brandInfo.painPoints" :key="item.title" class="bp-card pain-card">
          <span class="mc-outline-number pain-card__num">0{{ idx + 1 }}</span>
          <h3>{{ item.title }}</h3>
          <p class="pain-card__desc">{{ item.desc }}</p>
          <div class="pain-card__solution">
            <span>产品解法</span>
            <p>{{ item.solution }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. COLOR SYSTEM -->
    <section class="mc-container bp-section">
      <div class="bp-section__head">
        <span class="bp-label">03 / 色彩体系 Color Tokens</span>
        <h2>暗夜曜石 × 矿物熔铜</h2>
        <p class="bp-section__sub">摒弃高饱和亮色的浮躁，采用低明度大地矿物色系，传达时间沉淀感与男性硬朗气质。点击色卡可复制 HEX。</p>
      </div>
      <div class="color-grid">
        <button
          v-for="token in colorTokens"
          :key="token.hex"
          class="color-swatch"
          :style="{ backgroundColor: token.hex, color: token.textDark ? '#14100B' : '#F2EFE9' }"
          @click="copyHex(token.hex)"
        >
          <div class="color-swatch__top">
            <strong>{{ token.hex }}</strong>
            <span>COPY</span>
          </div>
          <div class="color-swatch__bottom">
            <h4>{{ token.name }}</h4>
            <code>{{ token.varName }}</code>
            <p :style="{ opacity: 0.75 }">{{ token.role }}</p>
          </div>
        </button>
      </div>
    </section>

    <!-- 4. TYPOGRAPHY -->
    <section class="mc-container bp-section">
      <div class="bp-section__head">
        <span class="bp-label">04 / 字体规范 Typography</span>
        <h2>硬朗标题 ×  editorial 衬线点缀</h2>
      </div>
      <div class="type-grid">
        <div class="bp-card type-card">
          <span class="type-card__meta">DISPLAY / 展示标题 · Arial Narrow / PingFang SC 800</span>
          <p class="type-card__display">把时间留成锋芒 0123456789</p>
        </div>
        <div class="bp-card type-card">
          <span class="type-card__meta">EDITORIAL ACCENT / 英文与引言 · Georgia Italic / Songti SC</span>
          <p class="type-card__serif">No Rush. No Regret Cuts. 克制修剪，野蛮生长。</p>
        </div>
        <div class="bp-card type-card">
          <span class="type-card__meta">BODY / 正文阅读 · PingFang SC / Microsoft YaHei 400</span>
          <p class="type-card__body">
            头发平均每月生长 1.0 - 1.5cm。我们不鼓吹放任自流的邋遢，而是提供有策略的修剪节奏、科学的头皮养护与尴尬期过渡方案。正文行高设定为 1.8，确保长文攻略的阅读舒适度。
          </p>
        </div>
      </div>
    </section>

    <!-- 5. COMPONENT LIBRARY -->
    <section class="mc-container bp-section">
      <div class="bp-section__head">
        <span class="bp-label">05 / 定制组件库 Component Library</span>
        <h2>基于 Element Plus 的品牌 VI 重塑</h2>
        <p class="bp-section__sub">技术栈：Vue 3 + TypeScript + Vite + Pinia + Vue Router + Element Plus (SCSS 变量覆写 + 品牌专属组件)。</p>
      </div>

      <div class="comp-grid">
        <div class="bp-card comp-card">
          <h4>按钮 Buttons</h4>
          <div class="comp-row">
            <el-button type="primary">熔铜主按钮</el-button>
            <el-button>暗夜次按钮</el-button>
            <el-button type="primary" plain>描边按钮</el-button>
            <el-button text type="primary">文字链接 →</el-button>
          </div>
        </div>

        <div class="bp-card comp-card">
          <h4>阶段徽章 Stage Badges</h4>
          <div class="comp-row">
            <StageBadge :stage="1" />
            <StageBadge :stage="2" />
            <StageBadge :stage="3" />
            <el-tag type="primary">熔铜标签</el-tag>
            <el-tag effect="plain">素色标签</el-tag>
          </div>
        </div>

        <div class="bp-card comp-card">
          <h4>表单控件 Form Controls</h4>
          <div class="comp-form">
            <el-input v-model="demoInput" placeholder="输入你的目标" />
            <el-select v-model="demoSelect" style="width: 140px">
              <el-option label="圆脸" value="圆脸" />
              <el-option label="方脸" value="方脸" />
              <el-option label="椭圆脸" value="椭圆脸" />
            </el-select>
            <div class="comp-inline">
              <span>仅修轮廓</span>
              <el-switch v-model="demoSwitch" />
              <span class="ml-4">生长进度</span>
              <el-slider v-model="demoSlider" style="width: 120px" />
            </div>
            <el-checkbox-group v-model="demoCheck">
              <el-checkbox label="不推高两侧" value="不推高两侧" />
              <el-checkbox label="保留顶区长度" value="保留顶区长度" />
            </el-checkbox-group>
          </div>
        </div>

        <div class="bp-card comp-card comp-card--ring">
          <h4>进度环 Progress Ring</h4>
          <div class="comp-ring-wrap">
            <ProgressRing :percent="68" :size="110" />
            <p>用于首页与蓄发档案的<br />周期完成度可视化</p>
          </div>
        </div>

        <div class="bp-card comp-card comp-card--icons">
          <h4>装备图标 Gear Icons (11)</h4>
          <div class="icon-grid">
            <div v-for="g in gearItems" :key="g.id" class="icon-cell" :title="g.name">
              <GearIcon :type="g.icon" :size="24" />
              <span>{{ g.category }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. PRD MODULES & ROADMAP -->
    <section class="mc-container bp-section">
      <div class="bp-section__head">
        <span class="bp-label">06 / 功能架构与迭代规划 Product Roadmap</span>
        <h2>从工具到社区，再到 3D 试戴</h2>
      </div>
      <div class="prd-grid">
        <div class="bp-card prd-modules">
          <h3>V1.0 核心功能模块</h3>
          <div class="module-list">
            <div class="module-item">
              <strong>M1 · 目标发型库</strong>
              <span>8 款发型矢量图解、脸型/发质筛选、明星参考、一键设定目标</span>
            </div>
            <div class="module-item">
              <strong>M2 · 三阶段成长攻略</strong>
              <span>短发期 / 尴尬期 / 长发期任务清单、月度里程碑、免剪话术复制</span>
            </div>
            <div class="module-item">
              <strong>M3 · 尴尬期装备库</strong>
              <span>遮盖 / 固定 / 造型 / 养护 11 件装备教程、选购要点与避坑指南</span>
            </div>
            <div class="module-item">
              <strong>M4 · 蓄发追踪档案</strong>
              <span>起始日设定、自动阶段计算、月度图文打卡、里程碑成就系统</span>
            </div>
          </div>
        </div>
        <div class="bp-card prd-roadmap">
          <h3>版本演进路线</h3>
          <div class="version-list">
            <div v-for="(v, idx) in brandInfo.roadmapPrd" :key="v.version" class="version-item">
              <div class="version-item__head">
                <span class="version-dot" :class="{ active: idx === 0 }" />
                <strong>{{ v.version }}</strong>
              </div>
              <ul>
                <li v-for="feat in v.items" :key="feat">{{ feat }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.page-hero {
  padding: 60px 0 24px;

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

.bp-section {
  padding: 32px 0;

  &__head {
    margin-bottom: 26px;

    h2 {
      font-size: 26px;
      font-weight: 800;
      color: var(--mc-ivory);
      margin-top: 10px;
    }

    .bp-section__sub {
      font-size: 13px;
      line-height: 1.8;
      color: var(--mc-silver);
      margin-top: 8px;
    }
  }
}

.bp-label {
  font-family: var(--mc-font-display);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--mc-copper);
}

.bp-card {
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-md);
  padding: 26px;
}

.brand-hero-card {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 48px;
  align-items: center;

  &__slogan {
    font-family: var(--mc-font-serif);
    font-size: 30px;
    color: var(--mc-copper-light);
    margin-top: 28px;
    letter-spacing: 0.04em;
  }

  &__sub {
    font-size: 14px;
    color: var(--mc-silver);
    margin-top: 12px;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 24px;
  }

  &__right {
    > p {
      font-size: 14px;
      line-height: 1.9;
      color: var(--mc-silver);
      margin-top: 12px;
    }
  }

  &__visuals {
    display: flex;
    gap: 12px;
    margin-top: 20px;

    .mini-illu {
      width: 100px;
      height: 120px;
      border-radius: 4px;
      overflow: hidden;
      border: 1px solid var(--mc-line);
    }
  }
}

.pain-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.pain-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;

  &__num {
    position: absolute;
    right: 12px;
    top: 8px;
    font-size: 64px;
    opacity: 0.5;
  }

  h3 {
    font-size: 18px;
    color: var(--mc-ivory);
    position: relative;
    z-index: 1;
  }

  &__desc {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
    flex: 1;
  }

  &__solution {
    margin-top: 8px;
    padding: 14px;
    background: var(--mc-copper-glow);
    border-left: 2px solid var(--mc-copper);

    span {
      font-size: 11px;
      font-weight: 700;
      color: var(--mc-copper-light);
      letter-spacing: 0.08em;
    }

    p {
      font-size: 13px;
      line-height: 1.75;
      color: var(--mc-ivory);
      margin-top: 6px;
    }
  }
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.color-swatch {
  height: 180px;
  border-radius: var(--mc-radius-sm);
  border: 1px solid var(--mc-line-light);
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  transition: transform 0.25s var(--mc-ease), box-shadow 0.25s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--mc-shadow-card);
  }

  &__top {
    display: flex;
    justify-content: space-between;
    font-family: var(--mc-font-display);
    font-size: 14px;
    letter-spacing: 0.06em;

    span {
      font-size: 10px;
      opacity: 0;
      transition: opacity 0.2s;
    }
  }

  &:hover &__top span {
    opacity: 0.8;
  }

  &__bottom {
    h4 {
      font-size: 14px;
      margin-bottom: 4px;
    }

    code {
      font-size: 11px;
      opacity: 0.7;
    }

    p {
      font-size: 11px;
      margin-top: 8px;
    }
  }
}

.type-grid {
  display: grid;
  gap: 16px;
}

.type-card {
  &__meta {
    font-size: 11px;
    color: var(--mc-muted);
    letter-spacing: 0.06em;
  }

  &__display {
    font-family: var(--mc-font-display);
    font-size: clamp(30px, 4.5vw, 52px);
    font-weight: 900;
    color: var(--mc-ivory);
    margin-top: 14px;
    letter-spacing: 0.03em;
  }

  &__serif {
    font-family: var(--mc-font-serif);
    font-style: italic;
    font-size: clamp(20px, 3vw, 30px);
    color: var(--mc-copper-light);
    margin-top: 14px;
  }

  &__body {
    font-size: 14px;
    line-height: 1.85;
    color: var(--mc-silver);
    margin-top: 14px;
  }
}

.comp-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.comp-card {
  h4 {
    font-size: 14px;
    color: var(--mc-ivory);
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--mc-line);
  }
}

.comp-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.comp-form {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .comp-inline {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: var(--mc-silver);

    .ml-4 {
      margin-left: 16px;
    }
  }
}

.comp-ring-wrap {
  display: flex;
  align-items: center;
  gap: 24px;

  p {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
  }
}

.comp-card--icons {
  grid-column: 1 / -1;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 10px;

  .icon-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 14px 6px;
    background: var(--mc-slate);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);
    color: var(--mc-copper);

    span {
      font-size: 11px;
      color: var(--mc-muted);
    }
  }
}

.prd-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 20px;

  h3 {
    font-size: 18px;
    color: var(--mc-ivory);
    margin-bottom: 22px;
  }
}

.module-list {
  display: grid;
  gap: 16px;

  .module-item {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 14px 16px;
    background: var(--mc-slate);
    border-left: 2px solid var(--mc-copper);

    strong {
      font-size: 14px;
      color: var(--mc-copper-light);
    }

    span {
      font-size: 12px;
      line-height: 1.7;
      color: var(--mc-silver);
    }
  }
}

.version-list {
  display: grid;
  gap: 22px;

  .version-item {
    &__head {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;

      .version-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 1px solid var(--mc-muted);

        &.active {
          background: var(--mc-copper);
          border-color: var(--mc-copper);
          box-shadow: 0 0 8px rgba(212, 146, 78, 0.5);
        }
      }

      strong {
        font-size: 14px;
        color: var(--mc-ivory);
      }
    }

    ul {
      list-style: none;
      padding-left: 19px;
      margin: 0;
      display: grid;
      gap: 6px;

      li {
        font-size: 12px;
        color: var(--mc-silver);
        position: relative;

        &::before {
          content: '—';
          position: absolute;
          left: -16px;
          color: var(--mc-copper-dark);
        }
      }
    }
  }
}

@media (max-width: 960px) {
  .brand-hero-card,
  .prd-grid {
    grid-template-columns: 1fr;
  }

  .pain-grid,
  .color-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .icon-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}

@media (max-width: 620px) {
  .pain-grid,
  .color-grid,
  .comp-grid {
    grid-template-columns: 1fr;
  }

  .icon-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .desktop-br {
    display: none;
  }
}
</style>
