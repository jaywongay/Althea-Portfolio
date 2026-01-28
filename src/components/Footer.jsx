import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <p>
          Designed &amp; built by{" "}
          <span className="font-medium text-slate-300">Your Name</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

