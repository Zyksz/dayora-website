import React from "react";
import { Composition } from "remotion";
import { TOUR_FPS, TOUR_TOTAL_FRAMES } from "@/lib/tour";
import { DayoraTour } from "./DayoraTour";

export function RemotionRoot() {
  return (
    <>
      <Composition id="DayoraTour" component={DayoraTour} durationInFrames={TOUR_TOTAL_FRAMES} fps={TOUR_FPS} width={1920} height={1080} />
    </>
  );
}
