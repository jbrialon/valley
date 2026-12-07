// Mixes chapters, places and tracks, so each place and track knows its day and chapter
import chapterList from "./chapters.js";
import placeList from "./places.js";
import trackList from "./tracks.json";

export const places = placeList.map((place) =>
  Object.assign({}, place, { days: [], dayLabel: "", chapters: [] }),
);
export const tracks = trackList.map((track) =>
  Object.assign({}, track, { day: null, chapter: null }),
);

const placesById = new Map(places.map((place) => [place.id, place]));
const tracksById = new Map(tracks.map((track) => [track.id, track]));

export const chapters = chapterList.map((chapter, chapterIndex) => ({
  id: chapter.id,
  title: chapter.title,
  index: chapterIndex,
  days: chapter.days.map(
    ({ day, label = "", track: trackId, places: placeIds }) => {
      const track = trackId ? find(tracksById, trackId, "track") : null;
      if (track) {
        track.day = day;
        track.chapter = chapter.id;
      }

      const dayPlaces = placeIds.map((placeId) => {
        const place = find(placesById, placeId, "place");
        if (!place.days.includes(day)) place.days.push(day);
        if (label) place.dayLabel = label;
        if (!place.chapters.includes(chapter.id)) {
          place.chapters.push(chapter.id);
        }
        return place;
      });

      return { day, label, track, places: dayPlaces };
    },
  ),
}));

for (const place of places) place.days.sort((first, second) => first - second);
for (const track of tracks) {
  if (!track.chapter) console.warn(`Track "${track.id}" isn't in any chapter`);
}

// The step places, in the order they're reached
export const steps = places
  .filter(({ type }) => type === "step")
  .sort((first, second) => first.days[0] - second.days[0]);

function find(byId, id, kind) {
  const item = byId.get(id);
  if (!item) throw new Error(`Unknown ${kind} "${id}" in chapters.js`);
  return item;
}
