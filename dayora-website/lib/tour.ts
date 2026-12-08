/** Shared between the Remotion video (remotion/) and the site's video chapters. */
export const TOUR_FPS = 30;

export const tourScenes = [
  { id: "intro", label: "Hello", frames: 90 },
  { id: "pills", label: "Make room", frames: 66 },
  { id: "countdown", label: "Special days", frames: 105 },
  { id: "headline", label: "Moments", frames: 90 },
  { id: "themes", label: "Theme Studio", frames: 96 },
  { id: "together", label: "Together", frames: 90 },
  { id: "memories", label: "Memories & places", frames: 96 },
  { id: "cards", label: "Card Studio", frames: 84 },
  { id: "ai", label: "AI sidekick", frames: 84 },
  { id: "outro", label: "Get early access", frames: 90 }
] as const;

export type TourSceneId = (typeof tourScenes)[number]["id"];

export const TOUR_TOTAL_FRAMES = tourScenes.reduce((sum, s) => sum + s.frames, 0);

/** Start time of each scene in seconds. */
export const tourChapters = tourScenes.reduce<{ id: TourSceneId; label: string; start: number }[]>((acc, scene, i) => {
  const start = i === 0 ? 0 : acc[i - 1].start + tourScenes[i - 1].frames / TOUR_FPS;
  acc.push({ id: scene.id, label: scene.label, start });
  return acc;
}, []);
