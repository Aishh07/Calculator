/* ASSUMED STARTER HOOKS (remap to your real starter): input IDs num1, num2;
   button IDs btn-add, btn-subtract, btn-multiply, btn-divide, btn-clear;
   output IDs result, expression; function names add, subtract, multiply, divide. */

/* ---------- Four pure operation functions (no DOM, no side effects) ---------- */
function add(a, b){ return a + b; }
function subtract(a, b){ return a - b; }
function multiply(a, b){ return a * b; }
function divide(a, b){ return a / b; }

const OPS = {
  add:      { fn: add,      sym: "+" },
  subtract: { fn: subtract, sym: "−" },
  multiply: { fn: multiply, sym: "×" },
  divide:   { fn: divide,   sym: "÷" }
};
const MSG_INVALID = "Please enter valid numbers in both fields.";
const MSG_ZERO = "Cannot divide by zero. Enter a non-zero second number.";

const $ = id => document.getElementById(id);
const num1 = $("num1"), num2 = $("num2"), result = $("result"), expr = $("expression"), display = $("display");
let lastOp = null, history = [];

/* Strict parse: integers, negatives, decimals only. Returns null if invalid.
   Blank, whitespace-only and non-numeric text all return null. */
function parseNum(text){
  const s = text.trim();
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/* Remove floating-point artifacts (0.1 + 0.2 -> 0.3) and format for display */
function formatNum(n){
  const r = parseFloat(n.toPrecision(12));
  if (r !== 0 && (Math.abs(r) >= 1e15 || Math.abs(r) < 1e-9)) return r.toExponential().replace("e+", "e");
  return r.toLocaleString("en-US", { maximumFractionDigits: 12 });
}
const plain = n => String(parseFloat(n.toPrecision(12)));

/* Update the display; errors get the red striped style */
function show(text, exprText, isError){
  display.classList.remove("error");
  if (isError){ void display.offsetWidth; display.classList.add("error"); }
  expr.textContent = exprText;
  result.textContent = text;
  result.classList.remove("stamp"); void result.offsetWidth; result.classList.add("stamp");
}

/* Highlight the last-used operation button and the "Last:" chip */
function setPressed(name){
  document.querySelectorAll(".op").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.op === name)));
  $("last").textContent = name ? OPS[name].sym : "none";
}

function calculate(name){
  lastOp = name;
  setPressed(name);
  const a = parseNum(num1.value), b = parseNum(num2.value);
  num1.removeAttribute("aria-invalid"); num2.removeAttribute("aria-invalid");

  /* Invalid input: blank, spaces only, or not a number */
  if (a === null || b === null){
    if (a === null) num1.setAttribute("aria-invalid", "true");
    if (b === null) num2.setAttribute("aria-invalid", "true");
    show(MSG_INVALID, "Check your inputs", true);
    (a === null ? num1 : num2).focus();
    return;
  }
  /* Division by zero: explain instead of showing Infinity */
  if (name === "divide" && b === 0){
    num2.setAttribute("aria-invalid", "true");
    show(MSG_ZERO, plain(a) + " ÷ 0 =", true);
    num2.focus();
    return;
  }
  const out = OPS[name].fn(a, b);
  const e = plain(a) + " " + OPS[name].sym + " " + plain(b) + " =";
  if (!Number.isFinite(out)){ show("The result is too large to display.", e, true); return; }
  show(formatNum(out), e, false);
  addHistory(e, formatNum(out));
}

/* Keep the five most recent calculations */
function addHistory(e, r){
  history.unshift([e, r]); history = history.slice(0, 5);
  const ul = $("history"); ul.textContent = "";
  history.forEach(([x, y]) => {
    const li = document.createElement("li");
    const s1 = document.createElement("span"), s2 = document.createElement("span");
    s1.textContent = x; s2.textContent = y;
    li.append(s1, s2); ul.appendChild(li);
  });
}

function clearAll(){
  num1.value = num2.value = "";
  num1.removeAttribute("aria-invalid"); num2.removeAttribute("aria-invalid");
  lastOp = null; setPressed(null);
  display.classList.remove("error");
  expr.textContent = "Enter two numbers"; result.textContent = "0";
  num1.focus();
}

/* ---------- Event wiring ---------- */
document.querySelectorAll(".op").forEach(b => b.addEventListener("click", () => calculate(b.dataset.op)));
$("btn-clear").addEventListener("click", clearAll);
$("swap").addEventListener("click", () => { [num1.value, num2.value] = [num2.value, num1.value]; if (lastOp) calculate(lastOp); });
[num1, num2].forEach(i => i.addEventListener("input", () => i.removeAttribute("aria-invalid")));
$("theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
});

/* Keyboard shortcuts: + * / calculate, - works outside the boxes, Enter repeats, Esc clears */
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const inField = document.activeElement === num1 || document.activeElement === num2;
  const map = { "+": "add", "*": "multiply", "/": "divide" };
  if (e.key === "Escape"){ e.preventDefault(); clearAll(); }
  else if (map[e.key]){ e.preventDefault(); calculate(map[e.key]); }
  else if (e.key === "-" && !inField){ e.preventDefault(); calculate("subtract"); }
  else if (e.key === "Enter" && inField){ e.preventDefault(); calculate(lastOp || "add"); }
});