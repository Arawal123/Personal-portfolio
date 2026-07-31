export default function ArchitectureFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="architecture-flow" aria-label="Method architecture">
      {steps.map((step, index) => (
        <li key={step}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>{step}</p>
        </li>
      ))}
    </ol>
  );
}
