import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import ImageBreak from "@/components/ImageBreak";
import Story from "@/components/Story";
import { FeaturedResearch, IntentPathways, LogPreview, PersonalNote, PublicationsHonours, ResearchApproach, SelectedWork } from "@/components/home/HomeSections";
import { getAllLogs } from "@/lib/content";
import { journey } from "@/data/profile";

export default async function Home() {
  const logs = await getAllLogs();
  const structuredData = { "@context": "https://schema.org", "@type": "Person", name: "Arawal Shukla", url: "https://arawal.vercel.app", affiliation: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Chennai" }, sameAs: ["https://github.com/Arawal123", "https://www.linkedin.com/in/arawal-shukla-63a140216/"] };
  return (
    <>
      <main id="main-content">
        <Hero />
        <Story />
        <IntentPathways />
        <ImageBreak id="from-curiosity-to-evidence" src="/images/forest-bg.avif" alt="A still forest lake and mountain landscape." eyebrow="From curiosity to evidence" title="Where questions\nbecome systems." body="Research, experiments, failures, and the decisions that shaped the work." />
        <FeaturedResearch />
        <ResearchApproach />
        <PublicationsHonours />
        <SelectedWork />
        <LogPreview logs={logs} />
        <ImageBreak id="journey" src="/images/landscape-bg.avif" alt="Warm sunset light passing through branches over a distant landscape." eyebrow="Journey" title="A quiet line\nforward." body="Before execution came formulation: patient reading, a precise question, and the willingness to build evidence around it." align="bottom" timelineItems={journey.slice(0, 6).map((item) => ({ year: item.year, text: item.text }))} />
        <PersonalNote />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
