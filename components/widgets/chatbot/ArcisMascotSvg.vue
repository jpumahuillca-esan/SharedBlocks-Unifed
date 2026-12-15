<template>
  <svg
    class="arcis-mascot"
    :class="[
      `pose-${resolvedPose}`,
      {
        'is-animated': animated,
        'is-thinking': resolvedPose === 'thinking',
        'is-attentive': resolvedPose === 'attentive',
        'has-arms': showArms,
      },
    ]"
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="svgViewBox"
    :width="computedWidth"
    :height="computedHeight"
    aria-hidden="true"
    focusable="false"
  >
    <g class="am-body">
      <g id="head">
        <g id="head-back">
          <clipPath :id="`${uid}-hb`">
            <path :d="HEAD_PATHS.back" />
          </clipPath>
          <path :d="HEAD_PATHS.back" fill="#E31140" />
          <g :clip-path="`url(#${uid}-hb)`">
            <path :d="HEAD_PATHS.backHi" fill="#F02452" opacity="0.92" />
            <path :d="HEAD_PATHS.backShade" fill="#AD0A2F" opacity="0.88" />
          </g>
          <path
            :d="HEAD_PATHS.back"
            fill="none"
            stroke="#141519"
            stroke-width="4.4"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>

        <g id="head-shell">
          <clipPath :id="`${uid}-hs`">
            <path :d="HEAD_PATHS.shell" />
          </clipPath>
          <path :d="HEAD_PATHS.shell" :fill="palette.shellMain" />
          <g :clip-path="`url(#${uid}-hs)`">
            <path :d="HEAD_PATHS.shellShade" :fill="palette.shellShade" opacity="0.92" />
            <path :d="HEAD_PATHS.shellHi" :fill="palette.shellTop" opacity="0.45" />
          </g>
          <path
            :d="HEAD_PATHS.shell"
            fill="none"
            stroke="#141519"
            stroke-width="4.4"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>

        <g id="earpad-right">
          <clipPath :id="`${uid}-ep`">
            <path :d="HEAD_PATHS.earpad" />
          </clipPath>
          <path :d="HEAD_PATHS.earpad" fill="#E31140" />
          <g :clip-path="`url(#${uid}-ep)`">
            <rect x="225" y="83" width="38" height="16" fill="#FF3D68" opacity="0.6" />
            <rect x="225" y="132" width="38" height="18" fill="#AD0A2F" opacity="0.72" />
          </g>
          <path
            :d="HEAD_PATHS.earpad"
            fill="none"
            stroke="#141519"
            stroke-width="4"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>

        <g id="visor">
          <clipPath :id="`${uid}-vs`">
            <path :d="HEAD_PATHS.visor" />
          </clipPath>
          <path :d="HEAD_PATHS.visor" fill="#161920" />
          <g :clip-path="`url(#${uid}-vs)`">
            <path
              d="M 114.5 89 C 114.5 75, 123 70, 141 72.5 L 181 78 C 196 80.5, 203.5 88, 203.5 104 V 147 C 203.5 162, 195 169.5, 179 167.5 L 139 161.5 C 123 159, 114.5 151, 114.5 136 Z"
              fill="none"
              :stroke="palette.bezelInner"
              stroke-width="1.6"
              opacity="0.52"
            />
            <path
              d="M 120 88 C 121 78, 129 74, 144 76 L 154 77.5 C 145 92, 132 100, 120 103 Z"
              fill="#FFFFFF"
              opacity="0.11"
            />
            <circle cx="159" cy="84" r="2.2" fill="#FFFFFF" opacity="0.18" />
          </g>
          <path
            :d="HEAD_PATHS.visor"
            fill="none"
            stroke="#141519"
            stroke-width="4.2"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>

        <template v-if="resolvedPose === 'thinking'">
          <g class="am-eyes">
            <ellipse cx="134" cy="113" rx="6.8" ry="9.8" fill="#FFFFFF" />
            <ellipse cx="179" cy="116" rx="6.8" ry="9.8" fill="#FFFFFF" />
          </g>
          <circle class="am-dot d1" cx="142" cy="147" r="3.6" fill="#FFFFFF" />
          <circle class="am-dot d2" cx="157" cy="148.5" r="3.6" fill="#FFFFFF" />
          <circle class="am-dot d3" cx="172" cy="150" r="3.6" fill="#FFFFFF" />
        </template>
        <g v-else-if="resolvedPose === 'attentive'" class="am-eyes">
          <ellipse cx="134" cy="119" rx="7.2" ry="11" fill="#FFFFFF" />
          <ellipse cx="179" cy="122" rx="7.2" ry="11" fill="#FFFFFF" />
        </g>
        <g v-else-if="isCopilot" class="am-eyes">
          <rect x="128.5" y="108" width="11" height="22" rx="5.5" fill="#E31140" opacity="0.34" />
          <rect x="173.5" y="111" width="11" height="22" rx="5.5" fill="#E31140" opacity="0.34" />
          <rect x="130" y="109.5" width="8" height="19" rx="4" fill="#FFFFFF" />
          <rect x="175" y="112.5" width="8" height="19" rx="4" fill="#FFFFFF" />
        </g>
        <g
          v-else-if="resolvedPose === 'celebrating'"
          class="am-eyes"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="5.6"
          stroke-linecap="round"
        >
          <path d="M 120 124 C 124 107, 142 107.5, 146 124.5" />
          <path d="M 166 128 C 170 111, 188 111.5, 192 128.5" />
        </g>
        <g
          v-else
          class="am-eyes"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="5.2"
          stroke-linecap="round"
        >
          <path d="M 122 122 C 125 109, 141 109.5, 144 123.5" />
          <path d="M 168 126 C 171 113, 187 113.5, 190 127.5" />
        </g>
      </g>
    </g>

    <template v-if="showArms">
      <g
        v-for="arm in activeArms"
        :key="arm.id"
        :id="arm.id"
        :class="arm.MotionClass"
        :style="{ transformOrigin: arm.origin }"
      >
        <g :transform="arm.offset || undefined">
          <clipPath :id="`${uid}-${arm.key}`">
            <path :d="arm.d" />
          </clipPath>
          <path :d="arm.d" :fill="palette.shellMain" />
          <g :clip-path="`url(#${uid}-${arm.key})`">
            <path :d="arm.shade" :fill="palette.shellShade" />
            <path :d="arm.bandFill" fill="#E31140" />
            <path
              :d="arm.bandLines"
              fill="none"
              stroke="#141519"
              stroke-width="2.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <path
            :d="arm.d"
            fill="none"
            stroke="#141519"
            stroke-width="4.2"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>
      </g>
    </template>
  </svg>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';

