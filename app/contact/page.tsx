import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { InquiryForm } from "@/components/InquiryForm";
import { site } from "@/config/site";

export const metadata = {
  title: "Register Interest",
  description: `Begin a conversation about ${site.projectName}.`
};

export default function ContactPage() {
  const wa = site.contact.whatsapp.replace(/\D/g, "");
  return (
    <>
      <header className="pt-40 pb-12">
        <Container>
          <SectionEyebrow label="Register Interest" />
          <h1 className="mt-6 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02] max-w-4xl">
            We’d love to hear <em className="text-forestDeep">from you</em>.
          </h1>
          <p className="mt-6 text-lg text-graphite max-w-prose2">
            Tell us a little about what you’re looking for. A member of our team will respond
            personally, within 24 hours.
          </p>
        </Container>
      </header>

      <section className="pb-32">
        <Container>
          <div className="grid md:grid-cols-12 gap-12 md:gap-20">
            <div className="md:col-span-7">
              <InquiryForm />
            </div>
            <aside className="md:col-span-4 md:col-start-9">
              <div className="rounded-3xl bg-bone p-8">
                <div className="eyebrow mb-3">Direct</div>
                <ul className="text-base space-y-2">
                  <li><a className="link-quiet" href={`mailto:${site.contact.email}`} translate="no">{site.contact.email}</a></li>
                  <li><a className="link-quiet" href={`tel:${site.contact.phone}`} translate="no">{site.contact.phone}</a></li>
                  <li><a className="link-quiet" href={`https://wa.me/${wa}`}>WhatsApp</a></li>
                </ul>
                <div className="hairline my-6" />
                <div className="eyebrow mb-2">Visit</div>
                <p className="text-base leading-relaxed">{site.contact.address}</p>
                <div className="hairline my-6" />
                <div className="eyebrow mb-2">Hours</div>
                <p className="text-base leading-relaxed">By appointment, daily.</p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
