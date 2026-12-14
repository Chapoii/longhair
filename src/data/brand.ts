export const brandInfo = {
  name: 'MANE · 蓄',
  fullName: 'MANE CLUB 男士蓄发成长指南',
  slogan: '把时间，留成锋芒。',
  subSlogan: '克制修剪，野蛮生长。一场为期 1-2 年的男士长期主义实验。',
  positioning:
    '面向 18-35 岁希望留长发的男性用户的「目标驱动型蓄发陪伴与决策平台」。以目标发型为锚点，以三阶段成长路线为骨架，以尴尬期工具装备为武器，帮助男性科学、体面地度过 1-2 年蓄发周期。',
  personality: ['克制内敛', '硬朗绅士', '长期主义', 'Quiet Rebellion（安静的叛逆）'],
  painPoints: [
    {
      title: '审美模糊，不知留什么',
      desc: '想留长发却不知道哪款适合自己脸型与发质，缺乏直观的模板与明星参考。',
      solution: '目标发型库：8 款经典模板 + 风格化矢量图解 + 明星范本 + 脸型/发质筛选。',
    },
    {
      title: '尴尬期崩溃，中途放弃',
      desc: '6-12 个月头发遮眼、外翘、贴头皮，不会打理，一怒之下剪回短发。',
      solution: '阶段生存指南 + 装备库：按尴尬场景匹配帽子、发箍、发夹与造型手法。',
    },
    {
      title: '理发师沟通失控',
      desc: '一句「修一下」被剪回解放前，两侧推高导致上下断层，无法顺利留长。',
      solution: '免剪策略 + 一键复制话术：明确「只修轮廓/分叉，不碰顶区长度」。',
    },
  ],
  roadmapPrd: [
    { version: 'V1.0 MVP（当前）', items: ['目标发型库与 SVG 图解', '三阶段攻略与话术库', '尴尬期装备指南', '本地蓄发档案与月度打卡'] },
    { version: 'V1.5 社区化', items: ['真人打卡广场与同目标搭子', 'AI 脸型测发与目标匹配', '理发店避雷地图与评价'] },
    { version: 'V2.0 3D 试戴', items: ['3D 发型模型实时试戴', 'AR 尴尬期造型模拟', '专业发型师 1v1 阶段诊断'] },
  ],
}

export const colorTokens = [
  { name: '曜石黑 Obsidian', hex: '#0B0D10', varName: '--mc-obsidian', role: '主背景 / 深邃基底', textDark: false },
  { name: '炭黑 Charcoal', hex: '#12151A', varName: '--mc-charcoal', role: '卡片表面 / 容器', textDark: false },
  { name: '浮石灰 Slate', hex: '#191D24', varName: '--mc-slate', role: '悬浮层 / 输入框', textDark: false },
  { name: '暖米白 Ivory', hex: '#F2EFE9', varName: '--mc-ivory', role: '主标题 / 核心文案', textDark: true },
  { name: '熔岩铜 Copper', hex: '#D4924E', varName: '--mc-copper', role: '品牌主色 / 行动召唤', textDark: true },
  { name: '琥珀金 Amber', hex: '#D9A05B', varName: '--mc-stage-1', role: 'Phase 01 短发期', textDark: true },
  { name: '岩层蓝 Slate Blue', hex: '#7E93B0', varName: '--mc-stage-2', role: 'Phase 02 中长发尴尬期', textDark: false },
  { name: '赤铜 Red Copper', hex: '#C87D5A', varName: '--mc-stage-3', role: 'Phase 03 长发期', textDark: true },
]
