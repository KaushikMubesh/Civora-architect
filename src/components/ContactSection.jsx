import { MailIcon, PhoneIcon } from "./Icons";
import Button from "./Button";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const inputClassName =
  "w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-gold/40";

const ContactSection = () => (
  <section id="contact" className="px-4 py-20">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <SectionHeading
        eyebrow="Contact"
        title="Bring your next client project to Civora"
        description="Share your requirements and we’ll help shape a design package that feels credible, clear, and presentation-ready."
      />

      <Reveal delay={140}>
        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur">
          <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Name" className={inputClassName} />
            <div className="grid gap-5 sm:grid-cols-2">
              <input type="email" placeholder="Email" className={inputClassName} />
              <input type="tel" placeholder="Phone" className={inputClassName} />
            </div>
            <textarea
              rows="5"
              placeholder="Project Details"
              className={`${inputClassName} resize-none`}
            />
            <Button as="button" type="submit" className="w-full sm:w-auto">
              Send Enquiry
            </Button>
          </form>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200 transition hover:border-gold/25 hover:text-white"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                <PhoneIcon />
              </div>
              Chat on WhatsApp
            </a>
            <a
              href="mailto:hello@civoradesigns.com"
              className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200 transition hover:border-azure/25 hover:text-white"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure/10 text-azure">
                <MailIcon />
              </div>
              hello@civoradesigns.com
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ContactSection;
