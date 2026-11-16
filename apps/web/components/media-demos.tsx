"use client";
import { MiniPlayer, VinylPlayer } from "@ashutoshswamy/smoui";

export const VinylDemo = () => <VinylPlayer title="Low Tide" artist="Pale Harbor" duration={192} />;

const TRACKS = [
  { title: "Low Tide", artist: "Pale Harbor", duration: 192 },
  { title: "Static Bloom", artist: "Juniper Wire", duration: 167 },
  { title: "Night Signal", artist: "The Quiet Hours", duration: 245 },
];
export const MiniPlayerDemo = () => <MiniPlayer tracks={TRACKS} />;
