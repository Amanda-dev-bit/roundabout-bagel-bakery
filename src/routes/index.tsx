import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import salmon from "../assets/salmon.jpg";
import tray from "../assets/tray.jpg";
import bag from "../assets/bag.jpg";
import pastrami from "../assets/pastrami.jpg";
import breakfast from "../assets/breakfast.jpg";

const TITLE = "Roundabout Bagels, Satellite Town Lagos";
const DESC = "Six hundred hand rolled, malt boiled bagels every morning from a tiny bakery in Satellite Town, Lagos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ORDER = "#order";
const DOZEN = "#order";
const NAV = [["Bagels", "#bagels"], ["Sandwiches", "#sandwiches"], ["Schmears", "#schmears"], ["Order", "#order"], ["Visit", "#visit"]] as const;

const BAGELS = [
  ["Plain", "The classic. Good with anything, better with butter."],
  ["Sesame", "Toasty seeds on both sides, not just the top."],
  ["Poppy", "Our oldest regular's favourite since 2019."],
  ["Everything", "Garlic, onion, sesame, poppy, salt. All of it."],
  ["Cinnamon raisin", "Sweet, soft and great toasted."],
  ["Rye and caraway", "Darker, sourer, made for pastrami."],
  ["Salt", "Coarse sea salt for the purists."],
  ["Jalapeño cheddar", "Weekends only, until they run out."],
] as const;
const SANDWICHES = [
  ["The Kelham", "Smoked salmon, cream cheese, capers, red onion, dill", "₦8,500"],
  ["Big Pastrami", "Hot pastrami, mustard, pickles on rye and caraway", "₦9,500"],
  ["Morning roll", "Folded egg, cheddar, hash brown, hot sauce", "₦7,000"],
  ["Green one", "Avocado, whipped feta, chilli, rocket", "₦7,500"],
] as const;
const SCHMEARS = [["Plain cream cheese", "₦1,000"], ["Spring onion", "₦1,200"], ["Honey walnut", "₦1,200"], ["Chilli and lime", "₦1,200"], ["Vegan chive", "₦1,200"], ["Salted butter", "₦500"]] as const;
const STEPS = [
  ["Rolled by hand", "Every bagel is rolled and joined by hand, then rests in the fridge overnight for a slow, sour rise."],
  ["Boiled in malt", "At five in the morning they go into a boiling barley malt bath for a minute. That is where the chew comes from."],
  ["Baked on boards", "Into a hot stone oven on wet cedar boards, flipped halfway, out when they crackle."],
] as const;

const wrap = "mx-auto max-w-[1200px] px-4 md:px-8";
const h2 = "font-display text-[clamp(40px,5.4vw,84px)] leading-none";

function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={`py-16 md:py-[104px] ${className ?? ""}`}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className={wrap}>{children}</div>
    </motion.section>
  );
}

function Sticker({ src, alt, rotate, className, variants, eager }: { src: string; alt: string; rotate: number; className?: string; variants?: Variants; eager?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      {...(variants ? { variants } : {})}
      style={{ rotate }}
      whileHover={reduce ? {} : { rotate: 0, y: -4, transition: { duration: 0.25 } }}
      className={`rounded-[20px] border-[3px] border-ink bg-cream p-1.5 shadow-hard ${className ?? ""}`}
    >
      <img src={src} alt={alt} width={1024} height={1024} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="aspect-square w-full rounded-[14px] object-cover" />
    </motion.div>
  );
}

const field =
  "w-full rounded-[14px] border-[3px] border-ink bg-cream px-4 py-3 text-[18px] text-ink placeholder:text-muted-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink";
const label = "block font-extrabold text-[14px] uppercase tracking-[0.06em]";

function OrderForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "");
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/public/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          email: text("email"),
          phone: text("phone"),
          order_details: text("order_details"),
          when_needed: text("when_needed"),
          company: text("company"),
        }),
      });
      const data = await res.json();
      if (!res.ok || data.ok !== true) {
        setError(typeof data.error === "string" ? data.error : "Please check the form and try again.");
        setState("idle");
        return;
      }
      setState("sent");
    } catch {
      setError("We could not reach the bakery just now. Please try again in a moment.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-[20px] border-[3px] border-ink bg-cream p-8 text-center shadow-hard">
        <h3 className="font-display text-[38px] leading-none">Order received</h3>
        <p className="mx-auto mt-5 max-w-[380px] text-muted-ink">
          It is with us. We will reply with a time and a total, usually the same day.
        </p>
        <a href="#bagels" className="sticker-btn mt-8 bg-ink text-cream">Back to the bagels</a>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[20px] border-[3px] border-ink bg-paper p-6 shadow-hard md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="order-name">Your name</label>
          <input className={`${field} mt-2`} id="order-name" name="name" required maxLength={80} autoComplete="name" placeholder="Amanda" />
        </div>
        <div>
          <label className={label} htmlFor="order-email">Email</label>
          <input className={`${field} mt-2`} id="order-email" name="email" type="email" required maxLength={160} autoComplete="email" placeholder="you@example.com" />
        </div>
        <div>
          <label className={label} htmlFor="order-phone">Phone, if you like</label>
          <input className={`${field} mt-2`} id="order-phone" name="phone" maxLength={40} autoComplete="tel" placeholder="07700 900000" />
        </div>
        <div>
          <label className={label} htmlFor="order-when">When you need it</label>
          <input className={`${field} mt-2`} id="order-when" name="when_needed" maxLength={120} placeholder="Friday, before nine" />
        </div>
      </div>
      <div className="mt-5">
        <label className={label} htmlFor="order-details">What you would like</label>
        <textarea
          className={`${field} mt-2 min-h-[130px] resize-y`}
          id="order-details"
          name="order_details"
          required
          maxLength={2000}
          placeholder="A dozen plain, six sesame and four pots of cream cheese. Two need to be vegan."
        />
      </div>
      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="order-company">Company</label>
        <input id="order-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <p role="alert" className="mt-5 rounded-[14px] border-[3px] border-ink bg-cream px-4 py-3 font-extrabold">
          {error}
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="sticker-btn mt-6 w-full bg-ink text-cream disabled:opacity-60">
        {state === "sending" ? "Sending" : "Send my order"}
      </button>
      <p className="mt-4 text-[15px] text-muted-ink">
        We only use these details to make your bagels and to reply. Nothing goes on a list.
      </p>
    </form>
  );
}

