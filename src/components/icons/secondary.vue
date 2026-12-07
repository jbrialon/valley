<template>
  <span
    class="secondary-icon"
    :style="{ width: `${size}px`, height: `${size}px` }"
  ></span>
</template>

<script>
export default {
  name: "secondary-icon",
  props: {
    size: { type: Number, default: 9 },
  },
};
</script>

<style scoped>
.secondary-icon {
  display: block;
  flex: none;
  box-sizing: border-box;
  border: 1px solid var(--ink-color);
  background: var(--secondary-color);
}
</style>
