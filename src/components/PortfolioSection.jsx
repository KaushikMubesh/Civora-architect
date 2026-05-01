import { portfolioProjects } from "../data/siteContent";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const PortfolioSection = () => (
  <section id="portfolio" className="px-4 py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Portfolio"
        title="Project styles that speak to different clients and budgets"
        description="A curated preview of the design directions Civora can tailor for your next residential pitch."
        align="center"
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolioProjects.map((project, index) => (
          <Reveal key={project.title} delay={index * 900}>
            <article className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-glass backdrop-blur">
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6" >
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default PortfolioSection;
