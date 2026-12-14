<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { CircleCheck, Shop, User } from '@element-plus/icons-vue'
import { servicePackages, commissionTiers, merchantValues } from '@/data/partners'
import type { ServicePackage } from '@/data/partners'
import StageBadge from '@/components/brand/StageBadge.vue'

const bookingVisible = ref(false)
const merchantVisible = ref(false)
const activePackage = ref<ServicePackage | null>(null)
const bookingType = ref<'user' | 'merchant'>('user')

const bookingForm = reactive({
  packageId: '',
  city: '',
  date: '',
  contact: '',
  stage: 2,
  note: '',
})

const merchantForm = reactive({
  shopName: '',
  city: '',
  contactName: '',
  phone: '',
  specialty: [] as string[],
})

const specialtyOptions = ['男士长发 / 武士头', '狼尾 / 鲻鱼头', '复古油头 / Barber', '个人形象设计', '头皮养护']

function openBooking(pkg?: ServicePackage) {
  bookingType.value = 'user'
  activePackage.value = pkg ?? null
  bookingForm.packageId = pkg?.id ?? servicePackages[0].id
  bookingVisible.value = true
}

function submitBooking() {
  if (!bookingForm.city || !bookingForm.contact) {
    ElMessage.warning('请填写所在城市与联系方式')
    return
  }
  const records = JSON.parse(localStorage.getItem('mane_club_bookings') || '[]')
  records.unshift({ ...bookingForm, type: 'booking', createdAt: new Date().toISOString() })
  localStorage.setItem('mane_club_bookings', JSON.stringify(records))
  bookingVisible.value = false
  ElMessage.success('预约意向已提交！蓄发顾问将在 24 小时内与你确认附近合作门店档期。')
  bookingForm.note = ''
}

function submitMerchant() {
  if (!merchantForm.shopName || !merchantForm.phone) {
    ElMessage.warning('请填写门店/工作室名称与联系电话')
    return
  }
  const records = JSON.parse(localStorage.getItem('mane_club_bookings') || '[]')
  records.unshift({ ...merchantForm, type: 'merchant', createdAt: new Date().toISOString() })
  localStorage.setItem('mane_club_bookings', JSON.stringify(records))
  merchantVisible.value = false
  ElMessage.success('入驻申请已提交！招商团队将尽快联系你进行技术与服务标准审核。')
}
</script>

