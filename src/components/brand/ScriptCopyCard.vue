<script setup lang="ts">
import { ElMessage } from 'element-plus'

const props = withDefaults(
  defineProps<{
    stageName: string
    script: string
    color?: string
  }>(),
  { color: 'var(--mc-copper)' },
)

async function copyScript() {
  try {
    await navigator.clipboard.writeText(props.script)
    ElMessage.success('话术已复制到剪贴板，去理发店直接出示给师傅看！')
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = props.script
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    ElMessage.success('话术已复制到剪贴板！')
  }
}
</script>

<template>
  <div class="script-card" :style="{ '--script-color': color }">
    <div class="script-card__header">
      <div class="script-card__title">
        <span class="quote-mark">“</span>
        理发师沟通话术 · {{ stageName }}
      </div>
      <el-button size="small" plain type="primary" @click="copyScript">
        一键复制话术
      </el-button>
    </div>
    <p class="script-card__text">{{ script }}</p>
  </div>
</template>

<style scoped lang="scss">
.script-card {
  background: color-mix(in srgb, var(--script-color) 5%, var(--mc-slate));
  border: 1px solid color-mix(in srgb, var(--script-color) 25%, var(--mc-line));
  border-left: 3px solid var(--script-color);
  border-radius: var(--mc-radius-sm);
  padding: 20px 22px;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: var(--mc-ivory);
    letter-spacing: 0.04em;
    display: flex;
    align-items: center;
    gap: 4px;

    .quote-mark {
      font-family: var(--mc-font-serif);
      font-size: 26px;
      color: var(--script-color);
      line-height: 0.5;
      transform: translateY(3px);
    }
  }

  &__text {
    font-size: 14px;
    line-height: 1.85;
    color: var(--mc-ivory);
    font-weight: 400;
  }
}
</style>
