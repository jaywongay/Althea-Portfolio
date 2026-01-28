import React from "react";
import { FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";
import headshot from "../assets/althea-headshot.png";

const Home = () => {
  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 lg:flex-row lg:items-center"
      data-aos="fade-up"
    >
      <div className="flex-1 space-y-5 lg:space-y-6 self-start text-left">
        <p className="text-[11px] uppercase tracking-[0.35em] text-sky-300/80">
          Designer &amp; Developer
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
            Althea
          </span>
          .
        </h1>
        <p className="max-w-xl text-xs sm:text-sm uppercase tracking-[0.3em] text-sky-300/80">
          Designer &amp; Developer
        </p>
        <p className="max-w-xl text-sm text-slate-300 sm:text-base">
          Every great interface starts with a simple question: &quot;How can
          this be easier?&quot; I&apos;m a UI/UX designer and developer who
          loves solving these puzzles turning complex problems into clean,
          elegant solutions. Whether it&apos;s sketching wireframes or writing
          React components, I&apos;m all about creating experiences that feel
          effortless.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button onClick={handleScrollToProjects} className="btn-primary">
            View my projects
            <FiArrowRight className="ml-2 h-4 w-4" />
          </button>
          <a
            href="#contact"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              el?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Let&apos;s connect
          </a>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            Find me on
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jaywongay"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 text-slate-200 transition hover:border-primary hover:text-primary"
            >
              <FiGithub className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/althea-dela-cruz-6592a43a8/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 text-slate-200 transition hover:border-primary hover:text-primary"
            >
              <FiLinkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div
        className="flex flex-1 items-center justify-center lg:justify-end"
        data-aos="fade-left"
        data-aos-delay="150"
      >
        <div className="relative h-64 w-64 sm:h-72 sm:w-72">
          <div className="absolute inset-[-12px] rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-pink-500 opacity-70 blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-slate-800 bg-slate-900 shadow-soft">
            <img
              src={headshot}
              alt="Althea dela Cruz"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

