<template>
  <markers :manager="manager"></markers>
  <top title="Valley" subtitle="An explorative experiment"></top>
  <bottom :steps="manager.steps" :current-index="stepIndex"></bottom>
</template>

<script>
import markers from "./components/markers/markers.vue";
import top from "./components/top.vue";
import bottom from "./components/bottom.vue";

import Experience from "./Experience/Experience.js";

export default {
  name: "App",
  components: { markers, top, bottom },
  data() {
    return { stepIndex: 0 };
  },
  methods: {
    onStepChange(stepIndex) {
      this.stepIndex = stepIndex;
    },
  },
  created() {
    this.manager = new Experience().manager;
    this.stepIndex = this.manager.stepIndex;
    this.manager.on("step-change", this.onStepChange);
  },
  beforeUnmount() {
    this.manager.off("step-change", this.onStepChange);
  },
};
</script>
