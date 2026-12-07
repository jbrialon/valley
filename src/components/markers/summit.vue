<template>
  <div class="summit">
    <summit-icon class="point" :size="21"></summit-icon>
    <span v-if="place.altitude" class="altitude">{{ place.altitude }}</span>
  </div>
</template>

<script>
import summitIcon from "../icons/summit.vue";

export default {
  name: "summit",
  components: { summitIcon },
  props: {
    place: { required: true, type: Object },
  },
};
</script>

<style scoped>
.summit {
  position: absolute;
  top: 0;
  left: 0;
}

.point {
  position: absolute;
  bottom: 0;
  left: 0;
  transform: translateX(-50%);
}

.altitude {
  position: absolute;
  top: 8px;
  left: 0;
  font-size: 14px;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.08em;
  white-space: nowrap;
  transform: translateX(-50%);
}
</style>
