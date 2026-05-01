import { services } from "../data/siteContent";
import {
  BlueprintIcon,
  LayersIcon,
  RenderIcon,
} from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = [BlueprintIcon, RenderIcon, LayersIcon];

const ServicesSection = () => (
  <section id="services" className="px-4 py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Services"
        title="Premium design support built for winning presentations"
        description="Every service is crafted to help engineering and construction teams present sharper ideas, faster."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[index];

          return (
            <Reveal key={service.title} delay={index * 120}>
              <article className="group h-full rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/20 to-azure/20 text-gold">
                  <Icon />
                </div>
                <h3 className="mt-8 text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">{service.description}</p>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 opacity-0 transition duration-300 group-hover:opacity-100" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
