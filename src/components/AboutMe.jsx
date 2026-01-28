import React from "react";

const designSkills = [
  "User Interface Design",
  "Wireframing & Prototyping",
  "User Flow Mapping",
  "Information Architecture",
  "Usability Testing",
  "User Research",
];

const devSkills = [
  "React & TypeScript",
  "Responsive Design",
  "REST APIs & Integration",
  "Component Architecture",
  "Git & Version Control",
  "Performance Optimization",
];

const AboutMe = () => {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="mb-10 text-center" data-aos="fade-up">
        <p className="text-[11px] uppercase tracking-[0.35em] text-sky-300/80">
          About Me
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-50 sm:text-3xl">
          Shaping digital experiences that resonate.
        </h2>
      </div>

      <div className="grid gap-10 md:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)] md:items-center">
        <div className="space-y-6" data-aos="fade-up" data-aos-delay="50">
          <p className="text-sm text-slate-300 sm:text-[15px]">
            I&apos;m Althea, a fourth-year IT student who gets genuinely
            excited about perfectly aligned grids and smooth user flows. My
            journey in tech started with curiosity about how things work, and
            evolved into a passion for making them work beautifully. I bridge
            the gap between design and development—wireframing interfaces in
            Figma one moment, bringing them to life with React the next.
          </p>
          <p className="text-sm text-slate-300 sm:text-[15px]">
            Whether I&apos;m mapping user journeys or debugging TypeScript,
            I&apos;m driven by one goal: creating digital experiences that feel
            effortless and look stunning.
          </p>

          <div className="mt-4 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                Design Skills
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {designSkills.map((skill) => (
                  <div
                    key={skill}
                    className="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-center text-[11px] font-medium text-slate-200 transition hover:border-sky-400/80 hover:bg-slate-800/80 hover:text-sky-100"
                    data-aos="fade-up"
                    data-aos-delay="80"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                Development Skills
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {devSkills.map((skill) => (
                  <div
                    key={skill}
                    className="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-center text-[11px] font-medium text-slate-200 transition hover:border-sky-400/80 hover:bg-slate-800/80 hover:text-sky-100"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-center"
          data-aos="fade-left"
          data-aos-delay="120"
        >
          <div className="relative h-44 w-44 sm:h-56 sm:w-56">
            <div className="absolute inset-[-18px] rounded-3xl bg-gradient-to-tr from-purple-500 via-sky-500 to-pink-500 opacity-60 blur-3xl" />
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/90 shadow-soft">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.15),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.7),_rgba(15,23,42,0.95))]" />
              <span className="relative text-[11px] uppercase tracking-[0.35em] text-slate-300/80">
                Design
              </span>
              <span className="relative mt-1 text-xs font-semibold text-slate-50">
                ×
              </span>
              <span className="relative mt-1 text-[11px] uppercase tracking-[0.35em] text-slate-300/80">
                Code
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;

