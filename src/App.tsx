import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { Check, MapPin, MessageCircle, Phone, Printer, X } from "lucide-react";
import { addJob, jobFromParam, jobMessage, jobsTotal, removeJob, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { photo, Pic, PhotoStrip, useFx, Words } from "./fx";
import { Band, Faq, Gallery, Steps } from "./sections";
import { href, page } from "./nav";
import { Marquee, Stats, useFlair } from "./flair";
import { JobForm, QuoteBuilder, rupees, STATS, WORDS, type Job, type Product } from "./extras";

import { PrintTable } from "./PrintTable";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question about a print job.`);
const NAV = [["Home", ""], ["Products", "products/"], ["About", "about/"], ["Gallery", "gallery/"], ["Contact", "contact/"]] as const;
const current = { home: "", main: "products/", about: "about/", gallery: "gallery/", contact: "contact/" }[page];
const extras = { minJob: PLACE.minJob, designFee: PLACE.designFee };
const tile = ([a, b]: string[]) => ({ "--a": a, "--b": b }) as CSSProperties;
const startJobs = (): Job[] => {
  const j = jobFromParam(PLACE.products, new URLSearchParams(location.search).get("add"), extras);
  return j ? [j] : [];
};

function Card({ product, onAdd }: { product: Product; onAdd: (job: Job) => void }) {
  return (
    <article id={product.id} data-reveal data-tilt className="scroll-mt-24 overflow-hidden rounded-lg border border-line bg-white">
      <div className="sheet relative aspect-[16/7]" style={tile(product.colors)} aria-hidden />
      <div className="grid gap-3 p-4 sm:p-5">
        <div>
          <h2 className="font-display text-2xl font-bold leading-tight">{product.name}</h2>
          <p className="text-muted">{product.text}</p>
        </div>
        <JobForm product={product} action={(job) => <button type="button" className="btn btn-solid" onClick={() => onAdd(job)}>Add to my job list</button>} />
      </div>
    </article>
  );
}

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
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PLACE.products.map((p) => (
                  <li key={p.id} data-reveal data-tilt className="overflow-hidden rounded-lg border border-line bg-white">
                    <a href={href(`products/#${p.id}`)} className="block">
                      <div className="sheet relative aspect-[16/8]" style={tile(p.colors)} aria-hidden />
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
            <section className="wrap py-12">
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {PLACE.products.map((p) => <Card key={p.id} product={p} onAdd={(job) => setJobs((j) => addJob(j, job) as Job[])} />)}
              </div>
            </section>

            <section id="jobs" className="wrap scroll-mt-20 pb-14">
              <form onSubmit={send} className="mx-auto grid max-w-xl gap-4 rounded-lg border border-line bg-white p-5 sm:p-6">
                <h2 className="font-display text-3xl font-bold">Your job list</h2>
                {jobs.length === 0 ? (
                  <p className="text-muted">Empty. Set up a product above and add it.</p>
                ) : (
                  <ul className="grid gap-3">
                    {jobs.map((j, i) => (
                      <li key={`${j.id}-${i}`} className="flex items-start gap-2 border-b border-line pb-3">
                        <span className="min-w-0 flex-1 font-bold">{j.name}
                          <span className="block text-sm font-normal text-muted">{j.size}, {j.paper}, {j.both ? "both sides" : "one side"}, {j.qty.toLocaleString("en-IN")} pieces{j.design ? ", we design it" : ""}</span>
                        </span>
                        <span className="font-bold tabular-nums">{rupees(j.price)}</span>
                        <button type="button" className="btn size-11 p-0" aria-label={`Remove ${j.name} ${j.size}`} onClick={() => setJobs((x) => removeJob(x, i) as Job[])}><X size={16} aria-hidden /></button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="flex justify-between text-xl font-bold" aria-live="polite"><span>Guide total</span><span>{rupees(jobsTotal(jobs))}</span></p>
                <label className="label">Your name<input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" /></label>
                <button type="submit" className="btn btn-solid disabled:cursor-default disabled:opacity-50" disabled={!jobs.length}><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
                <p className="text-sm text-muted">Guide prices only; the shop confirms the final price. Send your design file on WhatsApp. No online payment. This website stores nothing.</p>
              </form>
            </section>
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
