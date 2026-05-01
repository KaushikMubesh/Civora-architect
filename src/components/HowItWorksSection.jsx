import { steps } from "../data/siteContent";
import { ArrowIcon, MessageIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const HowItWorksSection = () => (
  <section className="px-4 py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="How It Works"
        title="A simple workflow that helps you move from enquiry to approval"
        description="The process is intentionally lean so your team can respond quickly and present with confidence."
        align="center"
      />

      <div className="mt-14 grid gap-6 xl:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal key={step} delay={index * 120}>
            <div className="relative h-full rounded-[30px] border border-white/10 bg-white/[0.04] p-7 shadow-glass backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                  <MessageIcon />
                </div>
                <span className="text-4xl font-black text-white/10">0{index + 1}</span>
              </div>
              <p className="mt-8 text-xl font-bold text-white">{step}</p>
              {index < steps.length - 1 ? (
                <div className="mt-8 hidden text-azure xl:block">
                  <ArrowIcon />
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
