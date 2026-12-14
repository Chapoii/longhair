<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete, Camera, Flag } from '@element-plus/icons-vue'
import { useJourneyStore } from '@/stores/journey'
import { growthStages } from '@/data/roadmap'
import HairIllustration from '@/components/brand/HairIllustration.vue'
import ProgressRing from '@/components/brand/ProgressRing.vue'
import StageBadge from '@/components/brand/StageBadge.vue'

const router = useRouter()
const journey = useJourneyStore()

const startDateInput = ref(journey.startDate ?? '')

watch(
  () => journey.startDate,
  (val) => {
    startDateInput.value = val ?? ''
  },
)

function handleStartDateChange(val: string | null) {
  if (!val) return
  if (val > new Date().toISOString().slice(0, 10)) {
    ElMessage.warning('起始日期不能晚于今天')
    startDateInput.value = journey.startDate ?? ''
    return
  }
  journey.setStartDate(val)
  ElMessage.success('蓄发起始日期已更新，阶段进度已重新计算')
}

const allMilestones = computed(() => growthStages.flatMap((s) => s.milestones))

const nextMilestoneInfo = computed(() => {
  return allMilestones.value.find((m) => m.month === journey.nextMilestone)
})

const monthsRemaining = computed(() => {
  return Math.max(0, journey.targetMonths - journey.currentMonth)
})

const checkInForm = reactive({
  date: new Date().toISOString().slice(0, 10),
  lengthCm: undefined as number | undefined,
  mood: '清爽利落',
  note: '',
  photoDataUrl: '',
})

const moodOptions = [
  { label: '清爽利落', color: '#7d9b86' },
  { label: '略显尴尬', color: '#7e93b0' },
  { label: '有点想放弃', color: '#c96a5a' },
  { label: '越来越有型', color: '#d4924e' },
]

const fileInputRef = ref<HTMLInputElement | null>(null)

function triggerFileInput() {
  fileInputRef.value?.click()
}

function handlePhotoChange(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    ElMessage.warning('请选择图片文件')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = () => {
      const maxSize = 640
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        checkInForm.photoDataUrl = canvas.toDataURL('image/jpeg', 0.72)
      }
    }
    img.src = e.target?.result as string
  }
  reader.readAsDataURL(file)
  target.value = ''
}

function submitCheckIn() {
  if (!checkInForm.date) {
    ElMessage.warning('请选择打卡日期')
    return
  }
  if (!checkInForm.note.trim() && !checkInForm.photoDataUrl) {
    ElMessage.warning('写一句本月心得，或上传一张照片吧')
    return
  }
  try {
    journey.addCheckIn({
      date: checkInForm.date,
      lengthCm: checkInForm.lengthCm ?? null,
      mood: checkInForm.mood,
      note: checkInForm.note.trim(),
      photoDataUrl: checkInForm.photoDataUrl || undefined,
    })
    ElMessage.success('本月蓄发记录已保存，继续加油！')
    checkInForm.note = ''
    checkInForm.lengthCm = undefined
    checkInForm.photoDataUrl = ''
  } catch {
    ElMessage.error('本地存储空间不足，请尝试不上传照片或删除旧记录')
  }
}

async function removeCheckIn(id: string) {
  try {
    await ElMessageBox.confirm('确定删除这条蓄发记录吗？', '删除记录', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    })
    journey.removeCheckIn(id)
    ElMessage.success('记录已删除')
  } catch {
    // cancelled
  }
}

async function resetAll() {
  try {
    await ElMessageBox.confirm(
      '重置将清空目标发型、起始日期与所有打卡记录，确定要重新开始吗？',
      '重置蓄发档案',
      { confirmButtonText: '确认重置', cancelButtonText: '取消', type: 'warning' },
    )
    journey.resetJourney()
    ElMessage.success('档案已重置，可以随时开始新的蓄发旅程')
  } catch {
    // cancelled
  }
}
</script>

