import EventEmitter from "./Utils/EventEmitter.js";
import { chapters, steps } from "../data/journey.js";

// Passes events between the 3D experience and the Vue UI, and holds the current chapter and step
export default class Manager extends EventEmitter {
  constructor() {
    super();
    this.chapters = chapters;
    this.chapterIndex = 0;
    this.steps = steps;
    this.stepIndex = 0;
  }

  getChapter() {
    return this.chapters[this.chapterIndex];
  }

  setChapter(index) {
    const chapterIndex = Math.min(Math.max(index, 0), this.chapters.length - 1);
    if (chapterIndex === this.chapterIndex) return;
    this.chapterIndex = chapterIndex;
    this.trigger("chapter-change", this.getChapter());
  }

  getStep() {
    return this.steps[this.stepIndex];
  }

  // Also moves to the chapter where the step is first reached
  setStep(index) {
    const stepIndex = Math.min(Math.max(index, 0), this.steps.length - 1);
    if (stepIndex === this.stepIndex) return;
    this.stepIndex = stepIndex;
    this.trigger("step-change", stepIndex);

    const chapterId = this.getStep().chapters[0];
    this.setChapter(this.chapters.findIndex(({ id }) => id === chapterId));
  }
}
