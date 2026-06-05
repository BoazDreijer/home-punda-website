import Link from "next/link";
import { site } from "@/config/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-ink/10 bg-bone">
      <Container className="py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="font-serif text-2xl tracking-tightish" translate="no">{site.projectName}</div>
            <p className="mt-3 max-w-prose2 text-mist text-sm leading-relaxed">
              {site.projectTagline}
            </p>
          </div>
          <div>
            <div className="eyebrow mb-3">Visit</div>
            <p className="text-sm leading-relaxed">{site.contact.address}</p>
          </div>
          <div>
            <div className="eyebrow mb-3">Contact</div>
            <ul className="text-sm space-y-1">
              <li><a className="link-quiet" href={`mailto:${site.contact.email}`} translate="no">{site.contact.email}</a></li>
              <li><a className="link-quiet" href={`tel:${site.contact.phone}`} translate="no">{site.contact.phone}</a></li>
              <li>
                <a className="link-quiet" href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="hairline mt-12" />
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-mist">
          <div>© {new Date().getFullYear()} {site.projectName}. All rights reserved.</div>
          <div className="flex gap-6">
            <span>Developer: {site.developer}</span>
            <span>Architect: {site.architect}</span>
            <span>Broker: {site.broker}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
