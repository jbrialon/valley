<template>
  <span
    class="poi-icon"
    :style="{ width: `${size}px`, height: `${size}px` }"
  ></span>
</template>

<script>
export default {
  name: "poi-icon",
  props: {
    size: { type: Number, default: 9 },
  },
};
</script>

<style scoped>
.poi-icon {
  display: block;
  flex: none;
  box-sizing: border-box;
  border: 1px solid var(--ink-color);
  border-radius: 50%;
  background: var(--accent-light-color);
}
</style>
