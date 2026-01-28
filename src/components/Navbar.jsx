import React, { useState, useEffect } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition ${
        isScrolled
          ? "bg-[#0a192f]/95 backdrop-blur-md border-b border-slate-800/80"
          : "bg-[#0a192f]/80"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-center px-4 py-3 lg:py-4">
        <div className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="nav-link"
              onClick={() => handleScrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 p-2 text-slate-200 hover:border-primary hover:text-primary lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-4 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
          </div>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 pb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="nav-link py-2 text-left"
                onClick={() => handleScrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

