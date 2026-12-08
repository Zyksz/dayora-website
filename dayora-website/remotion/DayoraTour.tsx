import React from "react";
import { Series } from "remotion";
import { loadFont as loadSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadSerif } from "@remotion/google-fonts/PlayfairDisplay";
import { tourScenes, type TourSceneId } from "@/lib/tour";
import {
  IntroScene, PillsScene, CountdownScene, HeadlineScene, ThemesScene,
  TogetherScene, MemoriesScene, CardsScene, AIScene, OutroScene
} from "./scenes";
import "./phone.css";

loadSans("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
loadSerif("normal", { weights: ["500", "600"], subsets: ["latin"] });
loadSerif("italic", { weights: ["500", "600"], subsets: ["latin"] });

const components: Record<TourSceneId, React.FC<{ duration: number }>> = {
  intro: IntroScene,
  pills: PillsScene,
  countdown: CountdownScene,
  headline: HeadlineScene,
  themes: ThemesScene,
  together: TogetherScene,
  memories: MemoriesScene,
  cards: CardsScene,
  ai: AIScene,
  outro: OutroScene
};

/** The Dayora product tour. Scene order and lengths come from lib/tour.ts (shared with the site). */
export function DayoraTour() {
  return (
    <Series>
      {tourScenes.map((scene) => {
        const Scene = components[scene.id];
        return (
          <Series.Sequence key={scene.id} durationInFrames={scene.frames} name={scene.label}>
            <Scene duration={scene.frames} />
          </Series.Sequence>
        );
      })}
    </Series>
  );
}
