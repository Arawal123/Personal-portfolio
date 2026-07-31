import { identity } from "@/data/profile";

const contactLinks = [
  { label: "LinkedIn", symbol: "in", detail: "Professional profile", href: identity.linkedin, external: true },
  { label: "GitHub", symbol: "GH", detail: "Code and repositories", href: identity.github, external: true },
  { label: "Email", symbol: "@", detail: identity.personalEmail, href: `mailto:${identity.personalEmail}`, external: false }
] as const;

export default function Contact() {
  return (
    <section id="contact" className="home-contact page-shell">
      <p className="eyebrow">Contact</p>
      <div className="home-contact__body">
        <h2>Begin with<br /><em>one precise question.</em></h2>
        <p>Open to research collaborations, technical opportunities, and conversations around adaptive intelligent systems.</p>
      </div>
      <nav className="contact-actions" aria-label="Contact links">
        {contactLinks.map((link) => (
          <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}>
            <span className="contact-actions__symbol" aria-hidden="true">{link.symbol}</span>
            <span><strong>{link.label}</strong><small>{link.detail}</small></span>
            <i aria-hidden="true">↗</i>
          </a>
        ))}
      </nav>
    </section>
  );
}