export type ArcisPose = 'idle' | 'wave' | 'attentive' | 'thinking' | 'celebrating';

interface ArmSpec {
  id: 'arm-left' | 'arm-right';
  key: string;
  MotionClass: string;
  origin: string;
  offset?: string;
  d: string;
  shade: string;
  bandFill: string;
  bandLines: string;
}

const HEAD_PATHS = {
  back: 'M 108 56 C 122 33, 145 23, 173 24 L 228 31 C 254 34, 269 49, 270 76 L 270 135 C 270 158, 256 171, 232 181 L 206 192 C 185 198, 128 186, 108 164 Z',
  backHi: 'M 102 22 L 276 22 L 276 72 C 266 52, 250 45, 224 41 L 146 32 C 128 31, 114 38, 102 52 Z',
  backShade: 'M 244 134 L 278 128 L 278 198 L 198 198 L 204 185 C 228 176, 241 158, 244 134 Z',
  shell: 'M 97 76 C 98 49, 113 40, 142 42 L 204 51 C 228 55, 240 69, 240 96 L 240 154 C 240 180, 224 196, 196 193 L 132 183 C 107 179, 96 165, 96 138 Z',
  shellShade: 'M 94 146 C 103 166, 117 172, 141 176 L 195 184 C 216 186, 229 175, 233 152 L 233 56 L 248 56 L 248 202 L 94 202 Z',
  shellHi: 'M 94 36 L 244 46 L 244 76 C 234 62, 221 56, 200 53 L 142 45 C 121 43, 107 49, 94 68 Z',
  earpad: 'M 229 94 C 229 89, 233 87, 239 87 H 248 C 254 87, 258 91, 258 98 V 134 C 258 141, 254 145, 248 145 H 239 C 233 145, 229 143, 229 138 Z',
  visor: 'M 110 88 C 110 71, 121 65, 141 68 L 182 74 C 200 77, 208 86, 208 104 L 208 148 C 208 166, 198 175, 179 172 L 138 166 C 119 163, 110 154, 110 136 Z',
} as const;

