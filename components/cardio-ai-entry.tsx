"use client";

import dynamic from "next/dynamic";

const CardioAIPage = dynamic(
  () =>
    import("@/components/cardio-ai-page").then((module) => module.CardioAIPage),
  {
    ssr: false,
  },
);

export function CardioAIEntry() {
  return <CardioAIPage />;
}
