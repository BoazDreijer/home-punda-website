import { Button } from "./Button";
import { Container } from "./Container";

export function CTABand({
  eyebrow = "Register interest",
  title = "Six homes. One historic address.",
  body = "Reserve your private preview and floor-plan booklet. We respond personally, in 24 hours.",
  cta = { href: "/contact", label: "Begin a conversation" }
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden bg-bone py-24 md:py-32">
      <div aria-hidden="true" className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-forest/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-forest/15 blur-3xl" />
      <Container className="relative">
        <div className="max-w-3xl">
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="mt-4 font-serif text-4xl md:text-6xl tracking-tightish leading-[1.05]">{title}</h2>
          <p className="mt-6 text-lg text-graphite max-w-prose2">{body}</p>
          <div className="mt-10">
            <Button href={cta.href} variant="primary">{cta.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
