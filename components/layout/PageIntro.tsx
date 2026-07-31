import MotionReveal from "@/components/MotionReveal";

export default function PageIntro({
  eyebrow,
  title,
  lead,
  aside
}: {
  eyebrow: string;
  title: string;
  lead: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="page-intro page-shell">
      <MotionReveal className="page-intro__heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title">{title}</h1>
      </MotionReveal>
      <MotionReveal className="page-intro__lead" delay={0.08}>
        <p>{lead}</p>
        {aside}
      </MotionReveal>
    </header>
  );
}
