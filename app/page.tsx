import Contact from "@/components/Contact";
import FullBleedImageChapter from "@/components/FullBleedImageChapter";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import { HomeHonour, ShortJourney } from "@/components/home/HomeSections";
import HomePortalLinks from "@/components/home/HomePortalLinks";
import HomeSelectedWork from "@/components/home/HomeSelectedWork";

export default function Home() {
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
          title={<>Between code<br />and calm.</>}
          align="center"
          motionDirection="right"
          objectPosition="50% 54%"
        />
        <FullBleedImageChapter
          id="collaborative-work"
          src="/images/home-collaboration.png"
          alt="An overhead view of a collaborative engineering table with laptops and notebooks."
          eyebrow="Work in motion"
          title={<>Ideas become<br />systems together.</>}
          align="left"
          motionDirection="left"
          objectPosition="50% 52%"
          variant="translucent"
        />
        <FullBleedImageChapter
          id="reading-before-building"
          src="/images/home-library.png"
          alt="A narrow library aisle framed by shelves and reading lights."
          eyebrow="Reading before building"
          title={<>Questions need<br />deeper shelves.</>}
          align="right"
          motionDirection="right"
          objectPosition="50% 46%"
          variant="translucent"
        />
        <HomePortalLinks />
        <FullBleedImageChapter
          id="atmospheric-method"
          src="/images/home-fog-unsplash.jpg"
          alt="A forested mountain moving through morning fog."
          eyebrow="Method in the mist"
          title={<>Clarity is<br />earned slowly.</>}
          body="Photograph by Verstappen Photography on Unsplash."
          align="center"
          motionDirection="right"
          objectPosition="50% 58%"
          variant="translucent"
        />
        <HomeHonour />
        <HomeSelectedWork />
        <FullBleedImageChapter
          id="the-journey"
          src="/images/landscape-bg.avif"
          alt="Warm sunset light passing through branches over a distant landscape."
          eyebrow="The journey"
          title={<>An idea<br />before evidence.</>}
          align="left"
          motionDirection="left"
          objectPosition="50% 50%"
        />
        <ShortJourney />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
