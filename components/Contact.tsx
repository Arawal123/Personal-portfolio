import { identity } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="home-contact page-shell">
      <p className="eyebrow">Contact</p>
      <div className="home-contact__body">
        <h2>Begin with<br /><em>one precise question.</em></h2>
        <div>
          <p>Open to research collaborations, technical opportunities, and conversations around adaptive intelligent systems.</p>
          <a className="home-contact__email" href={`mailto:${identity.personalEmail}`}>{identity.personalEmail}</a>
          <nav aria-label="Contact links">
            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={identity.cv} target="_blank" rel="noopener noreferrer">Curriculum vitae ↗</a>
          </nav>
        </div>
      </div>
    </section>
  );
}