<template>
  <div class="partners-view">
    <section class="page-hero">
      <div class="mc-container page-hero__grid">
        <div>
          <span class="mc-eyebrow">MANE Partner · Barbershop & Image Design</span>
          <h1 class="mc-display-title">让每一厘米，<br />都被专业对待。</h1>
          <p class="page-hero__desc">
            连接「想留长发的男士」与「真正懂留长的发型师 / 形象设计师」。<br />
            拒绝冲动剪短，预约蓄发友好型修剪、尴尬期重塑与个人形象设计服务。
          </p>
          <div class="page-hero__actions">
            <el-button type="primary" size="large" @click="openBooking()">
              预约附近蓄发友好门店 →
            </el-button>
            <el-button size="large" plain type="primary" @click="merchantVisible = true">
              商家 / 设计师入驻
            </el-button>
          </div>
        </div>
        <div class="model-card">
          <span class="model-card__label">HOW IT WORKS · 按效果付费</span>
          <div class="model-flow">
            <div class="flow-step">
              <strong>01</strong>
              <span>用户选定目标<br />坚持蓄发打卡</span>
            </div>
            <span class="flow-arrow">→</span>
            <div class="flow-step">
              <strong>02</strong>
              <span>匹配懂留长的<br />门店与设计师</span>
            </div>
            <span class="flow-arrow">→</span>
            <div class="flow-step">
              <strong>03</strong>
              <span>到店核销订单<br />平台按比例抽佣</span>
            </div>
          </div>
          <div class="model-card__foot">
            <span>0 元入驻费</span>
            <span>核销后计费</span>
            <span>新客抽佣 · 复购降佣</span>
          </div>
        </div>
      </div>
    </section>

    <!-- C-SIDE SERVICE PACKAGES -->
    <section class="mc-container pkg-section">
      <div class="section-head">
        <span class="mc-eyebrow">For Men · 蓄发专属服务</span>
        <h2 class="mc-display-title">为「留长发」重新设计的服务套餐</h2>
        <p class="section-sub">明码标价，服务边界写进订单。价格区间因城市与发型师资历而异，以下平台技术服务费已包含在商家合作价中。</p>
      </div>

      <div class="pkg-grid">
        <article v-for="pkg in servicePackages" :key="pkg.id" class="pkg-card mc-card mc-card--interactive">
          <div class="pkg-card__top">
            <div class="pkg-card__stages">
              <StageBadge v-for="s in pkg.stages" :key="s" :stage="s" subtle />
            </div>
            <span class="pkg-card__duration">{{ pkg.duration }}</span>
          </div>
          <h3>{{ pkg.name }}</h3>
          <p class="pkg-card__subtitle">{{ pkg.subtitle }}</p>
          <div class="pkg-card__price">
            <span class="currency">¥</span>
            <span class="amount">{{ pkg.priceMin }}<small>-{{ pkg.priceMax }}</small></span>
            <span class="unit">/ 次</span>
          </div>
          <ul class="pkg-card__includes">
            <li v-for="item in pkg.includes" :key="item">
              <el-icon :size="14" color="#7d9b86"><CircleCheck /></el-icon>
              {{ item }}
            </li>
          </ul>
          <p class="pkg-card__pain">{{ pkg.painPoint }}</p>
          <div class="pkg-card__footer">
            <span class="commission-note">平台服务费 {{ pkg.commissionRate }}%</span>
            <el-button type="primary" @click="openBooking(pkg)">立即预约</el-button>
          </div>
        </article>
      </div>
    </section>

    <!-- B-SIDE MERCHANT VALUE -->
    <section class="mc-container merchant-section">
      <div class="merchant-panel">
        <div class="merchant-panel__head">
          <span class="mc-eyebrow">For Barbers & Designers · 商家增长合作</span>
          <h2 class="mc-display-title">把「不剪短」变成门店的新利润点</h2>
          <p>
            传统美发店依赖 20 天一次的高频剪短，而蓄发人群需要的是「低频率、高客单、强信任」的阶段性精修与形象设计。
            加入 MANE 合作网络，承接这批正在寻找靠谱托尼老师的高净值男士。
          </p>
        </div>

        <div class="value-grid">
          <div v-for="(v, i) in merchantValues" :key="v.title" class="value-item">
            <span class="value-item__num">0{{ i + 1 }}</span>
            <h4>{{ v.title }}</h4>
            <p>{{ v.desc }}</p>
          </div>
        </div>

        <div class="commission-table-wrap">
          <h3>阶梯佣金与合作模式（试运营期政策）</h3>
          <el-table :data="commissionTiers" style="width: 100%">
            <el-table-column prop="name" label="合作品类" min-width="160" />
            <el-table-column prop="rate" label="抽佣比例" width="130">
              <template #default="{ row }">
                <span class="rate-cell">{{ row.rate }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="scope" label="适用范围" min-width="200" />
            <el-table-column prop="note" label="结算与复购规则" min-width="280" />
          </el-table>
          <div class="merchant-cta-row">
            <div class="recruit-hint">
              <el-icon :size="18" color="#d4924e"><Shop /></el-icon>
              <span>首批重点招募城市：北京 / 上海 / 广州 / 深圳 / 杭州 / 成都（每城限 10 家种子门店，享首年佣金 8 折）</span>
            </div>
            <el-button type="primary" size="large" @click="merchantVisible = true">
              申请成为合作门店 / 设计师
            </el-button>
          </div>
        </div>
      </div>
    </section>

    <!-- BOOKING DIALOG -->
    <el-dialog v-model="bookingVisible" title="预约蓄发专属服务" width="min(520px, 94%)" align-center>
      <el-form label-position="top">
        <el-form-item label="选择服务套餐">
          <el-select v-model="bookingForm.packageId" style="width: 100%">
            <el-option v-for="p in servicePackages" :key="p.id" :label="`${p.name}（¥${p.priceMin}-${p.priceMax}）`" :value="p.id" />
          </el-select>
        </el-form-item>
        <div class="dialog-form-row">
          <el-form-item label="所在城市" class="flex-1">
            <el-input v-model="bookingForm.city" placeholder="如：上海" />
          </el-form-item>
          <el-form-item label="期望到店日期" class="flex-1">
            <el-date-picker v-model="bookingForm.date" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
          </el-form-item>
        </div>
        <el-form-item label="你目前的蓄发阶段">
          <el-radio-group v-model="bookingForm.stage">
            <el-radio-button :value="1">1-3月 短发期</el-radio-button>
            <el-radio-button :value="2">4-12月 尴尬期</el-radio-button>
            <el-radio-button :value="3">12月+ 长发期</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="手机号 / 微信号">
          <el-input v-model="bookingForm.contact" placeholder="用于顾问确认档期与门店分配" />
        </el-form-item>
        <el-form-item label="备注需求（选填）">
          <el-input v-model="bookingForm.note" type="textarea" :rows="2" placeholder="例如：正在留日系狼尾，两侧千万不要推高……" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bookingVisible = false">取消</el-button>
        <el-button type="primary" @click="submitBooking">提交预约意向</el-button>
      </template>
    </el-dialog>

    <!-- MERCHANT DIALOG -->
    <el-dialog v-model="merchantVisible" title="商家 / 独立形象设计师入驻申请" width="min(520px, 94%)" align-center>
      <el-form label-position="top">
        <el-form-item label="门店 / 工作室名称">
          <el-input v-model="merchantForm.shopName" placeholder="如：XX Barbershop / 独立形象设计工作室" />
        </el-form-item>
        <div class="dialog-form-row">
          <el-form-item label="所在城市" class="flex-1">
            <el-input v-model="merchantForm.city" placeholder="如：杭州" />
          </el-form-item>
          <el-form-item label="联系人" class="flex-1">
            <el-input v-model="merchantForm.contactName" placeholder="主理人 / 店长姓名" />
          </el-form-item>
        </div>
        <el-form-item label="联系电话">
          <el-input v-model="merchantForm.phone" placeholder="用于商务合作洽谈" />
        </el-form-item>
        <el-form-item label="擅长领域（可多选）">
          <el-checkbox-group v-model="merchantForm.specialty">
            <el-checkbox v-for="s in specialtyOptions" :key="s" :label="s" :value="s" />
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="merchantVisible = false">取消</el-button>
        <el-button type="primary" :icon="User" @click="submitMerchant">提交入驻申请</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.page-hero {
  padding: 64px 0 48px;

  &__grid {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 48px;
    align-items: center;
  }

  .mc-display-title {
    margin-top: 14px;
  }

  &__desc {
    margin-top: 18px;
    font-size: 15px;
    line-height: 1.9;
    color: var(--mc-silver);
  }

  &__actions {
    display: flex;
    gap: 14px;
    margin-top: 30px;
    flex-wrap: wrap;
  }
}

.model-card {
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-copper-border);
  border-radius: var(--mc-radius-lg);
  padding: 26px;
  box-shadow: var(--mc-shadow-glow);

  &__label {
    font-family: var(--mc-font-display);
    font-size: 11px;
    letter-spacing: 0.16em;
    color: var(--mc-copper);
  }

  .model-flow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 24px 0;

    .flow-step {
      display: flex;
      flex-direction: column;
      gap: 8px;

      strong {
        font-family: var(--mc-font-display);
        font-size: 26px;
        color: var(--mc-copper);
      }

      span {
        font-size: 12px;
        line-height: 1.6;
        color: var(--mc-ivory);
      }
    }

    .flow-arrow {
      color: var(--mc-copper-dark);
    }
  }

  &__foot {
    display: flex;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid var(--mc-line);
    font-size: 11px;
    color: var(--mc-silver);
  }
}