<template>
  <div class="tracker-view">
    <!-- EMPTY STATE -->
    <section v-if="!journey.targetStyle" class="mc-container empty-tracker">
      <div class="empty-tracker__card">
        <div class="empty-tracker__illu">
          <HairIllustration variant="straight" accent="#d4924e" code="00" />
        </div>
        <div class="empty-tracker__content">
          <span class="mc-eyebrow">My Growth Tracker</span>
          <h1>你还没有立下蓄发契约</h1>
          <p>
            留长发是一场 1-2 年的马拉松。先选择一个让你心动的目标发型，<br />
            设定起始日期，我们会为你自动计算所处阶段、预估长度与每月任务。
          </p>
          <div class="empty-tracker__features">
            <div><strong>自动定位</strong><span>根据起始日判断短发 / 尴尬期 / 长发期</span></div>
            <div><strong>月度打卡</strong><span>记录长度、照片与心情，见证每一厘米</span></div>
            <div><strong>里程碑激励</strong><span>解锁 1M / 6M / 12M / 24M 成就徽章</span></div>
          </div>
          <el-button type="primary" size="large" @click="router.push('/styles')">
            去选择目标发型 →
          </el-button>
        </div>
      </div>
    </section>

    <!-- ACTIVE TRACKER -->
    <template v-else>
      <section class="page-hero">
        <div class="mc-container page-hero__row">
          <div>
            <span class="mc-eyebrow">My Growth Tracker</span>
            <h1 class="mc-display-title">我的蓄发档案</h1>
          </div>
          <el-button text type="danger" size="small" @click="resetAll">重置档案</el-button>
        </div>
      </section>

      <!-- DASHBOARD CARDS -->
      <section class="mc-container dashboard-grid">
        <!-- Target Style Card -->
        <div class="dash-card dash-card--target">
          <div class="dash-card__label">TARGET STYLE · 目标发型</div>
          <div class="target-info">
            <div class="target-info__thumb">
              <HairIllustration
                :variant="journey.targetStyle.illustration"
                :accent="journey.targetStyle.accent"
                code="GO"
              />
            </div>
            <div class="target-info__meta">
              <h3>{{ journey.targetStyle.name }}</h3>
              <p class="en">{{ journey.targetStyle.englishName }}</p>
              <div class="target-specs">
                <span>目标 {{ journey.targetStyle.targetLength }}</span>
                <span>周期 {{ journey.targetStyle.periodLabel }}</span>
              </div>
              <el-button size="small" plain @click="router.push('/styles')">更换目标</el-button>
            </div>
          </div>
          <div class="start-date-row">
            <span>起始日期</span>
            <el-date-picker
              v-model="startDateInput"
              type="date"
              value-format="YYYY-MM-DD"
              size="small"
              :clearable="false"
              style="width: 150px"
              @change="handleStartDateChange"
            />
          </div>
        </div>

        <!-- Progress Card -->
        <div class="dash-card dash-card--progress">
          <div class="dash-card__label">PROGRESS · 蓄发进度</div>
          <div class="progress-body">
            <ProgressRing :percent="journey.progressPercent" :size="136" :stroke-width="9">
              <span class="ring-days">{{ journey.daysElapsed }}</span>
              <span class="ring-unit">DAYS</span>
            </ProgressRing>
            <div class="progress-meta">
              <div class="progress-month">
                第 <strong>{{ journey.currentMonth }}</strong> 个月
                <span>/ 目标约 {{ journey.targetMonths }} 个月</span>
              </div>
              <p>已完成总进度的 <strong class="copper">{{ journey.progressPercent }}%</strong></p>
              <p>距离目标周期还剩约 <strong class="copper">{{ monthsRemaining }}</strong> 个月</p>
            </div>
          </div>
        </div>

        <!-- Stage & Next Milestone -->
        <div class="dash-card dash-card--stage">
          <div class="dash-card__label">CURRENT STAGE · 当前阶段</div>
          <div class="stage-now">
            <StageBadge :stage="journey.currentStage.id" />
            <h3>{{ journey.currentStage.name }}</h3>
            <p class="stage-est">当前预估长度：<strong>~ {{ journey.estimatedLengthCm }} cm</strong></p>
          </div>
          <div class="next-box">
            <div class="next-box__head">
              <el-icon :size="14"><Flag /></el-icon>
              下一里程碑 · Month {{ journey.nextMilestone }}
            </div>
            <strong class="next-box__title">{{ nextMilestoneInfo?.title }}</strong>
            <p class="next-box__detail">{{ nextMilestoneInfo?.detail }}</p>
          </div>
        </div>
      </section>

      <!-- MILESTONE TRACK -->
      <section class="mc-container milestone-track-card">
        <div class="milestone-track-card__head">
          <h3>成长里程碑</h3>
          <span>点击徽章可切换达成状态</span>
        </div>
        <div class="milestone-track">
          <div class="milestone-track__line">
            <div
              class="milestone-track__line-fill"
              :style="{ width: `${Math.min(100, (journey.currentMonth / 24) * 100)}%` }"
            />
          </div>
          <div class="milestone-track__nodes">
            <button
              v-for="m in allMilestones"
              :key="m.month"
              class="track-node"
              :class="{
                'is-reached': journey.currentMonth >= m.month,
                'is-done': journey.completedMilestones.includes(m.month),
              }"
              @click="journey.toggleMilestone(m.month)"
            >
              <span class="track-node__dot">
                <i v-if="journey.completedMilestones.includes(m.month)">★</i>
              </span>
              <span class="track-node__month">{{ m.month }}M</span>
              <span class="track-node__title">{{ m.title }}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- CHECK-IN SECTION -->
      <section class="mc-container checkin-section">
        <!-- Form -->
        <div class="checkin-form-card">
          <div class="checkin-form-card__head">
            <h3>记录本月成长</h3>
            <p>建议每月固定一天，在相同光线下拍一张侧面/背面照。</p>
          </div>
          <el-form label-position="top" @submit.prevent>
            <div class="form-row">
              <el-form-item label="打卡日期" class="flex-1">
                <el-date-picker
                  v-model="checkInForm.date"
                  type="date"
                  value-format="YYYY-MM-DD"
                  :clearable="false"
                  style="width: 100%"
                />
              </el-form-item>
              <el-form-item label="当前长度 (cm，选填)" class="flex-1">
                <el-input-number
                  v-model="checkInForm.lengthCm"
                  :min="0"
                  :max="100"
                  :step="0.5"
                  :precision="1"
                  placeholder="如 12.5"
                  style="width: 100%"
                />
              </el-form-item>
            </div>

            <el-form-item label="本月状态">
              <div class="mood-options">
                <button
                  v-for="mood in moodOptions"
                  :key="mood.label"
                  type="button"
                  class="mood-chip"
                  :class="{ 'is-active': checkInForm.mood === mood.label }"
                  :style="{ '--mood-color': mood.color }"
                  @click="checkInForm.mood = mood.label"
                >
                  {{ mood.label }}
                </button>
              </div>
            </el-form-item>

            <el-form-item label="本月心得 / 修剪记录">
              <el-input
                v-model="checkInForm.note"
                type="textarea"
                :rows="3"
                maxlength="200"
                show-word-limit
                placeholder="例如：刘海终于能扎起来了！本月只让师傅修了后颈碎发，用了发箍后清爽很多……"
              />
            </el-form-item>

            <el-form-item label="成长照片（本地保存，自动压缩）">
              <div
                class="photo-uploader"
                :class="{ 'has-photo': checkInForm.photoDataUrl }"
                @click="triggerFileInput"
              >
                <input
                  ref="fileInputRef"
                  type="file"
                  accept="image/*"
                  hidden
                  @change="handlePhotoChange"
                />
                <template v-if="checkInForm.photoDataUrl">
                  <img :src="checkInForm.photoDataUrl" alt="本月蓄发照片预览" />
                  <div class="photo-uploader__mask">点击更换照片</div>
                </template>
                <template v-else>
                  <el-icon :size="22"><Camera /></el-icon>
                  <span>点击上传本月照片</span>
                </template>
              </div>
            </el-form-item>

            <el-button type="primary" size="large" style="width: 100%" @click="submitCheckIn">
              保存本月蓄发记录
            </el-button>
          </el-form>
        </div>

        <!-- History Timeline -->
        <div class="checkin-history">
          <div class="checkin-history__head">
            <h3>成长足迹 <span>{{ journey.checkIns.length }} 条记录</span></h3>
          </div>

          <div v-if="journey.checkIns.length" class="history-list">
            <article v-for="record in journey.checkIns" :key="record.id" class="history-item">
              <div class="history-item__rail">
                <span class="history-item__month">M{{ record.month }}</span>
                <span class="history-item__line" />
              </div>
              <div class="history-item__card">
                <div class="history-item__head">
                  <div class="history-item__meta">
                    <span class="history-date">{{ record.date }}</span>
                    <StageBadge :stage="record.stage" subtle />
                    <span class="history-mood">{{ record.mood }}</span>
                    <span v-if="record.lengthCm" class="history-length">{{ record.lengthCm }} cm</span>
                  </div>
                  <el-button
                    text
                    type="danger"
                    size="small"
                    :icon="Delete"
                    aria-label="删除记录"
                    @click="removeCheckIn(record.id)"
                  />
                </div>
                <p v-if="record.note" class="history-item__note">{{ record.note }}</p>
                <el-image
                  v-if="record.photoDataUrl"
                  :src="record.photoDataUrl"
                  :preview-src-list="[record.photoDataUrl]"
                  fit="cover"
                  class="history-item__photo"
                  preview-teleported
                />
              </div>
            </article>
          </div>

          <div v-else class="history-empty">
            <span class="mc-outline-number history-empty__num">01</span>
            <h4>第一条记录，从现在开始</h4>
            <p>完成左侧打卡，记录你留长发的第一个月。<br />未来的你会感谢今天没有走进理发店推平头的自己。</p>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped lang="scss">
