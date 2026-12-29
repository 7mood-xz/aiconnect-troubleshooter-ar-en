# AI Connect Troubleshooter — Arabic and English

A bilingual Arabic/English support guide for website owners installing **TensorPass AI Connect**. Arabic is the default with RTL layout; one click switches the full interface to English with LTR layout. It turns common installation problems into ordered checklists, tracks what has already been tried, and generates a clean Markdown support report locally in the browser, in the current interface language.

> **ملخص عربي:** صفحة تفاعلية بالعربية والإنجليزية تساعد صاحب الموقع على تشخيص مشاكل تركيب AI Connect خطوة بخطوة، وتجهيز تقرير دعم واضح بلغة الواجهة الحالية وبدون إرسال بيانات. العربية هي الافتراضية مع RTL، والإنجليزية كاملة مع LTR. الشات اختياري ويعمل بعد إضافة Site Key العام الخاص بالموقع.

## Problem

When an AI chat does not appear or a visitor cannot connect, the site owner often does not know whether the cause is the script, AI Wallet, the public Site Key, domain verification, Content Security Policy, account limits, or provider latency. Support tickets then arrive without the browser, error text, or steps already tried.

Arabic-speaking owners also need to test dialect understanding, mixed Arabic/English technical terms, numbers, links, and RTL rendering.

## Solution

This static page provides:

- Full Arabic/English language switch (`AR | EN`) covering stages, topics, checks, secondary sections, chat status, and the Markdown report
- Six guided troubleshooting topics:
  1. Chat button does not appear
  2. AI Wallet is not detected
  3. Wrong Site Key or `Waiting for domain`
  4. CSP blocks the script or connection
  5. Visitor has no account or free answers ended
  6. Replies are slow or stop
- Symptoms, ordered checks, expected result, and escalation guidance for every topic
- Per-topic progress checklists
- Optional browser, page URL, error, and notes fields
- Local Markdown support-report generation with copy and download actions
- Arabic QA cases for Modern Standard Arabic, Saudi dialect, Sudanese dialect, mixed English terms, numbers/links, and long questions
- An Arabic RTL acceptance checklist
- Optional AI Connect popup chat that follows the selected interface language
- Local page tools for the chat:
  - `list_troubleshooting_topics`
  - `get_troubleshooting_steps`
  - `build_support_report`

No report or form data is sent anywhere by this page.

The interface is a guided three-stage flow rather than a dense support dashboard: choose one problem, work through only that problem's checks, then copy or download the report. Optional report fields and the Arabic QA section stay folded until needed. The first screen answers what the tool is, what to do, and what result to expect. A warm sand background, deep teal, coral, and quiet amber give the diagnostic path a distinct identity without gradients, glow, or floating cards. It uses a single readable column, large system type, clear borders, visible keyboard focus, 44px-plus touch targets, reduced-motion support, and responsive RTL/LTR layouts.

## How the AI Connect integration works

The page uses the official AI Connect Web Components script from jsDelivr, but only after a valid-looking public Site Key is configured:

```html
<script src="https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1/dist/aiconnect-elements.js" data-site-key="tpk_..." defer></script>
<aiconnect-chat variant="popup" locale="ar"></aiconnect-chat>
```

In this project, `app.js` creates the element dynamically so it can:

- avoid loading the script with the placeholder key;
- set heading, intro, placeholder, launcher label, suggestions, and locale for Arabic or English;
- provide a support-focused system prompt;
- attach local tools through the element's `tools` property.

The system prompt follows the selected language. In Arabic it asks for simple Arabic and dialect understanding; in English it asks for clear English. Both versions require using the page tools first, giving ordered checks, preparing a support summary when asked, and never requesting passwords, private API keys, login tokens, or customer data.

## Run locally

No build step or package installation is required.

From this folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The troubleshooting guide and report generator work with the placeholder key. The chat intentionally stays disabled until a real public Site Key is added.

## Add a Site Key

1. Sign in to TensorPass and open **Your sites**.
2. Create a Site Key for the domain where this page will be published.
3. Open `config.js`.
4. Replace the placeholder:

```js
window.TENSORPASS_CONFIG = {
  siteKey: "tpk_your_public_site_key",
};
```

5. Publish the domain-verification line required by TensorPass, either:
   - `/.well-known/tensorpass-site.txt`, or
   - a DNS TXT record named `_tensorpass.<your-domain>`.
6. Reload the page and test the Arabic chat.

A Site Key beginning with `tpk_` is a public site identifier. Never put a password, private API key, account token, or customer secret in `config.js`.

## Publish on Cloudflare Pages

This is a static site with no build command.

1. Create a GitHub repository for the project.
2. Push `index.html`, `style.css`, `app.js`, `config.js`, `README.md`, and `TESTING.md`.
3. In Cloudflare Pages, connect the repository.
4. Use no framework preset and no build command.
5. Set the output directory to the repository root, or to this folder if it is inside a larger repository.
6. Add the real public Site Key for the final domain.
7. Publish TensorPass domain verification for that exact domain.
8. Test the chat, suggestions, RTL and LTR layouts, Arabic and English reports, copy, and download on desktop and mobile.

If the page is served with a strict Content Security Policy, allow only the AI Connect sources required by the actual browser errors and TensorPass documentation. Do not weaken the whole policy blindly.

## Project limits

- This is an independent first-line diagnostic guide, not official TensorPass support.
- It does not automatically scan an external website.
- It does not send support reports or collect analytics.
- Chat answers run through the visitor's AI account or TensorPass sign-in options; availability and speed can depend on that account/provider.
- A real Site Key and domain verification are required for the live chat experience.
- Troubleshooting steps are based on the public AI Connect Web Components documentation and common browser failure modes.

## Support Specialist skills demonstrated

- Structured incident triage and root-cause isolation
- Clear Arabic and English technical writing for non-specialist site owners
- Browser, CSP, domain, and integration troubleshooting
- Escalation criteria and high-quality support-ticket preparation
- Privacy-aware support: no passwords or private keys requested
- Arabic localization QA, including dialects and RTL behavior
- Practical AI product integration using documented Web Components and local tools
- Honest product limits and safe next steps

## Files

- `index.html` — bilingual page structure and content shell
- `style.css` — warm responsive RTL/LTR design
- `app.js` — Arabic/English data and UI, checklists, localized report builder, Arabic tests, chat setup, and local tools
- `config.js` — public Site Key placeholder
- `README.md` — project documentation
- `TESTING.md` — local verification notes
