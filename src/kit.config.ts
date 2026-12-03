import type { KitConfig } from "./kit/settings";

/** What Nautikon registers with the workshop kit's settings. */
export const kitConfig: KitConfig = {
  workshop: "nautikon",
  reading: [
    { id: "original", label: "Greek", sample: "ἐκπλεύσωσιν", lang: "grc" },
    { id: "translation", label: "English", sample: "sail out" },
  ],
};