function Index() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  // The floating button would sit on top of the order form, so it steps aside there.
  const [atOrder, setAtOrder] = useState(false);
  useEffect(() => {
    const el = document.getElementById("order");
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setAtOrder(entries.some((e) => e.isIntersecting)),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const land: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, scale: 1.2 }, show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 14 } } };

  return (
    <div className="bg-paper text-ink">
      <header className="sticky top-0 z-30 bg-paper">
        <div className={`${wrap} flex h-20 items-center justify-between gap-4`}>
          <a href="#top" className="font-display text-[30px]">Roundabout</a>
          <nav className="hidden gap-5 font-extrabold md:flex lg:gap-8">
            {NAV.map(([l, h]) => <a key={h} href={h} className="hover:underline underline-offset-4">{l}</a>)}
          </nav>
          <a href={ORDER} className="sticker-btn hidden whitespace-nowrap bg-cream !px-4 !py-2 !text-base md:inline-flex">
            <span className="lg:hidden">Order</span>
            <span className="hidden lg:inline">Order for the office</span>
          </a>
          <button onClick={() => setOpen(true)} className="sticker-btn bg-cream !px-4 !py-2 !text-base md:hidden">Menu</button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper p-4">
          <div className="flex h-16 items-center justify-between">
            <span className="font-display text-[30px]">Roundabout</span>
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="sticker-btn bg-cream !p-2"><X /></button>
          </div>
          <nav className="mt-10 flex flex-col gap-4">
            {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="font-display text-[44px] leading-tight">{l}</a>)}
          </nav>
        </div>
      )}

      <main id="top">
        <section className="flex min-h-[clamp(620px,86vh,920px)] items-center py-12">
          <div className="mx-auto w-full max-w-[920px] px-4 text-center">
            <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="label-sticker -rotate-4">Hand rolled in Lagos</span>
              <h1 className="mt-6 font-display text-[clamp(52px,15vw,84px)] leading-[0.92] md:text-[clamp(60px,10vw,168px)]">
                Boiled, baked<br />and gone<br />by two.
              </h1>
              <p className="mx-auto mt-6 max-w-[560px] text-muted-ink">Six hundred bagels every morning from a tiny bakery in Satellite Town, Lagos. Chewy inside, shiny outside, the way a bagel should be.</p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="#bagels" className="sticker-btn bg-cream">See the bagels</a>
                <a href={ORDER} className="sticker-btn bg-ink text-cream">Order for the office</a>
              </div>
            </motion.div>
            <motion.div
              className="relative mx-auto mt-14 flex max-w-[760px] flex-col items-center md:flex-row md:justify-center"
              initial="hidden" animate="show"
              variants={{ show: { transition: { delayChildren: reduce ? 0 : 0.5, staggerChildren: 0.08 } } }}
            >
              <Sticker eager variants={land} src={salmon} alt="Sesame bagel with cream cheese and smoked salmon" rotate={-6} className="z-0 w-[70%] md:w-[32%] md:-mr-6" />
              <Sticker eager variants={land} src={tray} alt="Tray of glossy everything bagels" rotate={3} className="z-10 -mt-16 w-[70%] md:mt-0 md:w-[40%]" />
              <Sticker eager variants={land} src={bag} alt="Hand holding a paper bag of bagels" rotate={-2} className="z-0 -mt-16 w-[70%] md:mt-0 md:w-[32%] md:-ml-6" />
            </motion.div>
          </div>
        </section>

        <Section className="bg-cream">
          <h2 className={h2}>How a bagel happens</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <div key={t}>
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-ink font-display text-5xl text-paper">{i + 1}</div>
                <h3 className="mt-5 text-[21px] font-extrabold">{t}</h3>
                <p className="mt-2 text-muted-ink">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="bagels">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>The bagels</h2>
            <span className="label-sticker rotate-2">₦1,500 each, ₦8,000 for six</span>
          </div>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {BAGELS.map(([n, d]) => (
              <li key={n} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b-[3px] border-ink py-5">
                <div className="min-w-0">
                  <h3 className="text-[21px] font-extrabold">{n}</h3>
                  <p className="text-muted-ink">{d}</p>
                </div>
                <div className="text-right font-extrabold tabular-nums">₦1,500<br /><span className="text-sm">₦8,000 for six</span></div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="sandwiches" className="bg-cream">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <div className="relative mx-auto h-[380px] w-full max-w-[480px] md:h-[460px]">
              <Sticker src={pastrami} alt="Pastrami bagel with mustard and pickles" rotate={-5} className="absolute left-0 top-0 w-[62%]" />
              <Sticker src={breakfast} alt="Breakfast bagel with egg, cheese and hash brown" rotate={4} className="absolute bottom-0 right-0 z-10 w-[62%]" />
            </div>
            <div>
              <h2 className={h2}>Sandwiches</h2>
              <ul className="mt-8">
                {SANDWICHES.map(([n, f, p]) => (
                  <li key={n} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b-[3px] border-ink py-5">
                    <div className="min-w-0"><h3 className="text-[21px] font-extrabold">{n}</h3><p className="text-muted-ink">{f}</p></div>
                    <span className="font-extrabold tabular-nums">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="schmears" className="bg-ink text-cream">
          <h2 className={`${h2} text-paper`}>Schmears</h2>
          <p className="mt-10 text-[26px] font-extrabold leading-snug md:text-[32px]">
            {SCHMEARS.map(([n, p], i) => (
              <span key={n}>
                <span className="whitespace-nowrap">{n} <span className="text-base font-semibold tabular-nums">{p}</span></span>
                {i < SCHMEARS.length - 1 && <span className="mx-3 text-paper" aria-hidden>●</span>}{" "}
              </span>
            ))}
          </p>
        </Section>

        <Section className="text-center">
          <div className="py-12">
            <h2 className="font-display text-[clamp(52px,15vw,84px)] leading-[0.92] md:text-[clamp(60px,10vw,168px)]">Buy twelve, get thirteen.</h2>
            <p className="mx-auto mt-6 max-w-[560px] text-muted-ink">Office mornings, birthdays, hangovers. Order a dozen the day before and the thirteenth one is on us.</p>
            <a href={DOZEN} className="sticker-btn mt-8 bg-ink text-cream">Order a dozen</a>
          </div>
        </Section>

        <Section id="order" className="bg-sesame">
          <div className="grid items-start gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
            <div>
              <span className="label-sticker -rotate-2">No phone tag needed</span>
              <h2 className={`${h2} mt-6`}>Send your order</h2>
              <p className="mt-6 max-w-[420px] text-muted-ink">
                Tell us what you need and when. It lands with us the moment you press send, and we reply with a time and a total.
              </p>
              <p className="mt-4 max-w-[420px] text-muted-ink">
                Office mornings, birthdays and hangovers all welcome. Order a dozen the day before and the thirteenth one is on us.
              </p>
            </div>
            <OrderForm />
          </div>
        </Section>

        <Section id="visit" className="bg-cream pb-32 md:pb-[104px]">
          <h2 className={h2}>Visit</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            <div>
              <h3 className="text-[21px] font-extrabold">Find us</h3>
              <p className="mt-2 text-muted-ink">Roundabout Bagels<br />11 Diamond Estate<br />Satellite Town, Abule Ado<br />Lagos, Nigeria</p>
            </div>
            <div>
              <span className="label-sticker -rotate-2">Sold out usually by 2</span>
              <table className="mt-4 w-full tabular-nums">
                <tbody>
                  {[["Tue to Fri", "07:30 to 14:00"], ["Sat and Sun", "08:00 to 14:00"], ["Mon", "Closed, we are asleep"]].map(([d, h]) => (
                    <tr key={d} className="border-b-[3px] border-ink"><th className="py-2 pr-4 text-left font-extrabold">{d}</th><td className="py-2 text-right">{h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h3 className="text-[21px] font-extrabold">The morning queue</h3>
              <p className="mt-2 text-muted-ink">The queue on Saturday looks long but moves fast. Pre ordered dozens skip it.</p>
            </div>
          </div>
        </Section>
      </main>

      <footer className="overflow-hidden bg-ink pt-12 pb-24 text-cream md:pb-12">
        <div className={`${wrap} flex flex-wrap gap-6 font-extrabold`}>
          {["Instagram", "Email", "Wholesale", "Jobs"].map((l) => (
            <a key={l} href={l === "Instagram" ? "https://instagram.com" : "mailto:chukwujekwuamanda10@gmail.com"} className="hover:underline underline-offset-4">{l}</a>
          ))}
        </div>
        <div className="-mb-[0.18em] mt-6 select-none whitespace-nowrap text-center font-display text-[19vw] leading-[0.9] text-paper" aria-hidden>Roundabout</div>
      </footer>

      {!atOrder && (
        <a href={ORDER} className="sticker-btn fixed inset-x-4 z-40 bg-cream md:hidden" style={{ bottom: "calc(16px + env(safe-area-inset-bottom))" }}>Order for the office</a>
      )}
    </div>
  );
}
