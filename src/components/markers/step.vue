<template>
  <div class="step">
    <step-icon class="point" :size="15"></step-icon>
    <span class="label">
      <span v-if="daysText" class="days">{{ daysText }}</span>
      <span class="name">{{ place.name }}</span>
    </span>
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
  computed: {
    // [2] → "Day 2", [4, 5] → "Days 4–5", [2, 6] → "Days 2 · 6"
    daysText() {
      const { days, dayLabel } = this.place;
      if (dayLabel) return dayLabel;
      if (!days || !days.length) return "";

      const ranges = [];
      for (const day of days) {
        const lastRange = ranges.at(-1);
        if (lastRange && day === lastRange.end + 1) lastRange.end = day;
        else ranges.push({ start: day, end: day });
      }
      const text = ranges
        .map(({ start, end }) => (start === end ? start : `${start}–${end}`))
        .join(" · ");
      return `${days.length > 1 ? "Days" : "Day"} ${text}`;
    },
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

.label {
  position: absolute;
  top: 0;
  left: 30px;
  transform: translateY(-50%);
}

.name {
  display: block;
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.16em;
  white-space: nowrap;
}

.days {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  padding: 3px 5px 2px;
  border: 1px solid var(--accent-color);
  background: var(--ui-scrim-color);
  color: var(--accent-light-color);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.12em;
  white-space: nowrap;
  text-shadow: none;
}
</style>
