import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { Check, MapPin, MessageCircle, Phone, Printer } from "lucide-react";
import { jobFromParam, jobMessage, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { photo, Pic, PhotoStrip, useFx, Words } from "./fx";
import { Band, Faq, Gallery, Steps } from "./sections";
import { href, page } from "./nav";
import { Marquee, Stats, useFlair } from "./flair";
import { QuoteBuilder, rupees, STATS, WORDS, type Job } from "./extras";

import { ProductsPage } from "./Products";
import { PrintTable } from "./PrintTable";
import { ProductArt } from "./ProductArt";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question about a print job.`);
const NAV = [["Home", ""], ["Products", "products/"], ["About", "about/"], ["Gallery", "gallery/"], ["Contact", "contact/"]] as const;
const current = { home: "", main: "products/", about: "about/", gallery: "gallery/", contact: "contact/" }[page];
const extras = { minJob: PLACE.minJob, designFee: PLACE.designFee };
const startJobs = (): Job[] => {
  const j = jobFromParam(PLACE.products, new URLSearchParams(location.search).get("add"), extras);
  return j ? [j] : [];
};

export default function App() {
  useFx();
  useFlair();
  const [jobs, setJobs] = useState<Job[]>(startJobs);
  const count = jobs.length;

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name"));
    if (jobs.length) window.open(whatsappUrl(PLACE.phone, jobMessage(PLACE.name, jobs, name)), "_blank", "noopener");
  };

  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  const listLink = page === "main" ? "#jobs" : href("products/#jobs");
  const Head = ({ title, text, image }: { title: string; text: string; image: string }) => (
    <section className="hero-photo flex min-h-[34svh] items-center bg-ink py-12 text-white [--shade:linear-gradient(90deg,var(--color-ink)_20%,color-mix(in_oklab,var(--color-ink)_65%,transparent)_70%,color-mix(in_oklab,var(--color-ink)_40%,transparent))]">
      <img src={photo(image)} alt="" fetchPriority="high" />
      <div className="wrap relative">
        <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl"><Words text={title} /></h1>
        <p className="mt-3 max-w-xl text-lg text-white/85">{text}</p>
      </div>
    </section>
  );

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-page">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href={href("")} className="inline-flex items-center gap-2 font-display text-2xl font-bold text-ink"><span className="cmyk" aria-hidden><i /><i /><i /><i /></span>{PLACE.name}</a>
          <nav aria-label="Pages" className="hidden gap-6 font-bold md:flex">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
          </nav>
          <a className="btn" href={listLink}><Printer size={18} aria-hidden />{page === "main" ? `Job list (${count})` : "Get a price"}</a>
        </div>
        <nav aria-label="Pages (phone)" className="wrap flex gap-5 overflow-x-auto pb-2 text-sm font-bold whitespace-nowrap md:hidden">
          {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
        </nav>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero-photo flex min-h-[70svh] items-center bg-ink py-14 text-white [--shade:linear-gradient(90deg,var(--color-ink)_20%,color-mix(in_oklab,var(--color-ink)_65%,transparent)_70%,color-mix(in_oklab,var(--color-ink)_40%,transparent))]">
              <img src={photo("hero")} alt="" fetchPriority="high" onError={(e) => e.currentTarget.remove()} />
              <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="font-bold uppercase tracking-[0.25em] text-sun">{PLACE.tagline}</p>
                  <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight md:text-7xl lg:text-6xl 2xl:text-7xl"><Words text="Print it. Fold it." /> <em className="block text-sun"><Words text="Stick it." from={4} /></em></h1>
                  <p className="mt-5 max-w-lg text-lg text-white/80">Pamphlets, brochures, stickers, cards and banners. Set it up, see the price and send it on WhatsApp.</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a className="btn border-sun bg-sun text-ink" href="#price">Get a price</a>
                    <a className="btn border-white/60 text-white" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />Send your file<span className="sr-only"> on WhatsApp (opens in a new tab)</span></a>
                  </div>
                  <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-white/80">
                    {["See a guide price first", "Proof before printing", "No online payment"].map((t) => <li key={t} className="flex items-center gap-2"><Check size={16} className="text-sun" aria-hidden />{t}</li>)}
                  </ul>
                </div>
                <PrintTable />
              </div>
            </section>

            <div className="py-4"><PhotoStrip names={["s1", "s2", "s3", "s4", "s5", "s6"]} /></div>

            <section className="wrap py-14">
              <h2 className="title" data-reveal>What we print</h2>
              <ul className="print-list mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PLACE.products.map((p) => (
                  <li key={p.id} data-reveal data-tilt className="overflow-hidden rounded-lg border border-line bg-white">
                    <a href={href(`products/#${p.id}`)} className="block">
                      <ProductArt product={p} />
                      <div className="p-4">
                        <p className="font-display text-xl font-bold">{p.name}</p>
                        <p className="text-muted">{p.text}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <Stats items={STATS} />
            <div id="price"><QuoteBuilder /></div>
            <Marquee words={WORDS} />

            <Steps title="How a print job works" steps={[["Send the details", "Choose the product, size and paper, then send it on WhatsApp with your file."], ["Check the proof", "The shop sends a proof so you can check spelling and colour before printing."], ["Collect it", "Most small jobs are ready the same or next day. Collect or ask about delivery."]]} />
            <Band image="hero" title="Need it printed this week?"><a href="#price">Get a price</a></Band>
          </>
        )}

        {page === "main" && (
          <>
            <Head title="What we print" text="Set it up, see the guide price and add it to your job list." image="s2" />
            <ProductsPage jobs={jobs} setJobs={setJobs} send={send} />
          </>
        )}

        {page === "about" && (
          <>
            <Head title="About the shop" text="Clean prints, quick proofs." image="s3" />
            <section className="wrap grid items-center gap-10 py-14 lg:grid-cols-2">
              <div data-reveal>
                <h2 className="title">Print that does the job</h2>
                <p className="mt-4 text-lg text-muted">Chhapai is a digital print shop for pamphlets, brochures, stickers, visiting cards, posters, banners and everyday stationery. Small runs are welcome, so you can print 50 cards or 5,000 flyers. We check every file, send you a proof before printing and cut and fold the job so it is ready to hand out. If you do not have a design, we can make one.</p>
              </div>
              <Pic name="s4" alt="" className="zoom aspect-[4/3] rounded-lg" />
            </section>
            <Faq items={[["What files can I send?", "PDF is best. We also take CDR, PSD, AI, PNG and JPG. High-resolution files print sharper."], ["Can you design it for me?", `Yes. Tick "Please design it for me" and the shop adds a flat design fee of ${rupees(PLACE.designFee)} per job.`], ["Will I see a proof first?", "Yes. The shop sends a proof on WhatsApp. Printing starts after you approve it."], ["How long does it take?", "Most small jobs are ready the same or next day. Large runs and banners take a little longer. The shop tells you when you send the job."], ["Do you deliver?", "Ask on WhatsApp. Local delivery can usually be arranged."], ["Is the price final?", "The price on this site is a guide. The shop confirms the final price after seeing your file."]]} />
          </>
        )}

        {page === "gallery" && (
          <>
            <Head title="Gallery" text="A look at the press and the paper." image="s6" />
            <Gallery names={["hero", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"]} />
          </>
        )}

        {page === "contact" && (
          <>
            <Head title="Contact" text="Visit the shop or send your file on WhatsApp." image="s5" />
            <section className="wrap grid gap-8 py-14 md:grid-cols-3">
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Hours</h2>
                <p className="mt-2 text-lg">{PLACE.hoursText}</p>
              </div>
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Shop</h2>
                <p className="mt-2 text-lg text-muted">{PLACE.address}</p>
                <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
              </div>
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Send your file</h2>
                <p className="mt-2 text-lg text-muted">Designs, sizes, paper choices or a rush job.</p>
                <a className="btn btn-solid mt-4" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
              </div>
            </section>
            <Band image="hero" title="Need it printed this week?"><a href={href("products/")}>See what we print</a></Band>
          </>
        )}
      </main>

      <footer className="bg-ink pb-24 pt-8 text-sm text-white/80 md:pb-8">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold text-white">{PLACE.name}</p>
            <p>{PLACE.tagline}</p>
            <p className="mt-2">{PLACE.hoursText}</p>
          </div>
          <nav aria-label="Footer pages" className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} className="hover:underline">{label}</a>)}
          </nav>
          <p className="md:text-right">Website by <a className="font-bold text-sun underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a></p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-10 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-solid flex-1" href={listLink}>{page === "main" ? `Job list (${count})` : "Get a price"}</a>
      </nav>
    </>
  );
}
