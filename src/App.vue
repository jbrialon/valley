<template>
  <markers :manager="manager"></markers>
  <top
    :manager="manager"
    title="Valley"
    subtitle="An explorative experiment"
    :chapter-number="chapterNumber"
    :chapter-title="chapter ? chapter.title : ''"
  ></top>
  <bottom :steps="manager.steps" :current-index="stepIndex"></bottom>
  <corners></corners>
</template>

<script>
import markers from "./components/markers/markers.vue";
import top from "./components/top.vue";
import bottom from "./components/bottom.vue";
import corners from "./components/corners.vue";

import Experience from "./Experience/Experience.js";

export default {
  name: "App",
  components: { markers, top, bottom, corners },
  data() {
    return { chapter: null, stepIndex: 0 };
  },
  computed: {
    // 0 → "01"
    chapterNumber() {
      if (!this.chapter) return "";
      return String(this.chapter.index + 1).padStart(2, "0");
    },
  },
  methods: {
    onChapterChange(chapter) {
      this.chapter = chapter;
    },
    onStepChange(stepIndex) {
      this.stepIndex = stepIndex;
    },
  },
  created() {
    this.manager = new Experience().manager;
    this.chapter = this.manager.getChapter();
    this.stepIndex = this.manager.stepIndex;
    this.manager.on("chapter-change", this.onChapterChange);
    this.manager.on("step-change", this.onStepChange);
  },
  beforeUnmount() {
    this.manager.off("chapter-change", this.onChapterChange);
    this.manager.off("step-change", this.onStepChange);
  },
};
</script>
