import AuthActions from "./AuthActions";
import { geistPixel } from "@/lib/fonts";

const steps = [
  {
    number: "01",
    title: "Start with a blank canvas",
    description: "Create a form and give it a name that sets the direction.",
  },
  {
    number: "02",
    title: "Shape the experience",
    description: "Add question blocks, refine the copy, and choose your colors.",
  },
  {
    number: "03",
    title: "Put it out there",
    description: "Publish, copy your public URL, and start collecting responses.",
  },
];

export default function Steps() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-12 px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a5f2d5]">
            A simple flow
          </p>
          <h2
            className={`${geistPixel.className} mt-5 max-w-md text-4xl leading-[1.05] tracking-[-0.06em] sm:text-5xl`}
          >
            Your next good idea starts with a question.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#a9beb6]">
            No complicated setup. Just a clear path from the first prompt to a
            link you can share.
          </p>
          <div className="mt-8">
            <AuthActions variant="hero" />
          </div>
        </div>
        <ol className="divide-y divide-white/10">
          {steps.map((step) => (
            <li
              key={step.number}
              className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr] sm:gap-5 sm:py-7"
            >
              <span className="pt-1 text-xs font-semibold tracking-[0.15em] text-[#a5f2d5]">
                {step.number}
              </span>
              <div>
                <h3 className={`${geistPixel.className} text-lg tracking-tight`}>
                  {step.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-6 text-[#a9beb6]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
