"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

type Photo = { src: string; alt: string; credit?: string; href?: string };

const laboratory: Photo = { src: "/images/unsplash-laboratory.jpg", alt: "A researcher working with samples in a laboratory.", credit: "Nathan Rimoux / Unsplash", href: "https://unsplash.com/photos/a-scientist-is-working-in-a-laboratory-476mHdnj8dM" };
const architecture: Photo = { src: "/images/unsplash-architecture.jpg", alt: "Monochrome modern architecture shaped by a dramatic field of light.", credit: "Cai Fang / Unsplash", href: "https://unsplash.com/photos/a-modern-minimalist-building-with-strong-shadows-PbPOTwPjoLc" };
const library: Photo = { src: "/images/unsplash-library.jpg", alt: "A vaulted university library reading room filled with warm light.", credit: "Zoshua Colah / Unsplash", href: "https://unsplash.com/photos/cozy-library-with-lots-of-books-and-natural-light-u461d12edzc" };
const engineering: Photo = { src: "/images/engineering-table.png", alt: "An overhead view of a collaborative engineering table with laptops and notebooks." };
const campus: Photo = { src: "/images/jadavpur-gate.png", alt: "The entrance to Jadavpur University." };

function photosFor(pathname: string): [Photo, Photo] {
  if (pathname.startsWith("/honours") || pathname.startsWith("/journey")) return [campus, library];
  if (pathname.startsWith("/work")) return [engineering, architecture];
  if (pathname.startsWith("/research") || pathname.startsWith("/log") || pathname.startsWith("/publications")) return [laboratory, library];
  return [library, architecture];
}

export default function RoutePhotoCoda() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  const photos = photosFor(pathname);
  return (
    <section className="route-photo-coda" aria-label="Photographic coda">
      {photos.map((photo, index) => (
        <figure key={photo.src} className={index === 0 ? "route-photo-coda__primary" : undefined}>
          <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 700px) 100vw, 64vw" : "(max-width: 700px) 100vw, 36vw"} />
          {photo.credit ? <figcaption><a href={photo.href} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption> : null}
        </figure>
      ))}
    </section>
  );
}