const ARMS: Record<'restLeft' | 'restRight' | 'waveLeft' | 'presentRight' | 'thinkLeft', ArmSpec> = {
  restLeft: {
    id: 'arm-left',
    key: 'rl',
    MotionClass: 'am-arm-rest-l',
    origin: '60px 155px',
    d: 'M 80 138 C 82 126, 77 119, 68 120 C 55 122, 41 145, 37 172 C 34 190, 41 204, 53 204 C 60 204, 64 198, 66 191 C 67 189, 68 189, 70 191 C 74 195, 80 193, 81 186 C 82 179, 79 172, 77 168 C 79 158, 79 148, 80 138 Z',
    shade: 'M 67 119 C 52 124, 37 150, 34 179 C 33 196, 41 206, 54 206 L 54 200 C 48 196, 46 187, 47 176 C 49 154, 58 134, 67 122 Z',
    bandFill: 'M 90 164 C 71 155, 52 153, 28 157 L 26 167 C 50 163, 69 165, 88 173 Z',
    bandLines: 'M 90 164 C 71 155, 52 153, 28 157 M 88 173 C 69 165, 50 163, 26 167',
  },
  restRight: {
    id: 'arm-right',
    key: 'rr',
    MotionClass: 'am-arm-rest-r',
    origin: '298px 162px',
    d: 'M 278 144 C 276 132, 281 125, 290 126 C 303 128, 317 151, 321 178 C 324 196, 317 210, 305 210 C 298 210, 294 204, 292 197 C 291 195, 290 195, 288 197 C 284 201, 278 199, 277 192 C 276 185, 279 178, 281 174 C 279 164, 279 154, 278 144 Z',
    shade: 'M 291 125 C 306 130, 321 156, 324 185 C 325 202, 317 212, 304 212 L 304 206 C 310 202, 312 193, 311 182 C 309 160, 300 140, 291 128 Z',
    bandFill: 'M 268 170 C 287 161, 306 159, 330 163 L 332 173 C 308 169, 289 171, 270 179 Z',
    bandLines: 'M 268 170 C 287 161, 306 159, 330 163 M 270 179 C 289 171, 308 169, 332 173',
  },
  waveLeft: {
    id: 'arm-left',
    key: 'wl',
    MotionClass: 'am-arm-wave-l',
    origin: '74px 124px',
    d: 'M 34 95 C 24 75, 25 56, 37 49 C 47 44, 56 51, 59 64 C 60 66, 61 66, 63 63 C 66 56, 72 54, 76 58 C 80 62, 78 72, 74 79 C 78 90, 86 105, 86 119 C 86 128, 80 133, 72 131 C 57 127, 43 114, 34 95 Z',
    shade: 'M 33 93 C 43 112, 57 125, 72 130 C 82 133, 88 128, 88 117 L 83 117 C 81 122, 76 123, 70 121 C 58 117, 48 106, 40 94 Z',
    bandFill: 'M 22 93 C 42 93, 62 85, 84 68 L 89 77 C 66 95, 45 103, 25 102 Z',
    bandLines: 'M 22 93 C 42 93, 62 85, 84 68 M 25 102 C 45 103, 66 95, 89 77',
  },
  presentRight: {
    id: 'arm-right',
    key: 'pr',
    MotionClass: 'am-arm-present-r',
    origin: '298px 125px',
    offset: 'translate(14, 0)',
    d: 'M 326 98 C 335 78, 334 59, 322 52 C 312 47, 303 54, 300 67 C 299 69, 298 69, 296 66 C 293 59, 287 57, 283 61 C 279 65, 281 75, 285 82 C 281 93, 273 108, 273 122 C 273 131, 279 136, 287 134 C 302 130, 316 117, 326 98 Z',
    shade: 'M 327 96 C 317 115, 302 128, 287 133 C 277 136, 271 131, 271 120 L 276 120 C 278 125, 283 126, 289 124 C 301 120, 311 109, 319 97 Z',
    bandFill: 'M 338 96 C 318 96, 298 88, 276 71 L 271 80 C 294 98, 315 106, 335 105 Z',
    bandLines: 'M 338 96 C 318 96, 298 88, 276 71 M 335 105 C 315 106, 294 98, 271 80',
  },
  thinkLeft: {
    id: 'arm-left',
    key: 'tl',
    MotionClass: 'am-arm-think-l',
    origin: '74px 170px',
    offset: 'translate(-8, 0)',
    d: 'M 54 150 C 44 134, 46 116, 58 109 C 67 104, 76 111, 79 123 C 80 125, 81 125, 83 122 C 86 116, 92 114, 96 118 C 99 122, 97 131, 93 138 C 96 149, 100 162, 97 174 C 95 182, 89 186, 81 183 C 69 178, 60 166, 54 150 Z',
    shade: 'M 53 149 C 61 167, 71 179, 82 184 C 91 187, 97 183, 98 172 L 93 171 C 91 175, 87 176, 82 173 C 74 169, 66 159, 60 150 Z',
    bandFill: 'M 42 148 C 62 149, 82 143, 103 128 L 106 137 C 85 152, 65 158, 45 157 Z',
    bandLines: 'M 42 148 C 62 149, 82 143, 103 128 M 45 157 C 65 158, 85 152, 106 137',
  },
};

