import type { Metadata } from "next";
import GhanaQuiz from "./GhanaQuiz";

export const metadata: Metadata = {
  title: "Ghana Trivia Quiz: How Well Do You Know Ghana? | Roots & Rhythm Travel",
  description:
    "Test your knowledge of Ghana's history, culture, food and places with this free 10-question trivia quiz from Roots & Rhythm Travel.",
  alternates: { canonical: "/game" },
};

export default function GamePage() {
  return <GhanaQuiz />;
}