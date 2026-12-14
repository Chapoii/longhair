export type StageId = 1 | 2 | 3

export type IllustrationKey =
  | 'samurai'
  | 'slickback'
  | 'curtain'
  | 'wolf'
  | 'wavy'
  | 'sidepart'
  | 'straight'
  | 'braids'

export interface CelebrityRef {
  name: string
  note: string
}

export interface HairStyle {
  id: string
  name: string
  englishName: string
  category: '束发' | '披发' | '卷发' | '个性'
  targetLength: string
  periodLabel: string
  minMonths: number
  maxMonths: number
  difficulty: number
  faceShapes: string[]
  hairTextures: string[]
  tags: string[]
  description: string
  careTips: string[]
  celebrities: CelebrityRef[]
  illustration: IllustrationKey
  accent: string
}

export interface StageMilestone {
  month: number
  title: string
  detail: string
}

export interface GrowthStage {
  id: StageId
  code: string
  name: string
  subName: string
  months: string
  minMonth: number
  maxMonth: number
  lengthRange: string
  slogan: string
  description: string
  color: string
  challenges: string[]
  dos: string[]
  donts: string[]
  milestones: StageMilestone[]
  barberScript: string
  recommendedGear: string[]
}

export type GearCategory = '遮盖' | '固定' | '造型' | '养护'

export interface GearItem {
  id: string
  name: string
  englishName: string
  category: GearCategory
  icon: string
  stages: StageId[]
  tagline: string
  purpose: string
  howTo: string
  buyingGuide: string[]
  pitfall: string
}

export interface CheckInRecord {
  id: string
  date: string
  month: number
  lengthCm: number | null
  stage: StageId
  mood: string
  note: string
  photoDataUrl?: string
}
