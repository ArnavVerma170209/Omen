
import React from "react";

const DashboardCTA = () => {
  return (
    <div
      style={{
        backgroundImage: "url(/dashboard-section.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="
        relative isolate overflow-hidden
        h-36 md:h-40 w-full
        rounded-xl border border-muted-foreground/30
        flex items-center
        px-5 md:px-8
      "
    >
      {/* Content */}
      <div className="relative z-10 flex flex-col items-start gap-2">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
          Jump in to your{" "}
          <span className="text-teal-400">
            projects.
          </span>
        </h1>

        <p className="text-sm md:text-base text-mist-200/70">
          Create, edit and manage your forms with ease.
        </p>

      
      </div>

      {/* Left-side readability gradient */}
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-[#001b1b]/50 via-transparent to-transparent" />
    </div>
  );
};

export default DashboardCTA;
