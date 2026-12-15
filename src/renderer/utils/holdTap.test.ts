import { expect, test } from "vitest";
import { holdTapAllowed, isFastSuperkey } from "./holdTap";

const KEY_A = 4; // `a`, first Autoshift key
const KEY_SLASH = 56; // `/`, last Autoshift key
const KEY_F1 = 58; // past the Autoshift range
const LEFT_CONTROL = 224;
const CTRL_A = 0x0100 + KEY_A; // `a` with the Control flag
const IDLE = 1;

test.each([
  { name: "Tap and Hold only", actions: [KEY_A, LEFT_CONTROL, IDLE, IDLE, IDLE], fast: true },
  { name: "empty slots as 0", actions: [KEY_A, LEFT_CONTROL, 0, 0, 0], fast: true },
  { name: "no Hold", actions: [KEY_A, IDLE, IDLE, IDLE, IDLE], fast: false },
  { name: "Tap & hold set", actions: [KEY_A, LEFT_CONTROL, KEY_A, IDLE, IDLE], fast: false },
  { name: "2Tap set", actions: [KEY_A, LEFT_CONTROL, IDLE, KEY_A, IDLE], fast: false },
])("isFastSuperkey: $name -> $fast", ({ actions, fast }) => {
  expect(isFastSuperkey(actions)).toBe(fast);
});

test.each([
  { name: "letter Tap", actions: [KEY_A, LEFT_CONTROL, IDLE, IDLE, IDLE], allowed: true },
  { name: "last Autoshift key", actions: [KEY_SLASH, LEFT_CONTROL, IDLE, IDLE, IDLE], allowed: true },
  { name: "Tap past the Autoshift range", actions: [KEY_F1, LEFT_CONTROL, IDLE, IDLE, IDLE], allowed: false },
  { name: "Tap with a modifier", actions: [CTRL_A, LEFT_CONTROL, IDLE, IDLE, IDLE], allowed: false },
  { name: "not a Fast Superkey", actions: [KEY_A, LEFT_CONTROL, IDLE, KEY_A, IDLE], allowed: false },
])("holdTapAllowed: $name -> $allowed", ({ actions, allowed }) => {
  expect(holdTapAllowed(actions)).toBe(allowed);
});
