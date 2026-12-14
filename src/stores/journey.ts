import { defineStore } from 'pinia'
import type { CheckInRecord, GrowthStage, HairStyle, StageId } from '@/types'
import { hairStyles } from '@/data/styles'
import { getStageByMonth } from '@/data/roadmap'

const STORAGE_KEY = 'mane_club_journey_v1'

interface JourneyState {
  targetStyleId: string | null
  startDate: string | null
  checkIns: CheckInRecord[]
  completedMilestones: number[]
}

function loadState(): JourneyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore corrupted local storage
  }
  return {
    targetStyleId: null,
    startDate: null,
    checkIns: [],
    completedMilestones: [],
  }
}

export const useJourneyStore = defineStore('journey', {
  state: (): JourneyState => loadState(),
  getters: {
    targetStyle(state): HairStyle | undefined {
      return hairStyles.find((s) => s.id === state.targetStyleId)
    },
    daysElapsed(state): number {
      if (!state.startDate) return 0
      const start = new Date(state.startDate + 'T00:00:00').getTime()
      const now = new Date().getTime()
      return Math.max(0, Math.floor((now - start) / 86400000))
    },
    currentMonth(): number {
      if (!this.startDate) return 0
      return Math.floor(this.daysElapsed / 30.4375) + 1
    },
    currentStage(): GrowthStage {
      return getStageByMonth(this.currentMonth || 1)
    },
    targetMonths(): number {
      return this.targetStyle?.maxMonths ?? 18
    },
    progressPercent(): number {
      if (!this.startDate) return 0
      const pct = (this.currentMonth / this.targetMonths) * 100
      return Math.min(100, Math.max(2, Math.round(pct)))
    },
    estimatedLengthCm(): number {
      const latest = [...this.checkIns].sort((a, b) => b.month - a.month)[0]
      if (latest?.lengthCm) return latest.lengthCm
      return Math.round(this.currentMonth * 1.2 * 10) / 10
    },
    nextMilestone(): number {
      const all = [1, 2, 3, 6, 9, 12, 15, 18, 24]
      return all.find((m) => m >= (this.currentMonth || 1)) ?? 24
    },
  },
  actions: {
    persist() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          targetStyleId: this.targetStyleId,
          startDate: this.startDate,
          checkIns: this.checkIns,
          completedMilestones: this.completedMilestones,
        }),
      )
    },
    setTargetStyle(id: string, startDate?: string) {
      this.targetStyleId = id
      if (!this.startDate) {
        this.startDate = startDate ?? new Date().toISOString().slice(0, 10)
      }
      this.persist()
    },
    setStartDate(date: string) {
      this.startDate = date
      this.persist()
    },
    addCheckIn(payload: { date: string; lengthCm: number | null; mood: string; note: string; photoDataUrl?: string }) {
      const month = this.currentMonth || 1
      const record: CheckInRecord = {
        id: `ck_${Date.now()}`,
        stage: getStageByMonth(month).id as StageId,
        month,
        ...payload,
      }
      this.checkIns.unshift(record)
      this.persist()
    },
    removeCheckIn(id: string) {
      this.checkIns = this.checkIns.filter((c) => c.id !== id)
      this.persist()
    },
    toggleMilestone(month: number) {
      const idx = this.completedMilestones.indexOf(month)
      if (idx > -1) this.completedMilestones.splice(idx, 1)
      else this.completedMilestones.push(month)
      this.persist()
    },
    resetJourney() {
      this.targetStyleId = null
      this.startDate = null
      this.checkIns = []
      this.completedMilestones = []
      this.persist()
    },
  },
})