.page-hero {
  padding: 52px 0 28px;

  .mc-display-title {
    margin-top: 12px;
    font-size: clamp(28px, 3.6vw, 42px);
  }

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
}

.empty-tracker {
  padding-top: 56px;
  padding-bottom: 40px;

  &__card {
    display: grid;
    grid-template-columns: 42% 1fr;
    gap: 48px;
    align-items: center;
    background: var(--mc-charcoal);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-lg);
    overflow: hidden;
  }

  &__illu {
    height: 100%;
    min-height: 440px;

    :deep(.hair-illustration) {
      height: 100%;
    }
  }

  &__content {
    padding: 48px 48px 48px 0;

    h1 {
      font-size: 32px;
      font-weight: 800;
      color: var(--mc-ivory);
      margin: 16px 0;
    }

    > p {
      font-size: 14px;
      line-height: 1.9;
      color: var(--mc-silver);
    }
  }

  &__features {
    display: grid;
    gap: 14px;
    margin: 28px 0 32px;

    div {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding-left: 14px;
      border-left: 2px solid var(--mc-copper);
    }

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

.dashboard-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr;
  gap: 20px;
}

.dash-card {
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-md);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;

  &__label {
    font-family: var(--mc-font-display);
    font-size: 11px;
    letter-spacing: 0.16em;
    color: var(--mc-muted);
  }
}

