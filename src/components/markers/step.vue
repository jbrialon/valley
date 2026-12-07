<template>
  <div class="step">
    <step-icon class="point" :size="15"></step-icon>
    <span class="name">{{ place.name }}</span>
  </div>
</template>

<script>
import stepIcon from "../icons/step.vue";

export default {
  name: "step",
  components: { stepIcon },
  props: {
    place: { required: true, type: Object },
  },
};
</script>

<style scoped>
.step {
  position: absolute;
  top: 0;
  left: 0;
}

.point {
  position: absolute;
  top: 0;
  left: 0;
  box-shadow: 0 1px 3px var(--ui-shadow-color);
  translate: -50% -50%;
}

.name {
  position: absolute;
  top: 0;
  left: 30px;
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.16em;
  white-space: nowrap;
  transform: translateY(-50%);
}
</style>
