export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

export const QTYS = [50, 100, 250, 500, 1000, 2500, 5000];

/** Cheaper per piece as the run grows. */
export const discount = (qty) => (qty >= 5000 ? 0.6 : qty >= 2500 ? 0.68 : qty >= 1000 ? 0.75 : qty >= 500 ? 0.85 : qty >= 250 ? 0.93 : 1);

/**
 * Guide price for one job. Both sides costs 1.5 times one side. Design help is a flat fee.
 * Never below the shop's minimum job charge.
 */
export function quote(product, sizeName, paperName, bothSides, qty, extras) {
  const size = product.sizes.find((s) => s.name === sizeName) ?? product.sizes[0];
  const paper = product.papers.find((p) => p.name === paperName) ?? product.papers[0];
  const each = size.unit * paper.mult * (bothSides ? 1.5 : 1) * discount(qty);
  const print = Math.max(Math.round(each * qty), extras.minJob);
  return { each, print, design: extras.design ? extras.designFee : 0, total: print + (extras.design ? extras.designFee : 0) };
}

/** Adds a job. The same job again raises the quantity instead of making a second line. */
export function addJob(jobs, job) {
  const key = (j) => [j.id, j.size, j.paper, j.both, j.design].join("|");
  return jobs.some((j) => key(j) === key(job))
    ? jobs.map((j) => (key(j) === key(job) ? { ...j, qty: j.qty + job.qty, price: j.price + job.price } : j))
    : [...jobs, job];
}

export const removeJob = (jobs, index) => jobs.filter((_, i) => i !== index);
export const jobsTotal = (jobs) => jobs.reduce((t, j) => t + j.price, 0);

export const jobMessage = (place, jobs, name) =>
  [
    `Print enquiry for ${place}`,
    `Name: ${name.trim()}`,
    ...jobs.map((j) => `- ${j.name}, ${j.size}, ${j.paper}, ${j.both ? "both sides" : "one side"}, qty ${j.qty}${j.design ? ", please design it" : ", I have the file"} (about Rs ${j.price})`),
    `Guide total: Rs ${jobsTotal(jobs)}`,
    "Please confirm the price and when it will be ready.",
  ].join("\n");

/** Reads "id|size|paper|both|qty|design" from the address, so Home can hand a quote to the products page. */
export function jobFromParam(products, param, extras) {
  const [id, size, paper, both, qty, design] = (param ?? "").split("|");
  const product = products.find((p) => p.id === id);
  if (!product || !product.sizes.some((s) => s.name === size) || !product.papers.some((p) => p.name === paper)) return null;
  const n = QTYS.includes(Number(qty)) ? Number(qty) : 100;
  const d = design === "1";
  const q = quote(product, size, paper, both === "1", n, { ...extras, design: d });
  return { id, name: product.name, size, paper, both: both === "1", qty: n, design: d, price: q.total };
}

/** Day (0 is Sunday) and hour in India, wherever the visitor is. India is UTC+5:30 all year. */
export function indiaNow(date = new Date()) {
  const t = new Date(date.getTime() + 330 * 60000);
  return { day: t.getUTCDay(), hour: t.getUTCHours() + t.getUTCMinutes() / 60 };
}

export const isOpen = (hours, date) => {
  const { day, hour } = indiaNow(date);
  return hours.days.includes(day) && hour >= hours.open && hour < hours.close;
};

/** The message the contact page sends, built from whatever has been filled in. */
export const askMessage = (place, { topic, product, name, note }) =>
  [`Hello ${place}, ${topic}.`, product && `Product: ${product}`, note?.trim(), name?.trim() && `From: ${name.trim()}`].filter(Boolean).join("\n");
