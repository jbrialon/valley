<template>
  <div class="poi">
    <poi-icon class="point" :size="11"></poi-icon>
    <span class="name">{{ place.name }}</span>
  </div>
</template>

<script>
import poiIcon from "../icons/poi.vue";

export default {
  name: "poi",
  components: { poiIcon },
  props: {
    place: { required: true, type: Object },
  },
};
</script>

<style scoped>
.poi {
  position: absolute;
  top: 0;
  left: 0;
}

.point {
  position: absolute;
  top: 0;
  left: 0;
  translate: -50% -50%;
}

.name {
  position: absolute;
  top: 0;
  left: 14px;
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.14em;
  white-space: nowrap;
  transform: translateY(-50%);
}
</style>
