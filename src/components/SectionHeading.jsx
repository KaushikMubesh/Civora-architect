import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, description, align = "left" }) => (
  <Reveal
    className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
  >
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-gold/90">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
      {title}
    </h2>
    <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
  </Reveal>
);

export default SectionHeading;
