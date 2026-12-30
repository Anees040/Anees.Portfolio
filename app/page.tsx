import type { Metadata } from "next";
import { ConceptStory } from "@/components/portfolio/concept-story";

export const metadata: Metadata = {
  title: "Muhammad Anees — A Story",
  description: "An interactive portfolio story by Muhammad Anees: Flutter applications, backend systems and software quality.",
  openGraph: {
    title: "Muhammad Anees — A Story",
    description: "An interactive portfolio story: Flutter applications, backend systems and software quality.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Muhammad Anees — A Story",
    description: "An interactive portfolio story: Flutter applications, backend systems and software quality.",
  },
};

export default function Home() {
  return <ConceptStory />;
}