const props = withDefaults(
  defineProps<{
    variant?: 'esan' | 'copilot';
    pose?: ArcisPose;
    thinking?: boolean;
    attentive?: boolean;
    showArms?: boolean;
    size?: number;
    height?: number;
    animated?: boolean;
    decorative?: boolean;
  }>(),
  {
    variant: 'esan',
    pose: 'idle',
    thinking: false,
    attentive: false,
    showArms: false,
    size: 38,
    height: undefined,
    animated: true,
    decorative: false,
  }
);

const uid = useId();
const isCopilot = computed(() => props.variant === 'copilot');

const resolvedPose = computed<ArcisPose>(() => {
  if (props.thinking) return 'thinking';
  if (props.attentive) return 'attentive';
  return props.pose;
});

const activeArms = computed<ArmSpec[]>(() => {
  switch (resolvedPose.value) {
    case 'wave':
      return [ARMS.waveLeft, ARMS.restRight];
    case 'attentive':
      return [ARMS.restLeft, ARMS.presentRight];
    case 'thinking':
      return [ARMS.thinkLeft, ARMS.restRight];
    case 'celebrating':
      return [ARMS.waveLeft, ARMS.presentRight];
    case 'idle':
    default:
      return [ARMS.restLeft, ARMS.restRight];
  }
});

// Con brazos: viewBox 20..336 (centro exacto x=178 alineado con el eje visual de la cabeza)
const svgViewBox = computed(() =>
  props.showArms ? '20 14 316 202' : '90 18 186 184'
);

const computedHeight = computed(() => {
  if (props.height) return props.height;
  return props.showArms
    ? Math.round((props.size * 202) / 316)
    : Math.round((props.size * 184) / 186);
});

