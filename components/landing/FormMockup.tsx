import { ArrowRight, Check, Globe2, Sparkles } from "lucide-react";

const options = [
  "A new project",
  "A little time away",
  "Something unexpected",
];

export default function FormMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div
        className="absolute -left-10 top-16 size-32 rounded-full bg-[#a5f2d5]/15 blur-3xl sm:-left-16 sm:size-48"
        aria-hidden="true"
      />
      <div
        className="absolute -right-4 bottom-8 size-36 rounded-full bg-[#72c5b5]/15 blur-3xl sm:-right-12 sm:size-52"
        aria-hidden="true"
      />
      <div className="relative rotate-1 rounded-[1.75rem] border border-white/10 bg-[#10292b] p-3 shadow-[0_35px_100px_-40px_rgba(0,0,0,0.9)] sm:p-4">
        <div className="overflow-hidden rounded-[1.25rem] bg-[#f7faf6] text-[#122522]">
          <div className="flex items-center justify-between border-b border-[#e4ece7] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-[#d9f5e9] text-[#126655]">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">Field Notes</span>
            </div>
            <span className="rounded-full bg-[#e8f6ef] px-3 py-1 text-[11px] font-medium text-[#337260]">
              Preview
            </span>
          </div>

          <div className="px-6 pb-7 pt-7 sm:px-9 sm:pb-9 sm:pt-9">
            <div className="mb-7 flex items-center gap-2">
              <span className="h-1.5 flex-1 rounded-full bg-[#1e8c72]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#dce8e1]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#dce8e1]" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#568176]">
              A little check-in
            </p>
            <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
              What’s something you’re looking forward to?
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#71827b]">
              A small question to help us get to know you better.
            </p>

            <div className="mt-6 space-y-2.5">
              {options.map((option, index) => (
                <div
                  key={option}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                    index === 0
                      ? "border-[#80c9ad] bg-[#eef8f1] text-[#214d40]"
                      : "border-[#e5ece7] bg-white text-[#52635d]"
                  }`}
                >
                  <span
                    className={`grid size-4 place-items-center rounded-full border ${
                      index === 0
                        ? "border-[#23866b] bg-[#23866b] text-white"
                        : "border-[#cbd8d0]"
                    }`}
                  >
                    {index === 0 && <Check size={10} strokeWidth={3} />}
                  </span>
                  {option}
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-xs text-[#8a9992]">Question 1 of 3</span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#126b59] px-4 py-2.5 text-xs font-semibold text-white">
                Continue
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#10292b] px-4 py-3 shadow-xl sm:-left-10 sm:px-5">
        <span className="grid size-9 place-items-center rounded-xl bg-[#a5f2d5]/10 text-[#a5f2d5]">
          <Globe2 size={18} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-white">
            Ready to share
          </span>
          <span className="mt-0.5 block text-[11px] text-[#a9c1b9]">
            omen.app/r/field-notes
          </span>
        </span>
        <Check size={16} className="ml-1 text-[#a5f2d5]" aria-hidden="true" />
      </div>
    </div>
  );
}
