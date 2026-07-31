import Image from "next/image";

const images = [
  { src: "/images/srfp-certificate.png", alt: "Arawal Shukla’s 2026 Science Academies’ Summer Research Fellowship certificate.", className: "srfp-collage__certificate" },
  { src: "/images/srfp-academies.png", alt: "Marks of the three Indian science academies.", className: "srfp-collage__marks" },
  { src: "/images/jadavpur-gate.png", alt: "The entrance to Jadavpur University.", className: "srfp-collage__gate" },
  { src: "/images/ramanujan-bhavan.png", alt: "Ramanujan Bhavan, Department of Mathematics.", className: "srfp-collage__department" }
] as const;

export default function SrfpGallery({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`srfp-collage page-shell${compact ? " srfp-collage--home" : ""}`} aria-label="Science Academies’ Summer Research Fellowship collage">
      <div className="srfp-collage__grid">
        {images.map((image) => <figure key={image.src} className={image.className}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 46vw, 28vw" /></figure>)}
      </div>
      <div className="srfp-collage__caption"><span>SRFP · 2026</span><p>Four fragments from the fellowship: recognition, institution, place, and the formal record.</p></div>
    </section>
  );
}