.target-info {
  display: flex;
  gap: 16px;
  flex: 1;

  &__thumb {
    width: 108px;
    height: 132px;
    flex-shrink: 0;
    border-radius: var(--mc-radius-sm);
    overflow: hidden;
    border: 1px solid var(--mc-line);
  }

  &__meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    h3 {
      font-size: 19px;
      color: var(--mc-ivory);
    }

    .en {
      font-family: var(--mc-font-serif);
      font-style: italic;
      font-size: 12px;
      color: var(--mc-copper);
      margin-top: 3px;
    }

    .target-specs {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin: 12px 0;
      font-size: 12px;
      color: var(--mc-silver);
    }
  }
}

.start-date-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--mc-line);
  font-size: 13px;
  color: var(--mc-silver);
}

.progress-body {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.ring-days {
  font-family: var(--mc-font-display);
  font-size: 38px;
  font-weight: 900;
  color: var(--mc-ivory);
  line-height: 1;
}

.ring-unit {
  font-family: var(--mc-font-display);
  font-size: 10px;
  letter-spacing: 0.2em;
  color: var(--mc-copper);
  margin-top: 4px;
}

.progress-meta {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: var(--mc-silver);

  .progress-month {
    font-size: 15px;
    color: var(--mc-ivory);
    padding-bottom: 10px;
    border-bottom: 1px solid var(--mc-line);

    strong {
      font-family: var(--mc-font-display);
      font-size: 26px;
      color: var(--mc-copper-light);
      padding: 0 2px;
    }

    span {
      font-size: 12px;
      color: var(--mc-muted);
    }
  }

  .copper {
    color: var(--mc-copper-light);
  }
}

.stage-now {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  h3 {
    font-size: 22px;
    color: var(--mc-ivory);
  }

  .stage-est {
    font-size: 13px;
    color: var(--mc-silver);

    strong {
      color: var(--mc-copper-light);
    }
  }
}

.next-box {
  margin-top: auto;
  padding: 14px;
  background: var(--mc-copper-glow);
  border: 1px solid var(--mc-copper-border);
  border-radius: var(--mc-radius-sm);

  &__head {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    color: var(--mc-copper-light);
  }

  &__title {
    display: block;
    font-size: 16px;
    color: var(--mc-ivory);
    margin: 6px 0;
  }

  &__detail {
    font-size: 12px;
    line-height: 1.65;
    color: var(--mc-silver);
  }
}

.milestone-track-card {
  margin-top: 20px;
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-md);
  padding: 24px 28px 28px;

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 24px;

    h3 {
      font-size: 16px;
      color: var(--mc-ivory);
    }

    span {
      font-size: 12px;
      color: var(--mc-muted);
    }
  }
}

