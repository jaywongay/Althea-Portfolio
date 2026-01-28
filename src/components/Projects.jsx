import React from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const projects = [
  {
    id: "weather-proxy-api",
    title: "Weather Proxy API",
    subtitle: "Full-Stack Weather Application",
    description:
      "Enterprise-grade weather application featuring debounced city search, real-time data from OpenWeatherMap API, and a polished, responsive interface. Built with a focus on performance and user experience.",
    gradient: "from-blue-900 via-indigo-800 to-purple-800",
    tags: [
      "React",
      "TypeScript",
      "NestJS",
      "TypeORM",
      "OpenWeatherMap API",
      "REST API",
    ],
    href: "https://github.com/raymond-dev01/Activity-4.git",
    linkType: "github",
    ariaLabel: "View Weather Proxy API on GitHub",
  },
  {
    id: "notes-application",
    title: "Notes Application",
    subtitle: "Secure Personal Notes Manager",
    description:
      "Full-stack notes management system with authentication, intuitive CRUD operations, and seamless cross-device experience. Designed with user privacy and ease-of-use as top priorities.",
    gradient: "from-rose-900 via-red-800/90 to-orange-600",
    tags: ["React", "NestJS", "SQLite", "TypeORM", "TypeScript", "CSS"],
    href: "https://github.com/jaywongay/Activity-2.git",
    linkType: "github",
    ariaLabel: "View Notes Application on GitHub",
  },
  {
    id: "extension-service-portal",
    title: "Extension Service Portal",
    subtitle: "Campus Activity Hub (Capstone Project)",
    description:
      "Centralized web platform connecting faculty and students to showcase campus extension activities and events. Integrated with eTracker system and built with scalable cloud infrastructure.",
    gradient: "from-teal-700 via-cyan-700 to-cyan-900",
    tags: [
      "HTML5 & CSS3",
      "JavaScript",
      "PHP",
      "MySQL",
      "AWS RDS",
      "Responsive Design",
    ],
    href: "https://etracker-portal.me/portal/home/home.html",
    linkType: "live",
    ariaLabel: "View Extension Service Portal live site",
  },
];

const Projects = () => {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="mb-10 text-center" data-aos="fade-up">
        <p className="text-[11px] uppercase tracking-[0.35em] text-sky-300/80">
          Academic Projects
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-50 sm:text-3xl">
          Building solutions through design and code.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[15px]">
          These projects represent my growth as a designer and developer—from
          initial wireframes to fully functional applications. Each one taught
          me something new about user experience, clean code, and the importance
          of attention to detail.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={project.ariaLabel}
            className="group relative flex max-w-[350px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-lg transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a192f] md:max-w-none"
            data-aos="fade-up"
            data-aos-delay={index * 80}
          >
            {/* Browser mockup header */}
            <div className="relative flex h-36 flex-shrink-0 flex-col overflow-hidden sm:h-40">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_30%,rgba(0,0,0,0.4)_100%)]" />
              <div className="absolute top-0 flex w-full items-center justify-between border-b border-white/10 bg-black/20 px-3 py-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-red-400/90"
                    aria-hidden
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-amber-300/90"
                    aria-hidden
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-emerald-400/90"
                    aria-hidden
                  />
                </div>
                <span className="truncate text-[10px] font-medium uppercase tracking-wider text-white/70">
                  {project.title.toLowerCase().replace(/\s+/g, "-")}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {project.subtitle}
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {project.description}
              </p>

              <div
                className="mt-4 flex flex-wrap gap-2"
                role="list"
                aria-label="Tech stack"
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    role="listitem"
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover CTA */}
              <div className="mt-auto pt-5 flex items-center gap-2 text-sm font-medium text-sky-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {project.linkType === "github" ? (
                  <>
                    <FiGithub className="h-4 w-4" aria-hidden />
                    <span>View on GitHub</span>
                  </>
                ) : (
                  <>
                    <FiExternalLink className="h-4 w-4" aria-hidden />
                    <span>View Live Site</span>
                  </>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Projects;
