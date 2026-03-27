import { RcContactHero } from "./components/rc-contact-hero";
import { RcContactHub } from "./components/rc-contact-hub";
import { RcContactForm } from "./components/rc-contact-form";
import { RcContactFAQ } from "./components/rc-contact-faq";
import { RcContactMap } from "./components/rc-contact-map";

export function ContactPage() {
  return (
    <main className="pt-20 bg-bpf-surface text-bpf-on-surface selection:bg-bpf-secondary-container selection:text-bpf-on-secondary-container">
      <RcContactHero />
      <RcContactHub />
      <RcContactForm />
      <RcContactFAQ />
      <RcContactMap />
    </main>
  );
}
