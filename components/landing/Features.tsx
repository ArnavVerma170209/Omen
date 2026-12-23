import { Globe2, Palette, Shapes } from "lucide-react";
import { geistPixel } from "@/lib/fonts";

const features = [
  {
    icon: Shapes,
    title: "Build it your way",
    description:
      "Add the right question types, arrange your blocks, and make every form feel considered.",
  },
  {
    icon: Palette,
    title: "Make it feel like yours",
    description:
      "Set the colors and details so your forms feel like a natural extension of your work.",
  },
  {
    icon: Globe2,
    title: "Share in a click",
    description:
      "Publish your form and send one simple public link. Responses are saved for you.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-12 bg-[#f4f7f3] px-5 py-20 text-[#102522] sm:px-8 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#39816d]">
            Less friction, more feeling
          </p>
          <h2
            className={`${geistPixel.className} max-w-3xl text-3xl leading-tight tracking-[-0.055em] sm:text-5xl`}
          >
            Everything you need to go from idea to answers.
          </h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-[#dfe8e1] bg-white p-6 sm:p-7"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-[#e8f6ee] text-[#176b58]">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <p className="mt-8 text-xs font-medium text-[#6d8d80]">
                0{index + 1}
              </p>
              <h3 className={`${geistPixel.className} mt-2 text-xl tracking-tight`}>
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#65776f]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
