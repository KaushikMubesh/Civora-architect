import Button from "./Button";
import Reveal from "./Reveal";

const FinalCTASection = () => (
  <section className="px-4 py-20">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.2),transparent_30%),radial-gradient(circle_at_80%_30%,rgba(94,168,255,0.2),transparent_30%),rgba(255,255,255,0.04)] p-10 shadow-glass backdrop-blur sm:p-14">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold/90">
              Ready To Start
            </p>
            <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Start Winning More Projects Today
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Partner with Civora and deliver designs your clients will love.
            </p>
            <Button href="#contact" className="mt-8">
              Get Started Now
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default FinalCTASection;