.milestone-track {
  position: relative;

  &__line {
    position: absolute;
    top: 9px;
    left: 4%;
    right: 4%;
    height: 2px;
    background: var(--mc-elevated);

    &-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--mc-stage-1), var(--mc-stage-2), var(--mc-copper));
      transition: width 0.6s var(--mc-ease);
    }
  }

  &__nodes {
    position: relative;
    display: grid;
    grid-template-columns: repeat(8, 1fr);
  }

  .track-node {
    background: transparent;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    padding: 0 4px;

    &__dot {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--mc-slate);
      border: 2px solid var(--mc-line-light);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.25s;

      i {
        font-size: 10px;
        color: #14100b;
        font-style: normal;
      }
    }

    &__month {
      font-family: var(--mc-font-display);
      font-size: 13px;
      font-weight: 700;
      color: var(--mc-muted);
      margin-top: 4px;
    }

    &__title {
      font-size: 11px;
      color: var(--mc-muted);
      text-align: center;
    }

    &.is-reached {
      .track-node__dot {
        border-color: var(--mc-copper);
        background: var(--mc-copper-dark);
      }
      .track-node__month {
        color: var(--mc-copper-light);
      }
      .track-node__title {
        color: var(--mc-silver);
      }
    }

    &.is-done {
      .track-node__dot {
        background: var(--mc-copper);
        border-color: var(--mc-copper);
        box-shadow: 0 0 12px rgba(212, 146, 78, 0.4);
      }
      .track-node__title {
        color: var(--mc-ivory);
      }
    }
  }
}

.checkin-section {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 28px;
  margin-top: 28px;
  align-items: start;
}

.checkin-form-card {
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-md);
  padding: 26px;
  position: sticky;
  top: 92px;

  &__head {
    margin-bottom: 22px;

    h3 {
      font-size: 18px;
      color: var(--mc-ivory);
    }

    p {
      font-size: 12px;
      line-height: 1.6;
      color: var(--mc-muted);
      margin-top: 6px;
    }
  }

  .form-row {
    display: flex;
    gap: 12px;

    .flex-1 {
      flex: 1;
      min-width: 0;
    }
  }

  :deep(.el-form-item__label) {
    color: var(--mc-silver);
    font-size: 13px;
  }

  :deep(.el-input-number .el-input__inner) {
    text-align: left;
  }
}

