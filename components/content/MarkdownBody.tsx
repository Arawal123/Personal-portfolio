function normalizeList(lines: string[], ordered: boolean) {
  const items: string[] = [];
  for (const line of lines) {
    const match = ordered ? line.match(/^\d+\.\s+(.*)$/) : line.match(/^[-*]\s+(.*)$/);
    if (match) items.push(match[1]);
    else if (items.length) items[items.length - 1] += ` ${line.trim()}`;
  }
  const List = ordered ? "ol" : "ul";
  return (
    <List>
      {items.map((item, index) => <li key={`${item.slice(0, 32)}-${index}`}>{item}</li>)}
    </List>
  );
}

export default function MarkdownBody({ body }: { body: string }) {
  const blocks = body.replace(/\r\n/g, "\n").split(/\n\s*\n/).filter(Boolean);
  return (
    <div className="technical-prose">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trimEnd());
        const first = lines[0].trim();
        if (first.startsWith("## ")) {
          const title = first.slice(3);
          const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          return <h2 id={`${id}-${index}`} key={index}>{title}</h2>;
        }
        if (first.startsWith("### ")) return <h3 key={index}>{first.slice(4)}</h3>;
        if (first.startsWith(">")) return <blockquote key={index}>{lines.map((line) => line.replace(/^>\s?/, "")).join(" ")}</blockquote>;
        if (first.startsWith("- ") || first.startsWith("* ")) return <div key={index}>{normalizeList(lines, false)}</div>;
        if (/^\d+\.\s/.test(first)) return <div key={index}>{normalizeList(lines, true)}</div>;
        if (first.startsWith("```") && lines.at(-1)?.startsWith("```")) {
          return <pre key={index}><code>{lines.slice(1, -1).join("\n")}</code></pre>;
        }
        return <p key={index}>{lines.join(" ").replace(/\s+/g, " ").trim()}</p>;
      })}
    </div>
  );
}
