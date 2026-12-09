<template>
  <div class="corners" aria-hidden="true">
    <span class="top-left"></span>
    <span class="top-right"></span>
    <span class="bottom-right"></span>
    <span class="bottom-left"></span>
  </div>
</template>

<script>
export default { name: "corners" };
</script>

<style scoped>
.corners {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--z-ui);
}

span {
  position: absolute;
  width: 18px;
  height: 18px;
  border-top: 1px solid var(--ui-text-color);
  border-left: 1px solid var(--ui-text-color);
  opacity: 0.8;
}

.top-left {
  left: 20px;
  top: 20px;
}
.top-right {
  right: 20px;
  top: 20px;
  transform: rotate(90deg);
}
.bottom-right {
  right: 20px;
  bottom: 20px;
  transform: rotate(180deg);
}
.bottom-left {
  left: 20px;
  bottom: 20px;
  transform: rotate(270deg);
}
</style>
