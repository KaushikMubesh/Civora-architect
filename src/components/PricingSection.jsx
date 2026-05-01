import { inclusions, pricingFactors } from "../data/siteContent";
import {
  BlueprintIcon,
  CheckIcon,
  LayersIcon,
  RenderIcon,
  ScaleIcon,
} from "./Icons";
import Button from "./Button";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = [ScaleIcon, BlueprintIcon, RenderIcon, LayersIcon];

const PricingSection = () => (
  <section id="pricing" className="px-4 py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Pricing"
        title="Flexible Pricing for Every Project"
        description="Premium design is our standard. Pricing is tailored based on your project's scale, complexity, and requirements."
      />

      <Reveal className="mt-10 rounded-[32px] border border-gold/20 bg-gradient-to-r from-gold/10 via-white/[0.04] to-azure/10 p-8 shadow-glass backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
              Starting from ₹2 - ₹40 per sq.ft
            </span>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
              Final pricing depends on project details and customization level.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 px-6 py-5 text-sm leading-7 text-slate-200">
            At Civora, every project receives the same high-quality design approach
            from compact homes to luxury villas.
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.92fr]">
        <Reveal>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur">
            <h3 className="text-2xl font-bold text-white">Pricing Factors</h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {pricingFactors.map((factor, index) => {
                const Icon = icons[index];

                return (
                  <div
                    key={factor.title}
                    className="rounded-[28px] border border-white/10 bg-slate-950/60 p-5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-azure/10 text-azure">
                      <Icon />
                    </div>
                    <h4 className="mt-4 text-lg font-semibold text-white">{factor.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{factor.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur">
            <h3 className="text-2xl font-bold text-white">What You Always Get</h3>
            <div className="mt-8 space-y-4">
              {inclusions.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-[22px] border border-white/10 bg-slate-950/50 px-4 py-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <CheckIcon />
                  </div>
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#contact">Request a Design</Button>
              <Button
                href="https://wa.me/919999999999"
                variant="secondary"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default PricingSection;