.pkg-section {
  padding-top: 32px;
}

.section-head {
  margin-bottom: 32px;

  .mc-display-title {
    margin-top: 12px;
    font-size: clamp(26px, 3.4vw, 40px);
  }

  .section-sub {
    margin-top: 12px;
    font-size: 13px;
    line-height: 1.8;
    color: var(--mc-silver);
  }
}

.pkg-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.pkg-card {
  display: flex;
  flex-direction: column;
  gap: 14px;

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__stages {
    display: flex;
    gap: 4px;
  }

  &__duration {
    font-size: 11px;
    color: var(--mc-muted);
  }

  h3 {
    font-size: 18px;
    color: var(--mc-ivory);
    line-height: 1.4;
  }

  &__subtitle {
    font-size: 12px;
    color: var(--mc-copper-light);
    font-family: var(--mc-font-serif);
    font-style: italic;
    margin-top: -8px;
  }

  &__price {
    display: flex;
    align-items: baseline;
    gap: 3px;
    padding: 10px 0;
    border-top: 1px solid var(--mc-line);
    border-bottom: 1px solid var(--mc-line);

    .currency {
      font-size: 16px;
      color: var(--mc-copper);
      font-weight: 700;
    }

    .amount {
      font-family: var(--mc-font-display);
      font-size: 32px;
      font-weight: 800;
      color: var(--mc-ivory);
      line-height: 1;

      small {
        font-size: 18px;
        color: var(--mc-silver);
      }
    }

    .unit {
      font-size: 12px;
      color: var(--mc-muted);
      margin-left: 4px;
    }
  }

  &__includes {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
    flex: 1;

    li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 12px;
      line-height: 1.65;
      color: var(--mc-silver);

      .el-icon {
        margin-top: 3px;
        flex-shrink: 0;
      }
    }
  }

  &__pain {
    font-size: 11px;
    line-height: 1.7;
    color: var(--mc-muted);
    padding: 10px;
    background: var(--mc-slate);
    border-radius: 4px;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;

    .commission-note {
      font-size: 11px;
      color: var(--mc-muted);
    }
  }
}

