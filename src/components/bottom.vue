<template>
  <footer class="bottom">
    <Transition name="fade" mode="out-in">
      <div :key="place.id" class="place">
        <span class="day">{{ dayText }}</span>
        <h2>{{ place.name }}</h2>

        <div class="stats">
          <span v-if="place.altitude">
            <em>{{ format(place.altitude) }}</em> m alt
          </span>
          <template v-if="walked">
            <span class="separator"></span>
            <span><em>{{ format(walked.distance / 1000) }}</em> km walked</span>
            <span class="separator"></span>
            <span><em>+{{ format(walked.ascent) }}</em> m elevation gain</span>
          </template>
        </div>
      </div>
    </Transition>

    <div class="cue">Press <kbd>F</kbd> to explore</div>

    <ul class="legend">
      <li><step-icon></step-icon>Step</li>
      <li><summit-icon></summit-icon>Summit</li>
      <li><secondary-icon></secondary-icon>Village</li>
      <li><poi-icon></poi-icon>Spot</li>
      <li><trail-icon></trail-icon>Trail</li>
    </ul>
  </footer>
</template>

<script>
import stepIcon from "./icons/step.vue";
import secondaryIcon from "./icons/secondary.vue";
import poiIcon from "./icons/poi.vue";
import summitIcon from "./icons/summit.vue";
import trailIcon from "./icons/trail.vue";

export default {
  name: "bottom",
  components: { stepIcon, secondaryIcon, poiIcon, summitIcon, trailIcon },
  props: {
    steps: { required: true, type: Array }, // every place of type "step", in trek order
    currentIndex: { required: true, type: Number }, // index in steps
  },
  computed: {
    place() {
      return this.steps[this.currentIndex] ?? {};
    },
    // The trek so far, hidden on the first day before any walking
    walked() {
      const reached = this.place.reached;
      return reached && reached.distance > 0 ? reached : null;
    },
    dayText() {
      return this.place.dayLabel || `Day ${this.place.days?.[0] ?? ""}`;
    },
  },
  methods: {
    // 3434.4 → "3 434" (narrow no-break space)
    format(value) {
      return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
    },
  },
};
</script>

<style scoped>
.bottom {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  padding: 0 46px 40px;
  pointer-events: none;
  z-index: var(--z-ui);
  font-family: var(--font-mono);
  color: var(--ui-text-color);
  text-transform: uppercase;
  text-shadow: var(--ui-text-halo);
}

.place {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.day {
  border: 1px solid var(--accent-color);
  background: var(--ui-scrim-color);
  color: var(--accent-light-color);
  padding: 3px 6px 2px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.12em;
  white-space: nowrap;
  text-shadow: none;
}

h2 {
  font-family: var(--font-display);
  font-size: 86px;
  font-weight: 800;
  line-height: 0.86;
  letter-spacing: -0.02em;
}

.stats {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.16em;
  white-space: nowrap;

  em {
    font-style: normal;
    color: var(--accent-light-color);
  }
}

.separator {
  width: 5px;
  height: 5px;
  background: var(--accent-color);
  transform: rotate(45deg);
}

.cue {
  grid-column: 2;
  font-size: 9px;
  line-height: 1;
  letter-spacing: 0.24em;
  white-space: nowrap;
}

kbd {
  display: inline-block;
  margin: 0 4px;
  padding: 3px 5px 2px;
  border: 1px solid var(--ui-text-color);
  border-radius: 3px;
  background: var(--ui-scrim-color);
  font-family: inherit;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0;
  text-shadow: none;
  box-shadow: 0 1px 0 var(--ui-text-color);
}

.legend {
  grid-column: 3;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 18px;
  margin: 0;
  padding: 14px 0 0;
  list-style: none;
  border-top: 1px dashed rgb(243 235 221 / 0.5);
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.18em;
  white-space: nowrap;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

@media (max-width: 720px) {
  .bottom {
    grid-template-columns: 1fr;
    padding: 0 26px 26px;
  }
  h2 {
    font-size: 56px;
  }
  .cue,
  .legend {
    display: none;
  }
}
</style>