const computedWidth = computed(() => {
  if (props.showArms && props.height && props.size === 38) {
    return Math.round((props.height * 316) / 202);
  }
  return props.size;
});

const palette = computed(() =>
  isCopilot.value
    ? { shellMain: '#313642', shellTop: '#495061', shellShade: '#22262F', bezelInner: '#4A5161' }
    : { shellMain: '#FFFFFF', shellTop: '#FFFFFF', shellShade: '#DDE4EC', bezelInner: '#D8DEE6' }
);
</script>

<style scoped>
.arcis-mascot {
  display: block;
  flex-shrink: 0;
  overflow: visible;
}

.arcis-mascot.is-animated .am-body {
  animation: arcis-flt 3.4s ease-in-out infinite;
  transform-origin: 178px 110px;
}

.arcis-mascot.is-animated.pose-wave .am-body {
  animation: arcis-flt-wave 3.2s ease-in-out infinite;
}

.arcis-mascot.is-animated.pose-thinking .am-body {
  animation: arcis-flt-think 3.6s ease-in-out infinite;
}

.arcis-mascot.is-animated.pose-celebrating .am-body {
  animation: arcis-flt-happy 1.3s ease-in-out infinite;
}

.arcis-mascot.is-animated .am-eyes {
  animation: arcis-blk 4.6s ease-in-out infinite;
  transform-origin: 158px 121px;
}

.arcis-mascot.is-animated .am-arm-rest-l {
  animation: arcis-arm-rest-l 3.4s ease-in-out 0.25s infinite;
}

.arcis-mascot.is-animated .am-arm-rest-r {
  animation: arcis-arm-rest-r 3.4s ease-in-out 0.55s infinite;
}

.arcis-mascot.is-animated .am-arm-wave-l {
  animation: arcis-arm-wave-l 1.15s ease-in-out infinite;
}

.arcis-mascot.is-animated .am-arm-present-r {
  animation: arcis-arm-present-r 2.2s ease-in-out infinite;
}

.arcis-mascot.is-animated .am-arm-think-l {
  animation: arcis-arm-think-l 2.6s ease-in-out infinite;
}

.arcis-mascot.is-animated .am-dot.d1 {
  animation: arcis-dp 1.2s ease-in-out 0s infinite;
}

.arcis-mascot.is-animated .am-dot.d2 {
  animation: arcis-dp 1.2s ease-in-out 0.2s infinite;
}

.arcis-mascot.is-animated .am-dot.d3 {
  animation: arcis-dp 1.2s ease-in-out 0.4s infinite;
}

@keyframes arcis-flt {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes arcis-flt-wave {
  0%, 100% { transform: translateY(0) rotate(-1.5deg); }
  50% { transform: translateY(-6px) rotate(1deg); }
}

@keyframes arcis-flt-think {
  0%, 100% { transform: translateY(0) rotate(-3.5deg); }
  50% { transform: translateY(-5px) rotate(-1.5deg); }
}

@keyframes arcis-flt-happy {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}

@keyframes arcis-arm-rest-l {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-7px) rotate(-3deg); }
}

@keyframes arcis-arm-rest-r {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-7px) rotate(3deg); }
}

@keyframes arcis-arm-wave-l {
  0%, 100% { transform: translateY(0) rotate(-6deg); }
  50% { transform: translateY(-5px) rotate(11deg); }
}

@keyframes arcis-arm-present-r {
  0%, 100% { transform: translateY(0) rotate(2deg); }
  50% { transform: translateY(-7px) rotate(-7deg); }
}

@keyframes arcis-arm-think-l {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-5px) rotate(4deg); }
}

@keyframes arcis-blk {
  0%, 44%, 48%, 92%, 96%, 100% { transform: scaleY(1); }
  46%, 94% { transform: scaleY(0.12); }
}

@keyframes arcis-dp {
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2.5px); }
}

@media (prefers-reduced-motion: reduce) {
  .arcis-mascot.is-animated * {
    animation: none !important;
  }
}
</style>
