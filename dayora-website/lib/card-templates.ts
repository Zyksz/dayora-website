import type { CardTemplate } from "@/components/three/popup-card";

export const cardTemplates: CardTemplate[] = [
  { id: "birthday", title: "Happy birthday!", message: "Another trip around the sun — make it your sweetest yet.", cover: ["#f6a6b8", "#c7a6f0"], inside: "#fff8f4", accent: "#d97891", pop: "balloons" },
  { id: "cake", title: "Make a wish", message: "Candles lit, cake ready. Today is all about you.", cover: ["#ffcf9e", "#f4a4b7"], inside: "#fffaf2", accent: "#e2794f", pop: "cake" },
  { id: "love", title: "Three years of us", message: "Every ordinary day is better because it's with you.", cover: ["#e9879b", "#a98be0"], inside: "#fff6f8", accent: "#d6567f", pop: "hearts" },
  { id: "congrats", title: "You did it!", message: "So proud of you. Here's to the next big adventure.", cover: ["#8fd0b0", "#a7c8f2"], inside: "#f6fbf8", accent: "#5f9a59", pop: "stars" }
];
