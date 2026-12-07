<template>
  <svg class="trail-icon" :width="size" height="2">
    <line x1="0" y1="1" :x2="size" y2="1"></line>
  </svg>
</template>

<script>
export default {
  name: "trail-icon",
  props: {
    size: { type: Number, default: 18 },
  },
};
</script>

<style scoped>
.trail-icon {
  display: block;
  flex: none;
  overflow: visible;

  line {
    stroke: var(--accent-color);
    stroke-width: 2;
    stroke-dasharray: 4 3;
  }
}
</style>
