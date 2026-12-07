// The trek cut into chapters, and each chapter into days
// Each day: the track walked (from tracks.json) and the places reached (from places.js)
// Day 1 is 20 Nov 2023, the bus ride to Syabru Besi
// A day can be in two chapters: day 4 is the walk to Kyanjin, then Kyanjin Ri
// label shows instead of "Day N"
export default [
  {
    id: "langtang",
    title: "Langtang Valley",
    days: [
      { day: 1, places: ["syabru-besi"] },
      {
        day: 2,
        track: "vallee-du-langtang-syabru-bensi-lama-hotel",
        places: ["pairo", "lama-hotel"],
      },
      {
        day: 3,
        track: "vallee-du-langtang-lama-hotel-langtang",
        places: ["langtang"],
      },
      {
        day: 4,
        track: "vallee-du-langtang-langtang-kyanjin-gumba",
        places: ["kyanjin-gumpa"],
      },
    ],
  },
  {
    id: "acclimatization",
    title: "Acclimatization",
    days: [
      { day: 4, track: "vallee-du-langtang-kyanjin-ri", places: ["kyanjin-ri"] },
      {
        day: 5,
        track: "vallee-du-langtang-tserko-ri-4984m",
        // Sleep in Kyanjin again
        places: ["tserko-ri", "kyanjin-gumpa"],
      },
    ],
  },
  {
    id: "gosaikunda",
    title: "Gosaikunda Lake",
    days: [
      {
        day: 6,
        track: "vallee-du-langtang-kyanjin-gumba-lama-hotel",
        places: ["lama-hotel"],
      },
      {
        day: 7,
        track: "vallee-du-langtang-lama-hotel-thulo-syabru",
        places: ["thulo-syabru"],
      },
      {
        day: 8,
        track: "gosaikunda-thulo-syabru-sing-gomba",
        places: ["sing-gomba"],
      },
      {
        day: 9,
        track: "gosaikunda-sing-gomba-gosaikunda",
        places: ["gosaikunda"],
      },
    ],
  },
  {
    id: "kathmandu",
    title: "Back to Kathmandu",
    days: [
      {
        day: 10,
        track: "gosaikunda-gosaikunda-gopte-via-laurebina-pass",
        places: ["gopte"],
      },
      {
        day: 11,
        track: "gosaikunda-gopte-kutumsang",
        places: ["kutumsang"],
      },
      {
        day: 12,
        track: "gosaikunda-kutumsang-chisopani",
        places: ["chisopani"],
      },
      {
        day: 13,
        label: "End",
        track: "gosaikunda-chisopani-sundarijal",
        places: ["sundarijal"],
      },
    ],
  },
];
