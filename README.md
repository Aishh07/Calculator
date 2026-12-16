<div align="center">

# 🧮 Calc!

### A four-operation calculator that never shows `NaN` or `Infinity`.

Two numbers, four buttons, clear answers, and helpful messages when something is wrong.

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-open_calculator-ff6fb5?style=for-the-badge&labelColor=111111)](https://aishh07.github.io/Calculator/)
[![Source](https://img.shields.io/badge/Source-GitHub-ffd23f?style=for-the-badge&logo=github&logoColor=111111&labelColor=111111)](https://github.com/Aishh07/Calculator)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-f7df1e?logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-a6e22e)
![Responsive](https://img.shields.io/badge/responsive-375px_→_1200px+-3ec6e0)

</div>

---

## ✨ At a glance

| | |
|---|---|
| **What it is** | A calculator for two numbers with add, subtract, multiply and divide |
| **Built with** | Plain HTML5, CSS3 and JavaScript. No libraries, no build step |
| **Design** | Neo-brutalist: thick borders, hard shadows, sticker-style buttons |
| **Task** | Milestone 5 (`TASK-FSD-04`): Four-Operation Calculator |

## 🎯 What it does

**Core behavior**

- Reads two inputs and handles **integers, negatives and decimals** (`18`, `-3`, `4.5`, `.5`)
- Four separate, pure functions: `add`, `subtract`, `multiply`, `divide`
- Four buttons wired to those functions: **+ − × ÷**
- Clear error messages instead of `NaN` or `Infinity`

**Messages you’ll see**

| When | The calculator says |
|---|---|
| A box is blank, only spaces, or not a number | `Please enter valid numbers in both fields.` |
| You divide by zero | `Cannot divide by zero. Enter a non-zero second number.` |

**Extras**

- 🖥️ A digital display with the expression (`24 ÷ 6 =`) and the result, stamped in with an animation
- 🧼 Floating-point cleanup, so `0.1 + 0.2` shows `0.3`, not `0.30000000000000004`
- 🏷️ A "LAST" tag on the most recently used operation
- 🔁 A swap button (⇄) and a **Clear / Reset** button
- 🎟️ A history of the last five calculations, drawn as ticket stubs
- ⌨️ Keyboard shortcuts (see below)
- 🌗 Light and dark theme, with a one-click switch

## ⌨️ Keyboard shortcuts

| Key | Action |
|---|---|
| `+` | Add |
| `-` | Subtract (outside the input boxes) |
| `*` | Multiply |
| `/` | Divide |
| `Enter` | Repeat the last operation |
| `Esc` | Clear everything |

> Inside the input boxes `-` types a negative sign, so it only works as a shortcut when you’re not typing in a box.

## 🧪 Test it yourself

| # | Test | Enter | You should see |
|---|---|---|---|
| 1 | Addition | `18` and `7`, press **+** | `18 + 7 =` → `25` |
| 2 | Subtraction | `12` and `20`, press **−** | `12 − 20 =` → `-8` |
| 3 | Multiplication | `4.5` and `6`, press **×** | `4.5 × 6 =` → `27` |
| 4 | Division | `63` and `9`, press **÷** | `63 ÷ 9 =` → `7` |
| 5a | Blank or text | leave a box empty, or type `abc` | `Please enter valid numbers in both fields.` |
| 5b | Divide by zero | `15` and `0`, press **÷** | `Cannot divide by zero. Enter a non-zero second number.` |

Bonus check: `0.1` and `0.2` with **+** shows `0.3`.

## 🧠 How it works

```mermaid
flowchart TD
  A[Press an operation] --> B[Read both inputs]
  B --> C{Valid numbers?}
  C -->|No| D[Show: Please enter valid numbers...]
  C -->|Yes| E{Divide by 0?}
  E -->|Yes| F[Show: Cannot divide by zero...]
  E -->|No| G[Call add / subtract / multiply / divide]
  G --> H[Clean floating-point noise]
  H --> I[Show expression + result + history]
```

The four math functions know nothing about the page. They take two numbers and return one. A separate `calculate()` function reads the inputs, checks them, picks the right function and updates the display. Keeping those jobs apart makes each piece easy to read and test.

## 📁 Project structure

```
Calculator/
├── index.html    Page structure and accessible markup
├── style.css     Theme tokens, layout, animations, responsive rules
├── app.js        Operation functions, validation, display and events
└── README.md
```

## 📱 Responsive by design

- Works from **375px phones** to **1200px+ desktops** with no horizontal overflow
- Four operation buttons in one row on wide screens, then a **2×2 grid below 480px**
- Buttons stay at least 64px tall, so they’re easy to tap
- Fluid text sizes with `clamp()`

## ♿ Accessibility and polish

- Real `<label>` for every input and descriptive `aria-label`s on the buttons
- The result is announced to screen readers through an `aria-live` region
- Invalid boxes are marked with `aria-invalid`
- Clear keyboard focus outlines
- Motion switches off for people who prefer reduced motion

## 🚀 Run it locally

```bash
git clone https://github.com/Aishh07/Calculator.git
cd Calculator
```

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

---

## 📚 What I learned

<details open>
<summary><b>1. Pure functions keep the math simple</b></summary>

<br>

`add`, `subtract`, `multiply` and `divide` each take two numbers and return one result. They don’t touch the page. That made them easy to name, easy to reason about, and easy to check by hand. All the messy parts (reading inputs, showing errors) live in a separate function.

</details>

<details>
<summary><b>2. Validate before you calculate</b></summary>

<br>

JavaScript will happily turn an empty box into `0` and `"abc"` into `NaN`. I learned to check the input first and stop early with a clear message. I used a strict pattern so only real numbers (`18`, `-3`, `4.5`, `.5`) get through, and blank or whitespace-only text is rejected too.

</details>

<details>
<summary><b>3. Why I used a text box instead of a number box</b></summary>

<br>

A `type="number"` box silently blocks letters and reports an empty value, so I couldn’t tell the user *what* was wrong. A text box with `inputmode="decimal"` still shows a number keypad on phones, but lets me catch and explain bad input myself.

</details>

<details>
<summary><b>4. Division by zero is a special case</b></summary>

<br>

In JavaScript, `15 / 0` doesn’t crash. It quietly gives `Infinity`. I learned to check for a zero divisor *before* dividing and show a helpful message, which is a better experience than showing a confusing symbol.

</details>

<details>
<summary><b>5. Floating-point numbers are not exact</b></summary>

<br>

`0.1 + 0.2` is `0.30000000000000004` in JavaScript. Computers store decimals in binary, so some values can’t be represented exactly. Rounding the answer to 12 significant digits with `toPrecision(12)` hides the noise without changing real answers.

</details>

<details>
<summary><b>6. Small UX details matter</b></summary>

<br>

Shortcuts needed thought: pressing `-` should subtract, but inside a box it has to type a negative sign. I solved it by checking which element has focus. I also learned to mark bad inputs with `aria-invalid`, announce results with `aria-live`, and send focus back to the box that needs fixing.

</details>

<details>
<summary><b>7. CSS can carry a whole visual style</b></summary>

<br>

The neo-brutalist look comes from just a few ideas used consistently: thick borders, solid offset shadows with no blur, bright flat colors, and buttons that move *into* their shadow when pressed. I also used CSS variables for the colors, which made the dark theme a small set of overrides instead of a rewrite.

</details>

<details>
<summary><b>8. Separate files, separate jobs</b></summary>

<br>

Splitting the project into `index.html` (structure), `style.css` (look) and `app.js` (behavior) keeps each file focused. When something looks wrong I know to open the CSS, and when something calculates wrong I open the JavaScript.

</details>

## 🗺️ Ideas for next time

- Chain operations (like a pocket calculator) instead of two fixed boxes
- Square root, percent and exponent buttons
- Click a history item to reload it into the boxes
- Copy-result button

---

<div align="center">

Made by [Aishh07](https://github.com/Aishh07) · HTML, CSS and JavaScript, nothing else.

**If you like it, ⭐ the repo!**

</div>