.mood-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mood-chip {
  padding: 5px 11px;
  font-size: 12px;
  color: var(--mc-silver);
  background: var(--mc-slate);
  border: 1px solid var(--mc-line);
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s;

  &.is-active {
    color: var(--mood-color);
    border-color: var(--mood-color);
    background: color-mix(in srgb, var(--mood-color) 12%, transparent);
    font-weight: 600;
  }
}

.photo-uploader {
  width: 100%;
  height: 108px;
  border: 1px dashed var(--mc-line-light);
  border-radius: var(--mc-radius-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--mc-muted);
  font-size: 12px;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: border-color 0.2s;

  &:hover {
    border-color: var(--mc-copper);
    color: var(--mc-copper-light);
  }

  &.has-photo {
    border-style: solid;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .photo-uploader__mask {
      position: absolute;
      inset: 0;
      background: rgba(11, 13, 16, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mc-ivory);
      opacity: 0;
      transition: opacity 0.2s;
    }

    &:hover .photo-uploader__mask {
      opacity: 1;
    }
  }
}

.checkin-history {
  min-height: 400px;

  &__head {
    margin-bottom: 20px;

    h3 {
      font-size: 18px;
      color: var(--mc-ivory);

      span {
        font-size: 13px;
        font-weight: 400;
        color: var(--mc-copper);
        margin-left: 8px;
      }
    }
  }
}

.history-list {
  display: grid;
  gap: 18px;
}

.history-item {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 14px;

  &__rail {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__month {
    font-family: var(--mc-font-display);
    font-size: 13px;
    font-weight: 800;
    color: var(--mc-copper);
    background: var(--mc-copper-glow);
    border: 1px solid var(--mc-copper-border);
    padding: 4px 8px;
    border-radius: 2px;
    white-space: nowrap;
  }

  &__line {
    width: 1px;
    flex: 1;
    background: var(--mc-line);
    margin-top: 8px;
  }

  &__card {
    background: var(--mc-charcoal);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);
    padding: 18px 20px;
  }

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  &__meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 12px;

    .history-date {
      color: var(--mc-ivory);
      font-weight: 600;
    }

    .history-mood {
      color: var(--mc-copper-light);
    }

    .history-length {
      color: var(--mc-silver);
      font-family: var(--mc-font-display);
    }
  }

  &__note {
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
    margin-top: 10px;
    white-space: pre-wrap;
  }

  &__photo {
    margin-top: 12px;
    width: 140px;
    height: 140px;
    border-radius: var(--mc-radius-sm);
    border: 1px solid var(--mc-line);
    cursor: zoom-in;
  }
}

.history-empty {
  position: relative;
  padding: 48px 32px;
  background: var(--mc-charcoal);
  border: 1px dashed var(--mc-line-light);
  border-radius: var(--mc-radius-md);
  overflow: hidden;

  &__num {
    position: absolute;
    right: 16px;
    bottom: -12px;
    font-size: 120px;
    opacity: 0.4;
  }

  h4 {
    font-size: 17px;
    color: var(--mc-ivory);
    margin-bottom: 10px;
  }

  p {
    font-size: 13px;
    line-height: 1.85;
    color: var(--mc-silver);
  }
}

@media (max-width: 1080px) {
  .dashboard-grid {
    grid-template-columns: 1fr 1fr;
  }

  .dash-card--target {
    grid-column: 1 / -1;
  }

  .checkin-section {
    grid-template-columns: 1fr;
  }

  .checkin-form-card {
    position: static;
  }
}

@media (max-width: 760px) {
  .empty-tracker__card {
    grid-template-columns: 1fr;
    gap: 0;

    .empty-tracker__illu {
      min-height: 280px;
      max-height: 320px;
    }

    .empty-tracker__content {
      padding: 28px 24px 36px;
    }
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .milestone-track {
    overflow-x: auto;
    padding-bottom: 8px;

    &__nodes {
      min-width: 680px;
    }

    &__line {
      min-width: 620px;
    }
  }
}
</style>
