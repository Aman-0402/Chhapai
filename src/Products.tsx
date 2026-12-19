import { useEffect, useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { Check, ChevronDown, MessageCircle, Plus, X } from "lucide-react";
import { addJob, jobsTotal, quote, removeJob } from "./logic.js";
import { JobForm, rupees, type Job, type Product } from "./extras";
import { ProductArt } from "./ProductArt";
import { PLACE } from "./site";
import "./products.css";

/** The lowest price for 50 of anything in this product: shown while the options are folded away on phones. */
const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => quote(p, s.name, p.papers[0].name, false, 50, { minJob: PLACE.minJob, designFee: PLACE.designFee, design: false }).total));

function Card({ product, inList, onAdd }: { product: Product; inList: number; onAdd: (job: Job) => void }) {
  // Phones start folded (six open forms is a very long page); a link to this product opens it.
  const [open, setOpen] = useState(() => location.hash === `#${product.id}`);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <article id={product.id} data-reveal data-open={open || undefined} className="pcard">
      <ProductArt product={product} />
      {inList > 0 && <span className="pcard-count">{inList} in your list</span>}
      <div className="grid gap-3 p-4 sm:p-5">
        <div>
          <h2 className="font-display text-2xl font-bold leading-tight">{product.name}</h2>
          <p className="text-muted">{product.text}</p>
        </div>
        <button type="button" className="pcard-toggle" aria-expanded={open} aria-controls={`${product.id}-form`} onClick={() => setOpen(!open)}>
          <span>{open ? "Hide options" : <>Set up and see price <small>from {rupees(fromPrice(product))}</small></>}</span>
          <ChevronDown size={20} aria-hidden />
        </button>
        <div id={`${product.id}-form`} className="pcard-form">
          <JobForm product={product} action={(job) => (
            <button type="button" className={`btn btn-solid ${added ? "is-added" : ""}`} onClick={() => { onAdd(job); setAdded(true); }}>
              {added ? <><Check size={18} aria-hidden />Added to your list</> : <><Plus size={18} aria-hidden />Add to my job list</>}
            </button>
          )} />
        </div>
      </div>
    </article>
  );
}

/** Which product is in the middle of the screen, to light its chip. */
function useCurrent(ids: string[]) {
  const [current, setCurrent] = useState(ids[0]);
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), { rootMargin: "-35% 0px -55% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, []);
  return current;
}

export function ProductsPage({ jobs, setJobs, send }: { jobs: Job[]; setJobs: Dispatch<SetStateAction<Job[]>>; send: (e: FormEvent<HTMLFormElement>) => void }) {
  const current = useCurrent(PLACE.products.map((p) => p.id));
  // Keep the lit chip in sight on narrow screens. Only the chip row scrolls, never the page.
  useEffect(() => {
    const row = document.querySelector<HTMLElement>(".jump-row");
    const chip = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2 });
  }, [current]);
  return (
    <>
      <nav aria-label="Jump to a product" className="jump">
        <div className="wrap jump-row">
          {PLACE.products.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="jump-chip" aria-current={p.id === current ? "true" : undefined}>
              <i style={{ background: p.colors[0] }} aria-hidden />{p.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="wrap shop">
        <div className="shop-cards">
          {PLACE.products.map((p) => <Card key={p.id} product={p} inList={jobs.filter((j) => j.id === p.id).length} onAdd={(job) => setJobs((j) => addJob(j, job) as Job[])} />)}
        </div>

        <section id="jobs" className="shop-list" aria-label="Your job list">
          <form onSubmit={send} className="grid gap-4 rounded-lg border border-line bg-white p-5">
            <h2 className="font-display text-2xl font-bold">Your job list</h2>
            {jobs.length === 0 ? (
              <p className="rounded-lg border-2 border-dashed border-line p-4 text-center text-muted">Nothing yet. Set up a product and add it here.</p>
            ) : (
              <ul className="job-items">
                {jobs.map((j, i) => {
                  const product = PLACE.products.find((p) => p.id === j.id)!;
                  return (
                    <li key={`${j.id}-${i}`}>
                      <ProductArt product={product} />
                      <span className="min-w-0 flex-1 font-bold leading-snug">{j.name}
                        <span className="block text-sm font-normal text-muted">{j.size}, {j.paper}, {j.both ? "both sides" : "one side"}, {j.qty.toLocaleString("en-IN")} pieces{j.design ? ", we design it" : ""}</span>
                        <span className="block tabular-nums">{rupees(j.price)}</span>
                      </span>
                      <button type="button" className="btn size-11 p-0" aria-label={`Remove ${j.name} ${j.size}`} onClick={() => setJobs((x) => removeJob(x, i) as Job[])}><X size={16} aria-hidden /></button>
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="flex justify-between text-xl font-bold" aria-live="polite"><span>Guide total</span><span className="tabular-nums">{rupees(jobsTotal(jobs))}</span></p>
            <label className="label">Your name<input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" /></label>
            <button type="submit" className="btn btn-solid disabled:cursor-default disabled:opacity-50" disabled={!jobs.length}><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
            <p className="text-sm text-muted">Guide prices only; the shop confirms the final price. Send your design file on WhatsApp. No online payment. This website stores nothing.</p>
          </form>
        </section>
      </div>
    </>
  );
}
