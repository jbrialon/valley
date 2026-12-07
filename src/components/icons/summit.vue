<template>
  <svg class="summit-icon" :width="size" viewBox="0 0 18 15">
    <path d="M9 0.8 L17.2 14.3 H0.8 Z"></path>
  </svg>
</template>

<script>
export default {
  name: "summit-icon",
  props: {
    size: { type: Number, default: 12 },
  },
};
</script>

<style scoped>
.summit-icon {
  display: block;
  flex: none;
  aspect-ratio: 18 / 15;
  overflow: visible;

  path {
    fill: var(--summit-color);
    stroke: var(--ink-color);
    stroke-width: 1px;
    vector-effect: non-scaling-stroke;
  }
}
</style>
