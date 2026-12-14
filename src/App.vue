<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useJourneyStore } from '@/stores/journey'
import BrandLogo from '@/components/brand/BrandLogo.vue'

const route = useRoute()
const router = useRouter()
const journey = useJourneyStore()

const navItems = [
  { path: '/', label: '首页', en: 'HOME' },
  { path: '/styles', label: '目标发型', en: 'STYLES' },
  { path: '/roadmap', label: '成长攻略', en: 'ROADMAP' },
  { path: '/arsenal', label: '装备库', en: 'ARSENAL' },
  { path: '/tracker', label: '蓄发档案', en: 'TRACKER' },
  { path: '/partners', label: '门店预约', en: 'PARTNERS' },
]

const mobileMenuOpen = ref(false)

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  },
)
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="mc-container app-header__inner">
        <BrandLogo @click="router.push('/')" />

        <nav class="app-nav" :class="{ 'is-open': mobileMenuOpen }">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="app-nav__link"
            :class="{ 'is-active': route.path === item.path }"
          >
            <span class="app-nav__label">{{ item.label }}</span>
            <span class="app-nav__en">{{ item.en }}</span>
          </router-link>
          <router-link to="/blueprint" class="app-nav__link app-nav__link--vi">
            品牌 & PRD
          </router-link>
        </nav>

        <div class="app-header__actions">
          <el-button
            v-if="!journey.targetStyle"
            type="primary"
            size="small"
            @click="router.push('/styles')"
          >
            选定目标发型
          </el-button>
          <el-button
            v-else
            size="small"
            plain
            type="primary"
            class="app-header__target-btn"
            @click="router.push('/tracker')"
          >
            目标：{{ journey.targetStyle.name }}
          </el-button>

          <button
            class="app-header__burger"
            :class="{ 'is-open': mobileMenuOpen }"
            aria-label="菜单"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>

    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="app-footer">
      <div class="mc-container">
        <div class="app-footer__top">
          <div class="app-footer__brand">
            <BrandLogo :size="30" />
            <p class="app-footer__slogan">把时间，留成锋芒。</p>
            <p class="app-footer__desc">
              不鼓吹邋遢，只倡导有策略的留长。<br />
              从短发到及肩，陪你走过 1-2 年的每一次修剪抉择。
            </p>
          </div>
          <div class="app-footer__links">
            <div class="link-group">
              <h5>蓄发指南</h5>
              <router-link to="/styles">目标发型库</router-link>
              <router-link to="/roadmap">三阶段成长攻略</router-link>
              <router-link to="/arsenal">尴尬期装备库</router-link>
            </div>
            <div class="link-group">
              <h5>服务与合作</h5>
              <router-link to="/partners">预约蓄发友好门店</router-link>
              <router-link to="/partners">理发店 / 设计师入驻</router-link>
              <router-link to="/blueprint">品牌 VI 与产品 PRD</router-link>
            </div>
          </div>
        </div>
        <div class="app-footer__bottom">
          <span>© 2026 MANE CLUB · 蓄 — 男士蓄发成长指南</span>
          <span class="app-footer__motto">NO RUSH. NO REGRET CUTS.</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(11, 13, 16, 0.86);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--mc-line);

  &__inner {
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__burger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 36px;
    height: 36px;
    background: transparent;
    border: 1px solid var(--mc-line);
    border-radius: 4px;
    cursor: pointer;
    padding: 0 8px;

    span {
      display: block;
      height: 1.5px;
      background: var(--mc-ivory);
      transition: transform 0.25s, opacity 0.25s;
    }

    &.is-open {
      span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
      span:nth-child(2) { opacity: 0; }
      span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
    }
  }
}

.app-nav {
  display: flex;
  align-items: center;
  gap: 22px;

  &__link {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
    padding: 8px 2px;
    color: var(--mc-silver);
    transition: color 0.25s;

    &::after {
      content: '';
      position: absolute;
      bottom: -4px;
      width: 0;
      height: 2px;
      background: var(--mc-copper);
      transition: width 0.25s var(--mc-ease);
    }

    &:hover,
    &.is-active {
      color: var(--mc-ivory);

      &::after {
        width: 100%;
      }

      .app-nav__en {
        color: var(--mc-copper);
        opacity: 1;
      }
    }

    &--vi {
      font-size: 12px;
      padding: 5px 10px;
      border: 1px dashed var(--mc-line-light);
      border-radius: 2px;

      &::after { display: none; }
      &:hover { border-color: var(--mc-copper); color: var(--mc-copper-light); }
    }
  }

  &__label {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  &__en {
    font-family: var(--mc-font-display);
    font-size: 9px;
    letter-spacing: 0.16em;
    opacity: 0.45;
    transition: all 0.25s;
  }
}

.app-main {
  flex: 1;
}

.app-footer {
  border-top: 1px solid var(--mc-line);
  background: var(--mc-charcoal);
  padding: 52px 0 24px;
  margin-top: 40px;

  &__top {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 48px;
    padding-bottom: 36px;
    border-bottom: 1px solid var(--mc-line);
  }

  &__slogan {
    font-family: var(--mc-font-serif);
    font-size: 18px;
    color: var(--mc-copper-light);
    margin-top: 16px;
    letter-spacing: 0.08em;
  }

  &__desc {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-muted);
    margin-top: 10px;
  }

  &__links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;

    .link-group {
      display: flex;
      flex-direction: column;
      gap: 12px;

      h5 {
        font-size: 13px;
        color: var(--mc-ivory);
        letter-spacing: 0.08em;
        margin-bottom: 4px;
      }

      a {
        font-size: 13px;
        color: var(--mc-silver);
        transition: color 0.2s;
        width: fit-content;

        &:hover {
          color: var(--mc-copper-light);
        }
      }
    }
  }

  &__bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 22px;
    font-size: 12px;
    color: var(--mc-muted);
  }

  &__motto {
    font-family: var(--mc-font-display);
    letter-spacing: 0.18em;
    color: var(--mc-copper-dark);
  }
}

@media (max-width: 1060px) {
  .app-header__burger {
    display: flex;
  }

  .app-nav {
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    background: var(--mc-charcoal);
    border-bottom: 1px solid var(--mc-line);
    padding: 12px 24px 20px;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-8px);
    transition: all 0.25s var(--mc-ease);

    &.is-open {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    &__link {
      flex-direction: row;
      justify-content: space-between;
      padding: 14px 0;
      border-bottom: 1px solid var(--mc-line);

      &::after { display: none; }

      &--vi {
        border: none;
        justify-content: center;
        margin-top: 10px;
        padding: 10px;
      }
    }
  }
}

@media (max-width: 640px) {
  .app-header__target-btn {
    display: none;
  }

  .app-footer {
    &__top {
      grid-template-columns: 1fr;
      gap: 32px;
    }

    &__bottom {
      flex-direction: column;
      gap: 8px;
      align-items: flex-start;
    }
  }
}
</style>
