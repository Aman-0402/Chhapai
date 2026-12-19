import type { PointerEvent } from "react";
import { href } from "./nav";
import "./print.css";

/** The hero picture: sample prints laid out on a table, drawn in CSS. Each one opens that product.
    The words on them are placeholders, not a real business. */
export function PrintTable() {
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty("--py", String((e.clientY - box.top) / box.height - 0.5));
  };
  const rest = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
  };
  return (
    <div className="ptable" onPointerMove={lean} onPointerLeave={rest}>
      <a className="piece flyer" href={href("products/#pamphlets")} aria-label="Grand opening Your shop name Main road, your city. Pamphlets and flyers: see prices">
        <span aria-hidden><b>Grand <br />opening</b><i />{" "}
          <small>Your shop name <br />Main road, your city</small></span>
      </a>
      <a className="piece banner" href={href("products/#posters")} aria-label="Your banner here. Posters and banners: see prices">
        <span aria-hidden><b>Your banner here</b></span>
      </a>
      <a className="piece vcard" href={href("products/#cards")} aria-label="Your Name Your business 98XXX XXXXX. Visiting cards: see prices">
        <span aria-hidden><i className="cmyk"><i /><i /><i /><i /></i><b>Your Name</b>{" "}<small>Your business <br />98XXX XXXXX</small></span>
      </a>
      <a className="piece sticker" href={href("products/#stickers")} aria-label="Made fresh your label. Stickers and labels: see prices">
        <span aria-hidden><b>Made <br />fresh</b>{" "}<small>your label</small></span>
      </a>
      <span className="reg reg-a" aria-hidden />
      <span className="reg reg-b" aria-hidden />
    </div>
  );
}