.merchant-section {
  margin-top: 64px;
  margin-bottom: 24px;
}

.merchant-panel {
  background: var(--mc-charcoal);
  border: 1px solid var(--mc-line);
  border-radius: var(--mc-radius-lg);
  padding: 44px;

  &__head {
    max-width: 820px;

    h2 {
      margin-top: 12px;
      font-size: clamp(26px, 3.4vw, 38px);
    }

    > p {
      margin-top: 16px;
      font-size: 14px;
      line-height: 1.9;
      color: var(--mc-silver);
    }
  }
}

.value-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 36px 0;

  .value-item {
    padding: 20px;
    background: var(--mc-slate);
    border: 1px solid var(--mc-line);
    border-radius: var(--mc-radius-sm);

    &__num {
      font-family: var(--mc-font-display);
      font-size: 22px;
      font-weight: 800;
      color: var(--mc-copper);
    }

    h4 {
      font-size: 15px;
      color: var(--mc-ivory);
      margin: 10px 0 8px;
    }

    p {
      font-size: 12px;
      line-height: 1.8;
      color: var(--mc-silver);
    }
  }
}

.commission-table-wrap {
  padding-top: 28px;
  border-top: 1px solid var(--mc-line);

  h3 {
    font-size: 17px;
    color: var(--mc-ivory);
    margin-bottom: 18px;
  }

  .rate-cell {
    font-family: var(--mc-font-display);
    font-weight: 800;
    font-size: 16px;
    color: var(--mc-copper-light);
  }
}

.merchant-cta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-top: 24px;
  flex-wrap: wrap;

  .recruit-hint {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--mc-silver);
  }
}

.dialog-form-row {
  display: flex;
  gap: 12px;

  .flex-1 {
    flex: 1;
  }
}

:deep(.el-table) {
  --el-table-bg-color: var(--mc-charcoal);
  --el-table-tr-bg-color: var(--mc-charcoal);
  --el-table-header-bg-color: var(--mc-slate);
  --el-table-row-hover-bg-color: var(--mc-slate);
  --el-table-border-color: var(--mc-line);
}

@media (max-width: 1080px) {
  .pkg-grid,
  .value-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 860px) {
  .page-hero__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  .pkg-grid,
  .value-grid {
    grid-template-columns: 1fr;
  }

  .merchant-panel {
    padding: 24px 18px;
  }
}
</style>
