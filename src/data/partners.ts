import type { StageId } from '@/types'

export interface ServicePackage {
  id: string
  name: string
  subtitle: string
  priceMin: number
  priceMax: number
  duration: string
  stages: StageId[]
  commissionRate: number
  includes: string[]
  painPoint: string
}

export interface CommissionTier {
  name: string
  rate: string
  scope: string
  note: string
}

export const servicePackages: ServicePackage[] = [
  {
    id: 'trim-contour',
    name: '轮廓精修 · 免剪长套餐',
    subtitle: '只修鬓角与后颈，一厘米都不动顶区',
    priceMin: 128,
    priceMax: 198,
    duration: '45 分钟',
    stages: [1, 2],
    commissionRate: 12,
    includes: ['蓄发阶段与头型评估', '后颈发际线与鬓角轮廓精修', '顶区与刘海零长度修剪承诺书', '居家吹发与造型指导'],
    painPoint: '解决短发期「想修干净轮廓，却被推子推回寸头」的恐惧。',
  },
  {
    id: 'awkward-reshape',
    name: '尴尬期重塑 · 狼尾 / 微分碎盖',
    subtitle: '内部去重量，保留长度也能轻盈有型',
    priceMin: 168,
    priceMax: 268,
    duration: '60 分钟',
    stages: [2],
    commissionRate: 15,
    includes: ['发型师 1v1 沟通目标发型图', '内部结构去重量与两侧衔接', '刘海遮眼定向修剪', '现场教学发泥/发箍造型手法'],
    painPoint: '解决 6-12 个月尴尬期「像锅盖、外翘、理发师一剪就短」的崩溃。',
  },
  {
    id: 'dusting-scalp',
    name: 'Dusting 除尘修剪 + 头皮养护',
    subtitle: '长发期的分叉管理与头皮健康SPA',
    priceMin: 198,
    priceMax: 328,
    duration: '75 分钟',
    stages: [3],
    commissionRate: 15,
    includes: ['头皮油脂与毛囊健康检测', '温和深层清洁与舒缓护理', '仅剪 0.5-1cm 分叉发尾（Dusting）', '居家洗护与真丝护发方案'],
    painPoint: '解决长发期「发尾开叉不敢剪、头皮被长发闷住」的养护盲区。',
  },
  {
    id: 'image-design',
    name: '1v1 男士个人形象设计',
    subtitle: '发型 + 眉形 + 穿搭风格整体定位',
    priceMin: 399,
    priceMax: 899,
    duration: '90-120 分钟',
    stages: [1, 2, 3],
    commissionRate: 20,
    includes: ['脸型/头型/发质/职业场景诊断', '目标长发路线图定制（含月度节点）', '眉形修整与面部轮廓优化', '穿搭色系与风格建议手册'],
    painPoint: '解决「只换发型不够帅，想系统性提升个人形象」的高阶需求。',
  },
]

export const commissionTiers: CommissionTier[] = [
  {
    name: '基础轮廓修剪预约',
    rate: '8% - 10%',
    scope: '标准洗剪吹与轮廓精修订单',
    note: '对齐美团丽人 6%-10% 佣金带，商家零入驻费、零年费，按实际核销订单计费。',
  },
  {
    name: '蓄发专属特色套餐',
    rate: '12% - 15%',
    scope: '免剪长精修 / 尴尬期重塑 / Dusting 养护',
    note: '平台提供标准化服务流程（SOP）、目标发型图与阶段话术，溢价部分按效果分成。',
  },
  {
    name: '1v1 个人形象设计',
    rate: '18% - 20%',
    scope: '独立形象设计师 / Barber 主理人高客单服务',
    note: '参考海外 Fresha 新客首单 20% 抽佣模式；同一用户复购订单次年起降至 5% 或免佣。',
  },
]

export const merchantValues = [
  {
    title: '精准高意向客流',
    desc: '用户已选定目标发型并坚持蓄发数月，不再是「随便剪短」的比价客，而是愿意为技术与审美付费的精准客群。',
  },
  {
    title: '标准化 SOP 降低沟通成本',
    desc: '直接同步用户的「目标发型卡 + 当前月份 + 禁剪红线」，减少发型师与顾客之间的认知偏差与翻车纠纷。',
  },
  {
    title: '纯 CPS 按效果付费',
    desc: '0 元入驻、0 元保证金（试运营期），仅在订单实际到店核销后按比例抽佣，未成交不产生任何费用。',
  },
  {
    title: '主理人 IP 共建',
    desc: '74.4% 消费者更信任发型师本人而非门店品牌。为擅长留长发/狼尾/复古背头的发型师建立个人作品档案。',
  },
]
