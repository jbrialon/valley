<template>
  <footer class="bottom">
    <div class="cue">Press <kbd>F</kbd> to explore</div>

    <ul class="legend">
      <li><step-icon></step-icon>Step</li>
      <li><summit-icon></summit-icon>Summit</li>
      <li><secondary-icon></secondary-icon>Village</li>
      <li><trail-icon></trail-icon>Trail</li>
    </ul>
  </footer>
</template>

<script>
import stepIcon from "./icons/step.vue";
import secondaryIcon from "./icons/secondary.vue";
import summitIcon from "./icons/summit.vue";
import trailIcon from "./icons/trail.vue";

export default {
  name: "bottom",
  components: { stepIcon, secondaryIcon, summitIcon, trailIcon },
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
  .cue,
  .legend {
    display: none;
  }
}
</style>
