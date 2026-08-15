"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart, Clock3, MapPin, Check, X } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  CONFIG — replace with your own Google Apps Script Web App URL             */
/*  (see README.md → "Connecting RSVP to Google Sheets")                      */
/* -------------------------------------------------------------------------- */
const GOOGLE_SHEET_ENDPOINT =
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Waters+Edge+Battaramulla";

/* -------------------------------------------------------------------------- */
/*  Watercolour-inspired lily spray, placed along the invitation margins.     */
/* -------------------------------------------------------------------------- */
function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M18 150 C 42 116, 51 77, 132 14" stroke="#788979" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 111 C 23 105, 16 91, 18 76 C 34 79, 44 91, 39 111 Z" fill="#B9C7B3" opacity=".9" />
      <path d="M66 83 C 56 67, 61 53, 75 45 C 82 61, 79 75, 66 83 Z" fill="#AEBEA8" opacity=".86" />
      <path d="M96 49 C 105 35, 122 30, 138 35 C 129 48, 113 53, 96 49 Z" fill="#C5D0BF" opacity=".9" />
      {[{ cx: 48, cy: 103, r: 14 }, { cx: 87, cy: 61, r: 16 }].map((b, i) => (
        <g key={i}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx={b.cx}
              cy={b.cy}
              rx={b.r}
              ry={b.r * 0.55}
              fill="#FFFDF7"
              stroke="#D5C9A5"
              strokeWidth=".5"
              opacity=".96"
              transform={`rotate(${deg} ${b.cx} ${b.cy})`}
            />
          ))}
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.22} fill="#B59A63" />
        </g>
      ))}
      <path d="M9 18 C 42 8, 77 11, 112 4" stroke="#B59A63" strokeWidth=".8" fill="none" opacity=".75" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Small line-drawn leaf divider between sections                            */
/* -------------------------------------------------------------------------- */
function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <span className="h-px w-10 bg-line/70" />
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
        <path
          d="M1 6 C 6 1, 12 1, 17 6 C 12 11, 6 11, 1 6 Z"
          stroke="#B59A63"
          strokeWidth="1"
        />
        <circle cx="9" cy="6" r="1.2" fill="#B59A63" />
      </svg>
      <span className="h-px w-10 bg-line/70" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Flat floral envelope cover                                                */
