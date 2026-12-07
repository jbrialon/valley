<template>
  <div class="secondary">
    <secondary-icon class="point" :size="17"></secondary-icon>
  </div>
</template>

<script>
import secondaryIcon from "../icons/secondary.vue";

export default {
  name: "secondary",
  components: { secondaryIcon },
  props: {
    place: { required: true, type: Object },
  },
};
</script>

<style scoped>
.secondary {
  position: absolute;
  top: 0;
  left: 0;
}

.point {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(-50%, -50%);
}
</style>
