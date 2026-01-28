import React, { useState, useEffect, useRef } from "react";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const EMAILJS_PUBLIC_KEY = "8l0iGZraB7AdoExXe";
const EMAILJS_SERVICE_ID = "service_3negmko";
const EMAILJS_TEMPLATE_ID = "template_r1ncgpr";

const Contact = () => {
  const formRef = useRef(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formMessageType, setFormMessageType] = useState(null); // "success" | "error"

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setFormMessage("");
    setFormMessageType(null);

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, e.target)
      .then(
        () => {
          setFormMessage("Thanks for reaching out! I'll get back to you soon.");
          setFormMessageType("success");
          setUserName("");
          setUserEmail("");
          setMessage("");
          formRef.current?.reset();
        },
        (err) => {
          setFormMessage("Failed to send message. Please try again.");
          setFormMessageType("error");
          console.error("EmailJS Error:", err);
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="mb-10 text-center" data-aos="fade-up">
        <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
          Let&apos;s build something together.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Whether you&apos;re looking for an intern, a junior developer, or
          someone to collaborate on a project, I&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.55fr_0.45fr] md:gap-8 lg:grid-cols-[0.6fr_0.4fr] lg:gap-10">
        {/* LEFT: Contact Form */}
        <form
          ref={formRef}
          id="contact-form"
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-[10px] transition-[border-color] duration-300 md:p-8 lg:p-10"
          data-aos="fade-up"
          aria-label="Contact form"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#60a5fa]">
              <FiMail className="h-5 w-5" aria-hidden />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Send me a message
            </h3>
          </div>

          <div className="space-y-5">
            <div className="form-group">
              <label
                htmlFor="user_name"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#94a3b8]"
              >
                NAME
              </label>
              <input
                type="text"
                id="user_name"
                name="user_name"
                placeholder="Your name"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/[0.05] px-4 py-3 text-base text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-slate-500 focus:border-[#8b5cf6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]"
                autoComplete="name"
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label
                htmlFor="user_email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#94a3b8]"
              >
                EMAIL
              </label>
              <input
                type="email"
                id="user_email"
                name="user_email"
                placeholder="you@example.com"
                required
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/[0.05] px-4 py-3 text-base text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-slate-500 focus:border-[#8b5cf6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]"
                autoComplete="email"
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#94a3b8]"
              >
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell me about the role, project, or idea..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px] w-full resize-y rounded-lg border border-white/20 bg-white/[0.05] px-4 py-3 text-base text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-slate-500 focus:border-[#8b5cf6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]"
                aria-required="true"
              />
            </div>
          </div>

          <button
            type="submit"
            id="submit-btn"
            disabled={sending}
            className="mt-6 flex items-center justify-center rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] px-8 py-3 text-base font-medium text-white shadow-lg transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 disabled:active:scale-100"
            aria-busy={sending}
            aria-live="polite"
          >
            {sending ? "Sending..." : "Send message"}
          </button>

          <div
            id="form-message"
            role="status"
            aria-live="polite"
            className="mt-4 min-h-[1.5rem] text-sm transition-opacity duration-300"
            style={{
              color:
                formMessageType === "success"
                  ? "#10b981"
                  : formMessageType === "error"
                    ? "#ef4444"
                    : "transparent",
            }}
          >
            {formMessage}
          </div>
        </form>

        {/* RIGHT: Contact Info */}
        <div
          className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 md:p-8 lg:h-fit lg:p-10"
          data-aos="fade-left"
          data-aos-delay="120"
        >
          <h3 className="text-lg font-semibold text-white">
            Prefer email or socials?
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
            You can also reach me directly through email or connect with me on
            GitHub and LinkedIn.
          </p>

          <div className="mt-6 space-y-5">
            <a
              href="mailto:theadc24@gmail.com"
              className="flex items-center gap-3 text-[#cbd5e1] transition-all duration-300 hover:text-white"
              aria-label="Email theadc24@gmail.com"
            >
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center text-[#60a5fa] transition-transform duration-300 hover:scale-105">
                <FiMail className="h-5 w-5" aria-hidden />
              </span>
              <span>theadc24@gmail.com</span>
            </a>

            <a
              href="https://github.com/jaywongay"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[#cbd5e1] transition-all duration-300 hover:text-white"
              aria-label="GitHub profile jaywongay"
            >
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center text-[#60a5fa] transition-transform duration-300 hover:scale-105">
                <FiGithub className="h-5 w-5" aria-hidden />
              </span>
              <span>github.com/jaywongay</span>
            </a>

            <a
              href="https://www.linkedin.com/in/althea-dela-cruz-6592a43a8/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[#cbd5e1] transition-all duration-300 hover:text-white"
              aria-label="LinkedIn profile Althea dela Cruz"
            >
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center text-[#60a5fa] transition-transform duration-300 hover:scale-105">
                <FiLinkedin className="h-5 w-5" aria-hidden />
              </span>
              <span>linkedin.com/in/althea-dela-cruz</span>
            </a>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#94a3b8]">
            I&apos;m currently open to internship and junior front‑end roles, as
            well as design‑focused collaborations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
