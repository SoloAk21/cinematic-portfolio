import { useEffect, useState } from "react";
import { socials } from "@/data/content";

const whatsapp = socials.find((s) => s.label === "WhatsApp")!;
const telegram = socials.find((s) => s.label === "Telegram")!;

/** Phones only: one-tap WhatsApp / Telegram once the visitor scrolls past the hero, hidden over the contact section. */
export default function QuickChat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const contact = document.getElementById("contact");
    let nearContact = false;
    const io = contact ? new IntersectionObserver(([e]) => { nearContact = e.isIntersecting; onScroll(); }, { rootMargin: "0px 0px -20% 0px" }) : null;
    function onScroll() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearContact);
    }
    if (contact && io) io.observe(contact);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <div className={`quick-chat fixed bottom-4 right-4 z-40 flex gap-2 md:hidden ${show ? "is-on" : ""}`}>
      <a href={telegram.url} target="_blank" rel="noopener noreferrer" aria-label="Message on Telegram" className="grid h-12 w-12 place-items-center rounded-full bg-[#2AABEE] text-white shadow-lg">
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z" /></svg>
      </a>
      <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="Message on WhatsApp" className="flex h-12 items-center gap-2 rounded-full bg-signal px-5 font-mono text-micro uppercase text-ink shadow-lg">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" /></svg>
        WhatsApp
      </a>
    </div>
  );
}
