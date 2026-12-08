<template>
  <header class="top">
    <div class="brand">
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </div>

    <div class="meta">
      <Transition name="fade" mode="out-in">
        <div v-if="chapterNumber" :key="chapterNumber" class="chapter">
          <span class="badge">Ch. {{ chapterNumber }}</span>
          <span>{{ chapterTitle }}</span>
        </div>
      </Transition>
      <span v-if="chapterNumber && coords" class="divider"></span>
      <span v-if="coords" class="coords">{{ coords }}</span>
    </div>
  </header>
</template>

<script>
export default {
  name: "top",
  props: {
    manager: { required: true, type: Object },
    title: { required: true, type: String },
    subtitle: { type: String, default: "" },
    chapterNumber: { type: String, default: "" },
    chapterTitle: { type: String, default: "" },
  },
  data() {
    return { coords: "" };
  },
  methods: {
    onCameraMove([lng, lat]) {
      this.coords = `${this.formatDegrees(lat, "N", "S")}  ${this.formatDegrees(lng, "E", "W")}`;
    },
    // 28.2136 → 28°12′49″N
    formatDegrees(value, positiveLetter, negativeLetter) {
      const totalSeconds = Math.round(Math.abs(value) * 3600);
      const degrees = Math.floor(totalSeconds / 3600);
      const minutes = String(Math.floor((totalSeconds % 3600) / 60));
      const seconds = String(totalSeconds % 60);
      const letter = value < 0 ? negativeLetter : positiveLetter;
      return `${degrees}°${minutes.padStart(2, "0")}′${seconds.padStart(2, "0")}″${letter}`;
    },
  },
  mounted() {
    this.manager.on("camera-move", this.onCameraMove);
  },
  beforeUnmount() {
    this.manager.off("camera-move", this.onCameraMove);
  },
};
</script>

<style scoped>
.top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  padding: 38px 46px 0;
  pointer-events: none;
  z-index: var(--z-ui);
  font-family: var(--font-mono);
  color: var(--ui-text-color);
  text-transform: uppercase;
  text-shadow: var(--ui-text-halo);

  &::before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
    height: 180px;
    background: linear-gradient(
      to bottom,
      var(--ui-scrim-color),
      rgb(from var(--ui-scrim-color) r g b / 0.16) 55%,
      rgb(from var(--ui-scrim-color) r g b / 0)
    );
    z-index: -1;
  }
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

h1 {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.16em;
}

.subtitle {
  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.2em;
}

.meta {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.18em;
  white-space: nowrap;
}

.chapter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.divider {
  width: 1px;
  height: 16px;
  background: var(--ui-text-color);
  opacity: 0.6;
}

.badge {
  background: var(--accent-color);
  color: var(--ink-color);
  border: 1px solid var(--ink-color);
  padding: 3px 6px 2px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-shadow: none;
}

@media (max-width: 720px) {
  .top {
    padding: 26px 26px 0;
  }
  .meta {
    display: none;
  }
}
</style>