/* -------------------------------------------------------------------------- */
function Envelope({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 320);
  };

  return (
    <motion.div
      className="invitation-frame flex min-h-[100dvh] w-full items-center justify-center px-6"
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <button
        onClick={handleTap}
        aria-label="Open Navindi and Chalitha's wedding invitation"
        className="relative aspect-[5/4] w-full max-w-[28rem] overflow-hidden border border-line focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-4"
        style={{
          backgroundImage: "url('/images/floral-border.png.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        {/* Flat envelope seams — decorative only, with no 3D flap animation. */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 500 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 2 L250 225 L498 2" fill="none" stroke="#B59A63" strokeWidth="1.2" opacity=".78" />
          <path d="M2 398 L184 205 M498 398 L316 205" fill="none" stroke="#B59A63" strokeWidth="1.2" opacity=".58" />
        </svg>
        <div className="absolute inset-x-[18%] top-[29%] z-10 flex flex-col items-center justify-center bg-white/70 px-4 py-6 text-center">
          <p className="font-body text-[10px] uppercase tracking-[0.34em] text-sage-dark">
            A special invitation
          </p>
          <p className="mt-3 font-script text-4xl leading-none text-sage-dark sm:text-5xl">
            Navindi <span className="font-serif text-xl text-line">&amp;</span> Chalitha
          </p>
          <span className="mt-6 border border-line px-5 py-2 font-body text-[10px] uppercase tracking-[0.28em] text-sage-dark">
            {opening ? "Opening" : "Open invitation"}
          </span>
        </div>
      </button>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Highlighted detail row (date / time / venue)                              */
/* -------------------------------------------------------------------------- */
function DetailRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-center gap-3 border-b border-sage-soft px-4 py-3 ${
        href ? "cursor-pointer" : ""
      }`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sage/50 text-sage-dark">
        {icon}
      </span>
      <span className="text-left">
          <span className="block font-body text-[10px] uppercase tracking-[0.25em] text-sage-dark/80">
          {label}
        </span>
        <span className="block font-serif text-lg leading-tight text-ink">
          {value}
        </span>
      </span>
      {href && (
        <span className="ml-auto font-body text-[10px] uppercase tracking-widest text-sage-dark/70">
          View map →
        </span>
      )}
    </Wrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*  RSVP form — writes accept / decline responses to a Google Sheet           */
/* -------------------------------------------------------------------------- */
function RsvpSection() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [choice, setChoice] = useState<"accepted" | "declined" | null>(null);

  async function submitRsvp(response: "accepted" | "declined") {
    if (!name.trim()) {
      setStatus("error");
      return;
    }
    setChoice(response);
    setStatus("sending");

    try {
      if (GOOGLE_SHEET_ENDPOINT) {
        await fetch(GOOGLE_SHEET_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({
            name: name.trim(),
            status: response,
            timestamp: new Date().toISOString(),
          }),
        });
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="border border-sage/50 bg-canvas p-5">
      <p className="text-center font-serif text-xl font-medium text-sage-dark">
        RSVP by 18th April
      </p>
      <div className="section-rule my-3" />

      <p className="text-center font-body text-sm text-ink/80">
        Akalanka&nbsp;·&nbsp;
        <a href="tel:0716753534" className="underline decoration-line underline-offset-2">
          0716 753 534
        </a>
      </p>
      <p className="text-center font-body text-sm text-ink/80">
        Shani&nbsp;·&nbsp;
        <a href="tel:0762431721" className="underline decoration-line underline-offset-2">
          0762 431 721
        </a>
      </p>

      {status === "sent" ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center font-serif text-lg text-sage-dark"
        >
          {choice === "accepted"
            ? `Thank you, ${name} — we can't wait to celebrate with you! 🤍`
            : `Thank you, ${name} — you'll be in our hearts on the day. 🤍`}
        </motion.p>
      ) : (
        <div className="mt-4 space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Your full name"
            className="w-full border border-sage/50 bg-white px-4 py-2.5 text-center font-body text-ink placeholder:text-ink/40 focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
          />
          {status === "error" && !name.trim() && (
            <p className="text-center font-body text-xs text-red-800/70">
              Please enter your name to respond.
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => submitRsvp("accepted")}
              disabled={status === "sending"}
              className="flex flex-1 items-center justify-center gap-1.5 bg-sage-dark px-4 py-2.5 font-body text-sm font-medium tracking-wide text-white disabled:opacity-60"
            >
              <Check size={16} />
              {status === "sending" && choice === "accepted" ? "Sending…" : "Accept"}
            </button>
            <button
              onClick={() => submitRsvp("declined")}
              disabled={status === "sending"}
              className="flex flex-1 items-center justify-center gap-1.5 border border-sage px-4 py-2.5 font-body text-sm font-medium tracking-wide text-sage-dark disabled:opacity-60"
            >
              <X size={16} />
              {status === "sending" && choice === "declined" ? "Sending…" : "Decline"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Artistic (non-grid) photo collage                                         */
/* -------------------------------------------------------------------------- */
function PhotoCollage() {
  return (
    <div className="relative mx-auto h-72 w-full max-w-xs sm:h-80">
      {/* large faded black & white background photo */}
      <div className="absolute inset-x-2 top-0 h-56 overflow-hidden border border-sage-soft sm:h-64">
        <img
          src="/images/photo-1.jpg"
          alt="Navindi and Chalitha, pre-wedding portrait"
          className="h-full w-full object-cover grayscale contrast-110"
          style={{ opacity: 0.55 }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-sage-soft/10" />
      </div>

      {/* two smaller overlapping color photos */}
      <div className="absolute -bottom-2 left-0 h-36 w-28 rotate-[-6deg] overflow-hidden border-4 border-white sm:h-40 sm:w-32">
        <img
          src="/images/photo-2.jpg"
          alt="Navindi and Chalitha"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="absolute -bottom-6 right-0 h-40 w-32 rotate-[5deg] overflow-hidden border-4 border-white sm:h-44 sm:w-36">
        <img
          src="/images/photo-3.jpg"
          alt="Navindi and Chalitha"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Full invitation card                                                      */
/* -------------------------------------------------------------------------- */
function InvitationCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="invitation-frame relative mx-auto w-full max-w-md overflow-hidden border border-line bg-canvas p-5 sm:p-6"
      style={{
        backgroundImage: "url('/images/floral-border.png.png')",
        backgroundPosition: "center",
        backgroundSize: "100% 100%",
      }}
    >
      <div className="relative space-y-6 border border-white/80 bg-white/95 px-7 py-12 sm:px-10 sm:py-14">
        {/* Heading */}
        <div className="text-center">
          <p className="font-body text-[11px] uppercase tracking-[0.4em] text-sage-dark/80">
            Save the Date
          </p>
          <h1 className="mt-2 font-serif text-2xl font-medium tracking-wide text-ink sm:text-3xl">
            Wedding Invitation
          </h1>
        </div>

        <Divider />

        <p className="text-center font-serif text-[15px] leading-relaxed text-ink/90 sm:text-base">
          Together with their families, request the pleasure of your presence
          to celebrate the marriage of their beloved children
        </p>

        {/* Couple names */}
        <div className="py-2 text-center">
          <p className="font-script text-5xl leading-tight text-sage-dark sm:text-6xl">
            Navindi
          </p>
          <p className="mt-1 font-serif text-xl text-line">&amp;</p>
          <p className="font-script text-5xl leading-tight text-sage-dark sm:text-6xl">
            Chalitha
          </p>
        </div>

        <Divider />

        {/* Details */}
        <div className="space-y-3">
          <DetailRow icon={<CalendarHeart size={17} />} label="Date" value="18th May 2026" />
          <DetailRow icon={<Clock3 size={17} />} label="Time" value="From 10:00 AM onwards" />
          <DetailRow
            icon={<MapPin size={17} />}
            label="Venue"
            value="Waters Edge, Battaramulla"
            href={MAPS_URL}
          />
        </div>

        <Divider />

        {/* Parents */}
        <div className="text-center font-serif text-[15px] leading-loose text-ink/90">
          <p>Mr &amp; Mrs Ekanayake</p>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-sage-dark/70">
            together with
          </p>
          <p>Mr &amp; Mrs Silva</p>
        </div>

        <Divider />

        <PhotoCollage />

        <Divider />

        <RsvpSection />

        <Divider />

        <div className="text-center">
          <p className="font-body text-[11px] uppercase tracking-[0.35em] text-sage-dark/70">
            Save the Date
          </p>
          <p className="mt-1 font-serif text-lg text-ink">18th May 2026</p>
        </div>

        <p className="pt-2 text-center font-script text-2xl text-sage-dark/90">
          Two hearts, one love, one lifetime together
        </p>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */
export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="invitation-frame min-h-[100dvh] w-full">
      <AnimatePresence mode="wait">
        {!opened ? (
          <Envelope key="envelope" onOpen={() => setOpened(true)} />
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex min-h-[100dvh] w-full items-center justify-center px-4 py-10 sm:py-16"
            style={{
              backgroundImage: "url('/images/floral-border.png.png')",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <InvitationCard />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
