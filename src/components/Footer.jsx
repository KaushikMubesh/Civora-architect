import { navLinks } from "../data/siteContent";
import { InstagramIcon, LinkedinIcon, MailIcon, PhoneIcon, XIcon } from "./Icons";

const serviceLinks = [
  "2D Planning",
  "3D Elevation",
  "Rendering",
  "Design Solutions",
];

const Footer = () => (
  <footer className="px-4 pb-8 pt-10">
    <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr_0.7fr_1fr]">
        <div>
          <a href="#home" className="text-xl font-extrabold tracking-[0.2em] text-white">
            CIVORA
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            Premium architectural design support for civil engineers, contractors,
            and builders who want to win more projects.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white">Quick Links</p>
          <div className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="block text-sm text-slate-300 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white">Services</p>
          <div className="mt-4 space-y-3">
            {serviceLinks.map((service) => (
              <p key={service} className="text-sm text-slate-300">
                {service}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white">Contact</p>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            <a href="mailto:hello@civoradesigns.com" className="flex items-center gap-3 hover:text-white">
              <MailIcon />
              hello@civoradesigns.com
            </a>
            <a href="https://wa.me/919999999999" className="flex items-center gap-3 hover:text-white">
              <PhoneIcon />
              +91 99999 99999
            </a>
          </div>
          <div className="mt-6 flex gap-3 text-slate-300">
            {[InstagramIcon, LinkedinIcon, XIcon].map((Icon, index) => (
              <a
                key={index}
                href="#home"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60 transition hover:border-gold/25 hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
        (c) 2026 Civora Designs. Designs that help you win projects.
      </div>
    </div>
  </footer>
);

export default Footer;
