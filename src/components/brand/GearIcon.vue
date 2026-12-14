<script setup lang="ts">
withDefaults(
  defineProps<{
    type: string
    size?: number
  }>(),
  { size: 28 },
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="gear-icon"
  >
    <!-- Cap -->
    <template v-if="type === 'cap'">
      <path d="M4 14C4 8.5 7.5 5 12 5C16.5 5 20 8.5 20 14" />
      <path d="M2 14.5C7 13.5 17 13.5 22 15.5C17 17.5 7 16.5 2 14.5Z" />
      <path d="M12 5V13.8" />
    </template>
    <!-- Headband -->
    <template v-else-if="type === 'headband'">
      <path d="M4 17C4 10 7.5 6 12 6C16.5 6 20 10 20 17" />
      <path d="M7 17C7 12 9.2 9 12 9C14.8 9 17 12 17 17" />
      <path d="M4 17H7M17 17H20" />
    </template>
    <!-- Clip -->
    <template v-else-if="type === 'clip'">
      <path d="M3 15L16 7C18 5.5 20.5 7 19.5 9.5L17 13L5 17.5L3 15Z" />
      <path d="M8 12.5L13.5 14.5" />
    </template>
    <!-- Hair tie -->
    <template v-else-if="type === 'tie'">
      <ellipse cx="12" cy="12" rx="7.5" ry="5.5" />
      <ellipse cx="12" cy="12" rx="4" ry="2.5" />
      <path d="M6 8.5L4.5 7M18 8.5L19.5 7M5 15L3.5 16.5M19 15L20.5 16.5" />
    </template>
    <!-- Clay / Pomade -->
    <template v-else-if="type === 'clay'">
      <ellipse cx="12" cy="7.5" rx="7" ry="2.5" />
      <path d="M5 7.5V16.5C5 17.9 8.1 19 12 19C15.9 19 19 17.9 19 16.5V7.5" />
      <path d="M9 12H15" />
    </template>
    <!-- Spray -->
    <template v-else-if="type === 'spray'">
      <rect x="8" y="9" width="8" height="11" rx="2" />
      <path d="M10 9V6H14V9M10 6V3H15L18 4.5" />
      <path d="M18 8H18.01M20 9H20.01M18 10H18.01" />
    </template>
    <!-- Comb -->
    <template v-else-if="type === 'comb'">
      <path d="M4 5H20V9H4V5Z" />
      <path d="M6 9V19M9 9V19M12 9V19M15 9V19M18 9V19" />
    </template>
    <!-- Dryer -->
    <template v-else-if="type === 'dryer'">
      <path d="M4 7H13L19 9.5L13 12H4V7Z" />
      <path d="M9 12L8 20H11L12 12" />
      <path d="M15 8.5V11" />
    </template>
    <!-- Oil -->
    <template v-else-if="type === 'oil'">
      <path d="M10 7H14V11L16 13V20H8V13L10 11V7Z" />
      <path d="M10 7V4H14V7M12 14.5C11 15.8 11 17 12 17C13 17 13 15.8 12 14.5Z" />
    </template>
    <!-- Mask -->
    <template v-else-if="type === 'mask'">
      <rect x="5" y="9" width="14" height="10" rx="3" />
      <path d="M4 9H20M8 9C8 6 16 6 16 9" />
      <path d="M9 14C11 12 13 16 15 14" />
    </template>
    <!-- Pillow -->
    <template v-else-if="type === 'pillow'">
      <path d="M4 6C8 7.5 16 7.5 20 6C18.5 10 18.5 14 20 18C16 16.5 8 16.5 4 18C5.5 14 5.5 10 4 6Z" />
      <path d="M8 11C10 10 14 12 16 11M8 14C10 13 14 15 16 14" />
    </template>
    <!-- Fallback -->
    <template v-else>
      <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" />
    </template>
  </svg>
</template>
