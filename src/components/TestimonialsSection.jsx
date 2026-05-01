import { testimonials } from "../data/siteContent";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const TestimonialsSection = () => (
  <section className="px-4 py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Testimonials"
        title="Trusted by professionals who need designs that sell the vision"
        description="Sample feedback that reflects the kind of business impact Civora is built to create."
        align="center"
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.role} delay={index * 120}>
            <article className="h-full rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur">
              <div className="text-5xl font-black leading-none text-gold/40">"</div>
              <p className="mt-6 text-lg leading-8 text-slate-200">{testimonial.quote}</p>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                {testimonial.role}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
