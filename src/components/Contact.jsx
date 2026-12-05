import { useState } from "react";
import { profile } from "../constants";
import Corners from "./Corners";
import { Copy, Check, Download, GitHub, LinkedIn, Arrow } from "./Icons";

const { VITE_EMAILJS_SERVICE_ID: SID, VITE_EMAILJS_TEMPLATE_ID: TID, VITE_EMAILJS_PUBLIC_KEY: KEY } = import.meta.env;
const emailjsReady = Boolean(SID && TID && KEY);

const field =
  "w-full border-0 border-b-2 border-ink bg-transparent px-0 py-3 text-[17px] text-ink placeholder:text-ink/60 focus:border-ink focus:outline-none focus-visible:bg-ink/[0.06]";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!emailjsReady) {
      // ponytail: no EmailJS keys -> hand the message to the visitor's mail app
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${form.name}`)}&body=${encodeURIComponent(
        `${form.message}\n\n${form.name} (${form.email})`
      )}`;
      return;
    }
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(SID, TID, { from_name: form.name, from_email: form.email, reply_to: form.email, message: form.message, to_name: profile.name }, { publicKey: KEY });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" data-run className="relative z-10 overflow-hidden lg:grid lg:grid-cols-12">
      <div className="lg:col-span-7 lg:bg-signal">
        <div className="bg-signal px-6 pb-14 pt-24 sm:px-10 lg:pb-0 lg:pl-[176px] lg:pr-16 lg:pt-32">
        <h2 className="display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92]">Let’s work together</h2>
        <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed">
          Open to research collaborations, internships at AI labs, and engineering roles where safety matters.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a href={`mailto:${profile.email}`} className="text-[clamp(1.3rem,2.6vw,2rem)] font-extrabold tracking-tight [font-stretch:112%] link-rule">
            {profile.email}
          </a>
          <button type="button" onClick={copy} className="btn-icon h-10 w-auto gap-2 px-3 text-[14px] font-semibold" aria-live="polite">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 lg:pb-0">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary"><LinkedIn /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary"><GitHub /> GitHub</a>
          <a href={profile.cv} download className="btn-secondary"><Download /> CV</a>
        </div>

        </div>

        {/* phones: observation window between the contacts and the form */}
        <div id="bay-contact" data-run data-bay-window className="relative h-[42svh] border-y-2 border-ink lg:hidden">
          <Corners inset="inset-4" />
          <p className="absolute bottom-8 left-10 bg-ground px-2 py-1 text-[12px] font-semibold uppercase tracking-[0.08em]">Specimen reassembled</p>
        </div>

        <div className="bg-signal px-6 pb-24 pt-14 sm:px-10 lg:pl-[176px] lg:pr-16 lg:pb-32 lg:pt-0">
        <form onSubmit={submit} className="grid max-w-[640px] gap-7 lg:mt-16">
          <div className="grid gap-7 sm:grid-cols-2">
            <label className="block">
              <span className="text-[14px] font-semibold">Your name</span>
              <input name="name" required autoComplete="name" value={form.name} onChange={change} className={field} />
            </label>
            <label className="block">
              <span className="text-[14px] font-semibold">Your email</span>
              <input name="email" type="email" required autoComplete="email" value={form.email} onChange={change} className={field} />
            </label>
          </div>
          <label className="block">
            <span className="text-[14px] font-semibold">Message</span>
            <textarea name="message" rows={4} required value={form.message} onChange={change} placeholder="What would you like to work on?" className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
              <Arrow /> {status === "sending" ? "Sending…" : emailjsReady ? "Send message" : "Write in your email app"}
            </button>
            <p role="status" className="text-[15px] font-medium">
              {status === "sent" && "Sent. I’ll reply within a few days."}
              {status === "error" && (
                <>Couldn’t send. Email me directly at <a className="link-rule font-semibold" href={`mailto:${profile.email}`}>{profile.email}</a>.</>
              )}
            </p>
          </div>
        </form>
        </div>
      </div>

      {/* observation window: the specimen, reassembled */}
      <div className="relative hidden overflow-hidden lg:col-span-5 lg:block">
        <div data-bay-window className="hole absolute inset-10 border-2 border-ink [--hole:var(--color-signal)]">
          <Corners inset="inset-4" />
          <p className="absolute bottom-6 left-6 text-[12px] font-semibold uppercase tracking-[0.08em]">Specimen reassembled</p>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink bg-signal px-6 py-6 text-[14px] sm:px-10 lg:col-span-12 lg:pl-[176px] lg:pr-16">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p className="text-ink">Built with React Three Fiber. The test bay renders live in your browser.</p>
      </footer>
    </section>
  );
};
export default Contact;
