<template>
  <span
    class="step-icon"
    :style="{ width: `${size}px`, height: `${size}px` }"
  ></span>
</template>

<script>
export default {
  name: "step-icon",
  props: {
    size: { type: Number, default: 9 },
  },
};
</script>

<style scoped>
.step-icon {
  display: block;
  flex: none;
  box-sizing: border-box;
  border: 1px solid var(--ink-color);
  background: var(--accent-color);
  transform: rotate(45deg);
}
</style>
