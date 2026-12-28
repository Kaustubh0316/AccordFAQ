# AccordFAQ — Accessible FAQ and Tabbed Help Centre

**Case Study No. 132**  
A responsive FAQ help centre built with HTML, CSS and vanilla JavaScript. The project demonstrates an accessible custom tab-and-accordion interface alongside a second version that uses native HTML disclosure elements.

## Project overview

The help centre groups frequently asked questions into three topics:

- **Payments** — payment methods, payment timing, unpaid bills and AutoPay.
- **Account** — account creation, password reset, mobile number changes and account closure.
- **Security** — card information, two-step verification, suspicious messages and OTP safety.

Each topic contains four questions.

## Files in this project

| File | Purpose |
| --- | --- |
| `index.html` | Main page with custom accessible tabs and accordion questions. |
| `native.html` | Alternative FAQ page using native HTML `<details>` and `<summary>` elements. |
| `style.css` | Shared styling, responsive layout, focus indicators and accordion animation. |
| `script.js` | JavaScript for tab switching, keyboard navigation and accordion behaviour. |

Keep all four files in the **same project folder**. The filenames must match the names used in the HTML links.

## How to run the project

1. Download and extract the project ZIP file.
2. Open the extracted `AccordFAQ` folder in Visual Studio Code.
3. Open the **VS Code integrated Terminal** using **Terminal → New Terminal**.
4. Run this command from the project folder:

   ```bash
   python3 -m http.server 8000
   ```

5. Open this address in your browser:

   ```text
   http://localhost:8000
   ```

6. To stop the local server, return to the VS Code integrated Terminal and press **Control + C**.

You can also open `index.html` directly in a browser, but running a local server is the recommended way to test the project.

## Features

### 1. Custom FAQ — `index.html`

- Three tabs: Payments, Account and Security.
- Each tab displays its own group of four questions.
- Only one answer can be expanded at a time within the currently displayed tab.
- The selected tab is identified using `aria-selected`.
- Accordion buttons use `aria-expanded` and `aria-controls` to communicate their state and associated answer panel.
- The FAQ interface is revealed by JavaScript after the script loads. A message inside `<noscript>` directs visitors to the native FAQ if JavaScript is disabled.

### 2. Native FAQ — `native.html`

- Uses the built-in HTML `<details>` and `<summary>` elements.
- Does not require JavaScript for its basic expand-and-collapse behaviour.
- Displays all three FAQ topics on one page.
- Uses the `name` attribute to group related disclosure elements where supported by the browser.

### 3. Responsive design — `style.css`

- Shared visual styling for both FAQ pages.
- Layout adjustments for smaller screens using a CSS media query.
- Visible keyboard focus indicators using `:focus-visible`.
- Animated opening of custom accordion answers.
- Reduced-motion preference is respected with `prefers-reduced-motion`.

### 4. Interactive behaviour — `script.js`

- Clicking a tab displays its matching panel and hides the other panels.
- Left and Right Arrow keys move between tabs.
- Home and End keys move to the first and last tabs.
- The active tab receives `tabindex="0"`; inactive tabs receive `tabindex="-1"` (roving tabindex).
- Clicking an accordion question opens its answer and closes the other answers in that same tab.
- The `aria-expanded` value is updated when an answer opens or closes.

## Keyboard controls

| Key | Action |
| --- | --- |
| `Tab` | Move keyboard focus to the next focusable control. |
| `Shift + Tab` | Move keyboard focus to the previous focusable control. |
| `Enter` or `Space` | Activate a focused tab or accordion button. |
| `Right Arrow` | Move to the next tab. |
| `Left Arrow` | Move to the previous tab. |
| `Home` | Move to the first tab. |
| `End` | Move to the last tab. |

The tab navigation wraps around: Right Arrow on the last tab moves to the first, and Left Arrow on the first tab moves to the last.

## Suggested manual testing checklist

- [ ] Open `index.html` and confirm that the Payments tab is selected initially.
- [ ] Select Account and Security and confirm that the matching panel appears.
- [ ] Use Left and Right Arrow keys to move between tabs.
- [ ] Use Home and End to move to the first and last tabs.
- [ ] Open an accordion answer and confirm its `aria-expanded` value becomes `true`.
- [ ] Open another question in the same tab and confirm the earlier answer closes.
- [ ] Switch to another tab and check its questions.
- [ ] Open `native.html` and test its `<details>` and `<summary>` controls using the keyboard.
- [ ] Resize the browser to check the responsive layout.
- [ ] If possible, test with a screen reader and record the results separately.

This checklist is a suggested test plan. Complete the checks in your browser and record the actual results before submitting the project.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- ARIA attributes for accessible custom tabs and accordion controls
- Python's built-in HTTP server for local testing

## Learning objectives demonstrated

- Semantic HTML and the use of native interactive elements.
- Accessible names, roles and states with ARIA.
- Keyboard interaction and roving tabindex for a tab interface.
- JavaScript event listeners and DOM manipulation.
- Responsive CSS and visible focus styling.
- Comparison between a custom JavaScript accordion and native HTML disclosure elements.

---

**Project:** AccordFAQ — Accessible FAQ and Tabbed Help Centre  
**Case Study:** No. 132
