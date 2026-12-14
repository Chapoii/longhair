<script setup lang="ts">
import { computed, useId } from 'vue'
import type { IllustrationKey } from '@/types'

const props = withDefaults(
  defineProps<{
    variant: IllustrationKey
    accent?: string
    code?: string
  }>(),
  {
    accent: '#d4924e',
    code: '01',
  },
)

const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
const hairGradId = `hg_${uid}`
const rimGradId = `rg_${uid}`
const bgGlowId = `bg_${uid}`

const shineColor = computed(() => props.accent)
</script>

<template>
  <div class="hair-illustration" :style="{ '--accent': accent }">
    <svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" class="hair-illustration__svg">
      <defs>
        <linearGradient :id="hairGradId" x1="120" y1="60" x2="280" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#2E2520" />
          <stop offset="0.55" stop-color="#181513" />
          <stop offset="1" stop-color="#0E0C0B" />
        </linearGradient>
        <linearGradient :id="rimGradId" x1="120" y1="80" x2="280" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0" :stop-color="shineColor" stop-opacity="0.85" />
          <stop offset="0.6" :stop-color="shineColor" stop-opacity="0.25" />
          <stop offset="1" :stop-color="shineColor" stop-opacity="0.05" />
        </linearGradient>
        <radialGradient :id="bgGlowId" cx="50%" cy="42%" r="48%">
          <stop offset="0" :stop-color="shineColor" stop-opacity="0.14" />
          <stop offset="1" stop-color="#0B0D10" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Editorial Backdrop -->
      <rect width="400" height="480" fill="#101318" />
      <rect width="400" height="480" :fill="`url(#${bgGlowId})`" />
      <g stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1">
        <line x1="80" y1="0" x2="80" y2="480" />
        <line x1="200" y1="0" x2="200" y2="480" />
        <line x1="320" y1="0" x2="320" y2="480" />
        <line x1="0" y1="120" x2="400" y2="120" />
        <line x1="0" y1="360" x2="400" y2="360" />
      </g>
      <text
        x="376"
        y="445"
        text-anchor="end"
        font-family="Arial Narrow, Impact, sans-serif"
        font-size="110"
        font-weight="900"
        fill="none"
        :stroke="shineColor"
        stroke-opacity="0.12"
        stroke-width="1.2"
      >
        {{ code }}
      </text>

      <!-- LONG HAIR BACK LAYER (Behind neck & shoulders) -->
      <g :fill="`url(#${hairGradId})`">
        <!-- Samurai: low nape tail -->
        <template v-if="variant === 'samurai'">
          <path d="M218,295 C242,335 258,385 244,432 C228,402 212,355 208,310 Z" />
          <path d="M225,310 C238,350 245,385 240,415" fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.5" />
        </template>

        <!-- Wolf: shaggy mullet tail -->
        <template v-else-if="variant === 'wolf'">
          <path d="M162,235 C140,285 138,355 118,402 L144,388 L148,414 L172,392 L180,415 L192,375 L184,270 Z" />
          <path d="M238,235 C260,285 262,355 282,402 L256,388 L252,414 L228,392 L220,415 L208,375 L216,270 Z" />
          <path d="M182,305 L176,382 L200,368 L224,382 L218,305 Z" />
        </template>

        <!-- Wavy: voluminous curls behind shoulders -->
        <template v-else-if="variant === 'wavy'">
          <path
            d="M145,170 C110,200 125,250 105,285 C85,320 115,350 98,385 C85,415 115,435 145,425 C175,415 160,380 172,350 L228,350 C240,380 225,415 255,425 C285,435 315,415 302,385 C285,350 315,320 295,285 C275,250 290,200 255,170 Z"
          />
        </template>

        <!-- Side part: soft back tail -->
        <template v-else-if="variant === 'sidepart'">
          <path d="M150,210 C132,265 138,330 155,365 C175,355 185,320 182,280 L225,280 C225,320 240,350 258,355 C268,315 262,255 250,210 Z" />
        </template>

        <!-- Straight: sleek shoulder-length curtain -->
        <template v-else-if="variant === 'straight'">
          <path d="M138,165 C120,240 122,350 112,448 L172,448 L178,320 L222,320 L228,448 L288,448 C278,350 280,240 262,165 Z" />
        </template>

        <!-- Braids: low ponytail base -->
        <template v-else-if="variant === 'braids'">
          <path d="M175,300 C160,345 165,400 155,445 L195,445 C198,395 200,350 205,310 Z" />
        </template>
      </g>

      <!-- NECK, EARS & FACE -->
      <g>
        <!-- Shoulders / Bust -->
        <path
          d="M48,480 C68,415 135,398 170,388 L230,388 C265,398 332,415 352,480 Z"
          fill="#1D222B"
          stroke="#2E3542"
          stroke-width="1"
        />
        <!-- Collar detail -->
        <path d="M168,390 L200,422 L232,390" fill="none" stroke="#2E3542" stroke-width="1.5" />
        <!-- Neck -->
        <path d="M173,305 L172,392 C185,404 215,404 228,392 L227,305 Z" fill="#1E1B19" />
        <path d="M173,305 C185,325 215,325 227,305 L227,335 C210,345 190,345 173,335 Z" fill="#141211" opacity="0.7" />
        <!-- Ears -->
        <path d="M142,200 C128,195 125,228 140,246" fill="#231F1C" />
        <path d="M258,200 C272,195 275,228 260,246" fill="#231F1C" />
        <!-- Face oval -->
        <path
          d="M200,102 C156,102 140,142 141,202 C142,258 168,308 200,320 C232,308 258,258 259,202 C260,142 244,102 200,102 Z"
          fill="#25211E"
        />
        <!-- Minimal facial structure hints -->
        <path d="M200,185 L196,235 L205,238" fill="none" stroke="#171513" stroke-width="1.5" stroke-linecap="round" />
        <path d="M162,192 L186,194 M214,194 L238,192" fill="none" stroke="#161412" stroke-width="2.5" stroke-linecap="round" opacity="0.75" />
        <path d="M182,272 C192,275 208,275 218,272" fill="none" stroke="#171513" stroke-width="1.8" stroke-linecap="round" opacity="0.6" />
        <!-- Rim light on jaw -->
        <path d="M259,200 C258,255 232,308 200,320" fill="none" :stroke="shineColor" stroke-opacity="0.28" stroke-width="1.5" />
      </g>

      <!-- FRONT / CROWN HAIR LAYER -->
      <g :fill="`url(#${hairGradId})`">
        <!-- 01 SAMURAI -->
        <template v-if="variant === 'samurai'">
          <path d="M136,185 C130,125 155,82 200,82 C245,82 270,125 264,185 C252,138 232,102 200,102 C168,102 148,138 136,185 Z" />
          <!-- Topknot bun -->
          <path d="M200,84 C176,84 168,62 182,48 C198,32 228,40 228,60 C228,76 216,84 200,84 Z" />
          <path d="M183,82 L218,82 L215,90 L185,90 Z" fill="#3A2A1C" :stroke="shineColor" stroke-width="1" />
          <!-- Face-framing loose strands -->
          <path d="M141,165 C134,205 144,255 135,292 C147,268 151,215 149,175 Z" />
          <path d="M259,165 C266,205 256,245 264,275 C254,255 250,215 251,175 Z" />
          <!-- Comb lines -->
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.3">
            <path d="M150,145 C160,110 180,95 198,88" />
            <path d="M168,128 C178,105 190,94 200,89" />
            <path d="M250,145 C240,110 220,95 202,88" />
            <path d="M190,52 C205,48 220,55 224,66" />
          </g>
        </template>

        <!-- 02 SLICK BACK -->
        <template v-else-if="variant === 'slickback'">
          <path d="M134,190 C122,125 148,74 202,70 C256,66 280,108 267,185 C255,135 235,110 200,108 C165,110 145,140 134,190 Z" />
          <path d="M138,165 C132,210 136,240 140,255 C146,235 148,200 146,170 Z" />
          <path d="M262,165 C268,210 264,240 260,255 C254,235 252,200 254,170 Z" />
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.6" stroke-linecap="round">
            <path d="M142,160 C150,115 175,88 215,78" />
            <path d="M160,135 C175,105 200,88 238,84" />
            <path d="M180,115 C198,95 225,88 252,96" />
            <path d="M202,109 C225,104 245,112 260,130" />
          </g>
        </template>

        <!-- 03 CURTAINS -->
        <template v-else-if="variant === 'curtain'">
          <!-- Crown base -->
          <path d="M136,180 C128,115 158,82 200,82 C242,82 272,115 264,180 L244,160 C238,125 222,105 200,102 C178,105 162,125 156,160 Z" />
          <!-- Left curtain -->
          <path d="M200,96 C170,105 148,140 140,185 C134,218 138,252 126,278 C152,262 162,225 166,188 C171,145 185,115 200,96 Z" />
          <!-- Right curtain -->
          <path d="M200,96 C230,105 252,140 260,185 C266,218 262,252 274,278 C248,262 238,225 234,188 C229,145 215,115 200,96 Z" />
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.5">
            <path d="M198,102 C172,118 156,155 150,205 C147,230 144,248 138,262" />
            <path d="M202,102 C228,118 244,155 250,205 C253,230 256,248 262,262" />
            <path d="M198,88 C165,92 145,120 138,155" />
          </g>
        </template>

        <!-- 04 WOLF CUT -->
        <template v-else-if="variant === 'wolf'">
          <path
            d="M200,70 L222,80 L248,74 L244,94 L268,108 L258,122 L276,148 L262,158 L272,195 L254,192 L262,235 L244,228 L250,262 L228,245 L218,195 C214,155 210,120 200,108 C190,120 186,155 182,195 L172,245 L150,262 L156,228 L138,235 L146,192 L128,195 L138,158 L124,148 L142,122 L132,108 L156,94 L152,74 L178,80 Z"
          />
          <!-- Wispy bangs -->
          <path d="M168,125 L162,178 L178,160 L182,190 L196,150 L204,185 L216,155 L228,180 L232,130 Z" />
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.4" stroke-linecap="round">
            <path d="M155,105 L178,118 L165,145" />
            <path d="M245,105 L222,118 L235,145" />
            <path d="M145,260 C138,310 142,350 132,385" />
            <path d="M255,260 C262,310 258,350 268,385" />
            <path d="M200,75 L205,95" />
          </g>
        </template>

        <!-- 05 WAVY -->
        <template v-else-if="variant === 'wavy'">
          <path
            d="M200,74 C175,62 155,80 142,92 C118,92 110,120 122,140 C105,158 115,188 132,198 C122,225 135,255 152,262 C165,240 158,205 164,175 C172,135 185,112 200,108 C215,112 228,135 236,175 C242,205 235,240 248,262 C265,255 278,225 268,198 C285,188 295,158 278,140 C290,120 282,92 258,92 C245,80 225,62 200,74 Z"
          />
          <!-- Curl strands -->
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="2" stroke-linecap="round">
            <path d="M135,115 C160,125 145,165 132,185" />
            <path d="M165,85 C190,95 165,120 158,140" />
            <path d="M235,85 C210,95 235,120 242,140" />
            <path d="M265,115 C240,125 255,165 268,185" />
            <path d="M142,275 C118,295 155,325 130,355 C112,378 135,405 155,408" />
            <path d="M258,275 C282,295 245,325 270,355 C288,378 265,405 245,408" />
          </g>
        </template>

        <!-- 06 SIDE PART -->
        <template v-else-if="variant === 'sidepart'">
          <!-- Left tight side -->
          <path d="M136,185 C128,130 145,95 178,88 C165,115 155,150 148,185 C142,215 144,245 138,265 C132,240 132,210 136,185 Z" />
          <!-- Sweeping top from 3/7 part to right -->
          <path d="M174,88 C215,70 265,85 276,130 C284,165 270,215 276,265 C252,250 242,210 235,175 C222,135 198,108 174,88 Z" />
          <path d="M178,92 C200,120 206,145 198,168 C192,138 182,115 168,100 Z" />
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.6" stroke-linecap="round">
            <path d="M182,94 C215,100 248,130 264,175 C270,200 268,230 270,248" />
            <path d="M195,88 C228,92 255,115 270,150" />
            <path d="M155,115 C145,150 142,195 142,235" />
          </g>
        </template>

        <!-- 07 STRAIGHT -->
        <template v-else-if="variant === 'straight'">
          <!-- Crown -->
          <path d="M136,175 C130,112 160,80 200,80 C240,80 270,112 264,175 L252,165 C248,125 228,100 200,98 C172,100 152,125 148,165 Z" />
          <!-- Left sleek curtain -->
          <path d="M146,145 C132,210 136,320 126,438 L168,438 C170,350 172,250 176,175 C168,155 156,145 146,145 Z" />
          <!-- Right sleek curtain -->
          <path d="M254,145 C268,210 264,320 274,438 L232,438 C230,350 228,250 224,175 C232,155 244,145 254,145 Z" />
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.4">
            <path d="M148,155 C142,240 144,340 138,425" />
            <path d="M160,165 C156,250 158,350 154,430" />
            <path d="M252,155 C258,240 256,340 262,425" />
            <path d="M240,165 C244,250 242,350 246,430" />
            <path d="M155,115 C175,92 225,92 245,115" />
          </g>
        </template>

        <!-- 08 BRAIDS -->
        <template v-else-if="variant === 'braids'">
          <path d="M135,185 C128,118 158,78 200,78 C242,78 272,118 265,185 C252,135 232,102 200,100 C168,102 148,135 135,185 Z" />
          <!-- Crown braid texture -->
          <g fill="none" :stroke="`url(#${rimGradId})`" stroke-width="1.8">
            <path d="M142,145 Q155,130 148,118 Q165,108 160,95" />
            <path d="M258,145 Q245,130 252,118 Q235,108 240,95" />
            <path d="M175,95 Q185,110 200,100 Q215,110 225,95" />
          </g>
          <!-- Side three-strand braid over right shoulder -->
          <g>
            <ellipse cx="248" cy="245" rx="16" ry="20" transform="rotate(-18 248 245)" />
            <ellipse cx="256" cy="278" rx="15" ry="19" transform="rotate(14 256 278)" />
            <ellipse cx="252" cy="310" rx="14" ry="18" transform="rotate(-14 252 310)" />
            <ellipse cx="260" cy="340" rx="13" ry="17" transform="rotate(14 260 340)" />
            <ellipse cx="256" cy="370" rx="12" ry="16" transform="rotate(-12 256 370)" />
            <ellipse cx="262" cy="398" rx="10" ry="14" transform="rotate(12 262 398)" />
            <rect x="253" y="410" width="14" height="8" rx="2" fill="#3A2A1C" :stroke="shineColor" stroke-width="1" />
            <path d="M258,418 L254,442 L264,438 L268,442 L265,418 Z" />
            <path d="M242,245 C255,265 250,295 258,325 C248,345 258,375 258,408" fill="none" :stroke="shineColor" stroke-opacity="0.45" stroke-width="1.2" />
          </g>
        </template>
      </g>

      <!-- Editorial Frame Ticks -->
      <g stroke="#3D4553" stroke-width="1.5">
        <path d="M16,28 L16,16 L28,16" fill="none" />
        <path d="M372,16 L384,16 L384,28" fill="none" />
      </g>
    </svg>
  </div>
</template>

<style scoped lang="scss">
.hair-illustration {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #101318;

  &__svg {
    display: block;
    width: 100%;
    height: 100%;
    transition: transform 0.6s var(--mc-ease);
  }
}
</style>
