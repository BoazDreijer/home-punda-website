import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="pt-40 pb-32">
      <div className="eyebrow">404</div>
      <h1 className="mt-4 font-serif text-5xl md:text-6xl tracking-tightish">Not this door.</h1>
      <p className="mt-4 text-graphite">The page you were looking for isn't here. Try the front entrance.</p>
      <Link href="/" className="mt-8 inline-block link-quiet">← Back to Home Punda</Link>
    </Container>
  );
}
