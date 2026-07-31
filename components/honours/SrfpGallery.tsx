import Image from "next/image";

export default function SrfpGallery({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`srfp-gallery${compact ? " srfp-gallery--compact" : ""}`} aria-label="Science Academies’ Summer Research Fellowship photographs">
      <div className="page-shell srfp-gallery__archive">
        <div className="srfp-gallery__marks">
          <Image
            src="/images/srfp-academies.png"
            alt="Marks of the Indian Academy of Sciences, Indian National Science Academy, and National Academy of Sciences, India."
            fill
            sizes="(max-width: 900px) 92vw, 76vw"
            className="srfp-gallery__marks-image"
          />
        </div>
        <div className="srfp-gallery__certificate">
          <Image
            src="/images/srfp-certificate.png"
            alt="Certificate confirming Arawal Shukla’s 2026 Science Academies’ Summer Research Fellowship at Jadavpur University."
            fill
            sizes="(max-width: 900px) 92vw, 58vw"
            className="srfp-gallery__certificate-image"
          />
        </div>
        <aside className="srfp-gallery__note">
          <span>Archive 01 / 03</span>
          <p>The formal record of an eight-week research fellowship under Prof. Gopal Chandra Shit at Jadavpur University.</p>
          <small>Bengaluru · 24 July 2026</small>
        </aside>
      </div>
      <div className="srfp-gallery__campus">
        <figure className="srfp-gallery__campus-wide">
          <Image src="/images/jadavpur-gate.png" alt="The entrance to Jadavpur University." fill sizes="(max-width: 700px) 100vw, 62vw" />
          <figcaption>Jadavpur University · Kolkata</figcaption>
        </figure>
        <figure>
          <Image src="/images/ramanujan-bhavan.png" alt="Ramanujan Bhavan, Department of Mathematics, Jadavpur University." fill sizes="(max-width: 700px) 100vw, 38vw" />
          <figcaption>Ramanujan Bhavan · Department of Mathematics</figcaption>
        </figure>
      </div>
    </section>
  );
}
