import type { ReactNode } from "react";
import type { Product } from "./extras";
import "./art.css";

const INK = "#1a1a2e";
const CYAN = "#00a8e8";
const MAGENTA = "#e6007e";
const SUN = "#ffd400";
const PAPER = "#fbfaf6";

/** Lines of "text" on a drawn print. */
const lines = (x: number, y: number, widths: number[], fill = INK) => widths.map((w, i) => <rect key={i} x={x} y={y + i * 8} width={w} height="3" rx="1.5" fill={fill} opacity="0.35" />);

/** One drawing per product. Each group with class "art-move" shifts a little when the card is hovered. */
const ART: Record<string, ReactNode> = {
  pamphlets: (
    <>
      <g className="art-move a1"><g transform="rotate(-10 120 90)"><rect x="76" y="22" width="88" height="124" rx="3" fill={CYAN} /><circle cx="120" cy="66" r="24" fill={PAPER} />{lines(90, 108, [60, 46, 52], PAPER)}</g></g>
      <g className="art-move a2"><g transform="rotate(7 190 90)"><rect x="146" y="18" width="92" height="130" rx="3" fill={PAPER} /><rect x="156" y="28" width="72" height="46" fill={MAGENTA} /><circle cx="192" cy="51" r="14" fill={SUN} />{lines(156, 86, [72, 60, 66, 40])}<rect x="156" y="124" width="34" height="12" rx="6" fill={INK} /></g></g>
    </>
  ),
  brochures: (
    <>
      <g className="art-move a1"><path d="M58 30 L118 20 L118 142 L58 152 Z" fill={PAPER} /><rect x="68" y="44" width="40" height="40" fill={CYAN} />{lines(68, 98, [40, 34, 38])}</g>
      <path d="M118 20 L192 32 L192 154 L118 142 Z" fill="#e9e6df" />
      <circle cx="155" cy="72" r="24" fill={MAGENTA} />{lines(130, 112, [50, 42, 46])}
      <g className="art-move a2"><path d="M192 32 L262 22 L262 144 L192 154 Z" fill={PAPER} /><rect x="204" y="40" width="46" height="66" fill={INK} /><circle cx="227" cy="70" r="12" fill={SUN} />{lines(204, 118, [46, 34])}</g>
    </>
  ),
  stickers: (
    <>
      <g className="art-move a1"><circle cx="104" cy="74" r="48" fill={PAPER} /><circle cx="104" cy="74" r="41" fill={MAGENTA} /><text x="104" y="80" textAnchor="middle" fill={PAPER} fontSize="20" fontWeight="700">FRESH</text></g>
      <g className="art-move a2"><g transform="rotate(12 200 62)"><rect x="162" y="30" width="86" height="62" rx="14" fill={PAPER} /><rect x="169" y="37" width="72" height="48" rx="9" fill={CYAN} /><text x="205" y="67" textAnchor="middle" fill={INK} fontSize="17" fontWeight="700">NEW</text></g></g>
      <g className="art-move a3"><g transform="translate(0 -14)"><path d="M196 92 l10 18 20 -5 -5 20 18 11 -19 9 4 20 -20 -6 -11 18 -9 -19 -21 3 7 -19 -17 -12 19 -8 -3 -21 19 8 Z" fill={INK} /><circle cx="196" cy="128" r="16" fill={SUN} /></g></g>
    </>
  ),
  cards: (
    <>
      <g className="art-move a1"><g transform="rotate(-11 130 80)"><rect x="62" y="40" width="140" height="82" rx="6" fill={INK} /><circle cx="90" cy="68" r="12" fill={CYAN} /><circle cx="102" cy="68" r="12" fill={MAGENTA} opacity="0.85" />{lines(78, 94, [70, 52], PAPER)}</g></g>
      <g className="art-move a2"><g transform="rotate(6 190 100)"><rect x="124" y="62" width="142" height="84" rx="6" fill={PAPER} /><rect x="124" y="62" width="10" height="84" fill={MAGENTA} /><rect x="148" y="78" width="66" height="8" rx="4" fill={INK} />{lines(148, 98, [90, 74, 82])}<circle cx="244" cy="86" r="10" fill={SUN} /></g></g>
    </>
  ),
  posters: (
    <>
      <g className="art-move a1"><rect x="44" y="20" width="100" height="134" rx="3" fill={PAPER} /><rect x="52" y="28" width="84" height="84" fill={INK} /><circle cx="94" cy="70" r="28" fill={SUN} /><path d="M52 112 L82 76 L108 112 Z" fill={CYAN} />{lines(52, 122, [84, 66, 72])}</g>
      <g className="art-move a2"><rect x="156" y="52" width="128" height="66" rx="3" fill={MAGENTA} /><text x="220" y="84" textAnchor="middle" fill={PAPER} fontSize="24" fontWeight="700">SALE</text><text x="220" y="104" textAnchor="middle" fill={SUN} fontSize="12" fontWeight="700">THIS WEEK</text>
        {[[164, 60], [276, 60], [164, 110], [276, 110]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={PAPER} />)}</g>
    </>
  ),
  stationery: (
    <>
      <g className="art-move a1"><rect x="62" y="16" width="112" height="140" rx="3" fill={PAPER} /><rect x="62" y="16" width="112" height="16" fill={CYAN} /><circle cx="78" cy="46" r="7" fill={MAGENTA} /><rect x="92" y="43" width="56" height="6" rx="3" fill={INK} />{lines(74, 68, [86, 88, 70, 84, 88, 52])}</g>
      <g className="art-move a2"><g transform="rotate(-6 210 108)"><rect x="140" y="70" width="140" height="80" rx="4" fill={SUN} /><path d="M140 74 L210 118 L280 74" fill="none" stroke={INK} strokeWidth="2" opacity="0.5" /><rect x="152" y="128" width="50" height="6" rx="3" fill={INK} /></g></g>
    </>
  ),
};

export function ProductArt({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <div className={`art ${className}`} style={{ backgroundColor: product.colors[1] }} aria-hidden>
      <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet">{ART[product.id]}</svg>
    </div>
  );
}
