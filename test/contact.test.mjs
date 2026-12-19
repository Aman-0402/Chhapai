import test from "node:test";
import assert from "node:assert/strict";
import { askMessage, isOpen } from "../src/logic.js";

const hours = { days: [1, 2, 3, 4, 5, 6], open: 10, close: 20 };

test("open and closed follow India time", () => {
  assert.equal(isOpen(hours, new Date("2026-12-21T04:30:00Z")), true); // Monday 10:00 in India
  assert.equal(isOpen(hours, new Date("2026-12-21T04:29:00Z")), false); // a minute before
  assert.equal(isOpen(hours, new Date("2026-12-21T14:30:00Z")), false); // Monday 20:00
  assert.equal(isOpen(hours, new Date("2026-12-20T06:00:00Z")), false); // Sunday
});

test("the message skips what is empty", () => {
  assert.equal(askMessage("Shop", { topic: "I have a question", product: "", name: " ", note: "" }), "Hello Shop, I have a question.");
  assert.equal(askMessage("Shop", { topic: "I want a job printed", product: "Brochures", name: "A", note: "200 copies" }), "Hello Shop, I want a job printed.\nProduct: Brochures\n200 copies\nFrom: A");
});
