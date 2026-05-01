import { features } from "../data/siteContent";
import {
  BriefcaseIcon,
  BuildingIcon,
  CheckIcon,
  ClockIcon,
  ScaleIcon,
} from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const iconMap = [BriefcaseIcon, ScaleIcon, ClockIcon, CheckIcon, BuildingIcon];

const WhyChooseSection = () => (
  <section id="about" className="px-4 py-20">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <SectionHeading
        eyebrow="Why Civora"
        title="A design partner that understands the pressure to win the project"
        description="Civora is positioned as a professional extension of your team, giving you design output that balances trust, speed, and commercial practicality."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {features.map((feature, index) => {
          const Icon = iconMap[index];

          return (
            <Reveal key={feature} delay={index * 100}>
              <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 shadow-glass backdrop-blur transition duration-300 hover:border-azure/30 hover:bg-white/[0.06]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-azure/10 text-azure">
                  <Icon />
                </div>
                <p className="mt-5 text-lg font-semibold text-white">{feature}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;
