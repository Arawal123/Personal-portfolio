import Contact from "@/components/Contact";
import FullBleedImageChapter from "@/components/FullBleedImageChapter";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import { HomeHonour, SelectedResearch, SelectedResearchLog, ShortJourney } from "@/components/home/HomeSections";
import { getAllLogs } from "@/lib/content";

export default async function Home() {
  const logs = await getAllLogs();
  const structuredData = { "@context": "https://schema.org", "@type": "Person", name: "Arawal Shukla", url: "https://arawal.vercel.app", affiliation: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Chennai" }, sameAs: ["https://github.com/Arawal123", "https://www.linkedin.com/in/arawal-shukla-63a140216/"] };
  return (
    <>
      <main id="main-content">
        <Hero />
        <Story />
        <FullBleedImageChapter
          id="from-question-to-evidence"
          src="/images/forest-bg.avif"
          alt="A still forest lake and mountain landscape."
          eyebrow="From question to evidence"
          title={<>Research, while<br />it was changing.</>}
          align="center"
          objectPosition="50% 54%"
        />
        <SelectedResearch />
        <SelectedResearchLog logs={logs} />
        <HomeHonour />
        <FullBleedImageChapter
          id="experimental-discipline"
          src="/images/unsplash-laboratory.jpg"
          alt="A researcher working with samples in a laboratory."
          eyebrow="Experimental discipline"
          title={<>Every claim<br />earns its evidence.</>}
          body="Photograph by Nathan Rimoux on Unsplash."
          align="right"
          objectPosition="50% 60%"
        />
        <FullBleedImageChapter
          id="structure-before-spectacle"
          src="/images/unsplash-architecture.jpg"
          alt="Monochrome modern architecture shaped by a dramatic field of light."
          eyebrow="Structure before spectacle"
          title={<>Systems become<br />legible in light.</>}
          body="Photograph by Cai Fang on Unsplash."
          align="left"
          objectPosition="50% 48%"
        />
        <FullBleedImageChapter
          id="the-journey"
          src="/images/landscape-bg.avif"
          alt="Warm sunset light passing through branches over a distant landscape."
          eyebrow="The journey"
          title={<>An idea<br />before evidence.</>}
          align="left"
          objectPosition="50% 50%"
        />
        <ShortJourney />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
