import { Container } from "./Container";

const features = [
  { icon: "⌁", label: "Private elevator" },
  { icon: "◇", label: "Private parking" },
  { icon: "❍", label: "Private balconies" },
  { icon: "✦", label: "UNESCO heritage" },
  { icon: "✓", label: "No transfer tax" }
];

export function FeatureStrip() {
  return (
    <section className="border-y border-ink/10 bg-cream">
      <Container>
        <ul className="grid grid-cols-2 md:grid-cols-5 md:divide-x md:divide-ink/10">
          {features.map((f) => (
            <li
              key={f.label}
              className="flex items-center gap-3 py-6 px-4 md:first:pl-0 md:last:pr-0 justify-center md:justify-start"
            >
              <span aria-hidden="true" className="font-serif text-xl text-forestDeep">{f.icon}</span>
              <span className="text-sm tracking-wide">{f.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
