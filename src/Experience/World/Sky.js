import * as THREE from "three/webgpu";
import {
  Fn,
  cameraPosition,
  dot,
  fog,
  fract,
  max,
  mix,
  normalize,
  positionWorld,
  positionWorldDirection,
  rangeFogFactor,
  screenCoordinate,
  sin,
  smoothstep,
  time,
  uniform,
  vec2,
} from "three/tsl";

import Experience from "../Experience";

// One debug folder per group, each setting is sent to the shader under the same name
const SETTING_FOLDERS = {
  Sky: {
    zenith: { label: "Zenith", view: "color" },
    mid: { label: "Mid", view: "color" },
    horizon: { label: "Horizon", view: "color" },
    midHeight: { label: "Mid height", min: 0.01, max: 1, step: 0.01 },
    zenithHeight: { label: "Zenith height", min: 0.01, max: 1, step: 0.01 },
    grain: { label: "Grain", min: 0, max: 0.5, step: 0.005 },
  },
  Fog: {
    fogColor: { label: "Color", view: "color" },
    fogStart: { label: "Start", min: 0, max: 1000, step: 1 },
    fogEnd: { label: "End", min: 0, max: 1000, step: 1 },
  },
};

const isColor = (settings) => settings.view === "color";

// A sky gradient behind the map, and a fog that fades the far terrain into the sky behind it
export default class Sky {
  constructor({ fogEnd = 250 } = {}) {
    this.experience = new Experience();
    this.debug = this.experience.debug;
    this.scene = this.experience.scene;

    // Options, a deep high altitude blue
    this.options = {
      zenith: "#0f3460",
      mid: "#2b577c",
      horizon: "#b8d0dc",
      // midHeight and zenithHeight place the colors (0 is the horizon, 1 straight up)
      midHeight: 0.25,
      zenithHeight: 0.7,
      grain: 0.06,
      fogColor: "#c4d2d6",
      // How much of the distance the fog covers before the far edge melts into the sky
      haze: 0.6,
      fogEnd,
    };
    this.options.fogStart = fogEnd * (1 - this.options.haze);

    // Setup
    this.setUniforms();
    this.setNodes();

    // Debug
    this.setDebug();
  }

  setUniforms() {
    this.uniforms = {};
    for (const folderSettings of Object.values(SETTING_FOLDERS)) {
      for (const [name, settings] of Object.entries(folderSettings)) {
        const value = this.options[name];
        this.uniforms[name] = uniform(
          isColor(settings) ? new THREE.Color(value) : value,
        );
      }
    }
  }

  setNodes() {
    const uniforms = this.uniforms;

    // Same film grain as the terrain, a new random value per pixel that shimmers over time
    const grain = fract(
      sin(
        dot(screenCoordinate.xy.add(time.mul(0.0002)), vec2(12.9898, 78.233)),
      ).mul(43758.5453),
    )
      .sub(0.5)
      .mul(uniforms.grain);

    const skyColor = Fn(([direction]) => {
      // Below the horizon stays the horizon color
      const height = max(direction.y, 0);
      const lowSky = mix(
        uniforms.horizon,
        uniforms.mid,
        smoothstep(0, uniforms.midHeight, height),
      );
      // The fog gets the grain too, so a fully fogged mountain matches the sky right next to it
      return mix(
        lowSky,
        uniforms.zenith,
        smoothstep(uniforms.midHeight, uniforms.zenithHeight, height),
      ).add(grain);
    });

    this.scene.backgroundNode = skyColor(positionWorldDirection);

    // The terrain first goes through the haze, then into the sky color in the same direction
    const viewDirection = normalize(positionWorld.sub(cameraPosition));
    const fogFactor = rangeFogFactor(uniforms.fogStart, uniforms.fogEnd);
    const fogColor = mix(uniforms.fogColor, skyColor(viewDirection), fogFactor);
    this.scene.fogNode = fog(fogColor, fogFactor);
  }

  setDebug() {
    if (!this.debug.active) return;

    this.debugFolder = this.debug.ui.addFolder({
      title: "Sky",
      expanded: true,
    });

    for (const [title, folderSettings] of Object.entries(SETTING_FOLDERS)) {
      const subfolder = this.debugFolder.addFolder({ title, expanded: false });

      for (const [name, settings] of Object.entries(folderSettings)) {
        subfolder
          .addBinding(this.options, name, settings)
          .on("change", (event) => {
            if (isColor(settings)) this.uniforms[name].value.set(event.value);
            else this.uniforms[name].value = event.value;
          });
      }
    }
  }

  destroy() {
    this.scene.backgroundNode = null;
    this.scene.fogNode = null;
    this.debugFolder?.dispose();
  }
}
