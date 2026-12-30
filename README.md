<p align="center">
  <img src="assets/banner.png" alt="awesome-ai-dashboards: build a live business dashboard with AI. No math." width="100%">
</p>

<h1 align="center">awesome-ai-dashboards</h1>

<p align="center">
  <b>Build a live business dashboard with ChatGPT, Claude or Gemini. No math. No code. No typing numbers in.</b><br>
  25 copy-paste prompts · a Claude skill that builds it for you · a free Square → Google Sheets script · a map of where every industry's numbers already live
</p>

<p align="center">
  <a href="https://nomathdash.ai"><b>Use the prompts with one-click copy →</b></a>
  &nbsp;·&nbsp; <a href="#let-claude-build-it">Let Claude build it</a>
  &nbsp;·&nbsp; <a href="#quick-start">Quick start</a>
  &nbsp;·&nbsp; <a href="#the-6-step-path">The 6-step path</a>
  &nbsp;·&nbsp; <a href="#industry-map">Industry map</a>
</p>

---

## Why this exists

Most small businesses already collect every number they need. It's in Square, Toast, QuickBooks, Shopify or the booking app. Nobody sees those numbers on one screen.

AI can now build that screen for you in an afternoon. **The hard part isn't the tool. It's knowing what to ask.** This repo is what to ask.

## Let Claude build it

Skip the copy-paste. This repo includes a **[Claude skill](skills/dashboard-builder/SKILL.md)** that walks you through all 6 steps by itself: it asks about your business, picks your numbers, connects your POS and builds the sheet.

**Easiest:** paste this into Claude (or any AI chat that can read links):

```text
Read https://github.com/NoMathDash/awesome-ai-dashboards/blob/main/skills/dashboard-builder/SKILL.md and follow it to build me a live dashboard for my business. Ask me one question at a time.
```

**Claude Code:** tell it `install the skill at github.com/NoMathDash/awesome-ai-dashboards/tree/main/skills/dashboard-builder`, or copy that folder into `~/.claude/skills/`.

**Claude app:** download the folder as a zip and upload it in the Skills section of Claude's settings.

## Quick start

1. **Pick your numbers.** Paste the [KPI Picker](prompts/1-plan-it.md#kpi-picker) into any AI chat and answer 5 questions.
2. **Pipe your data in.** Square seller? Use the [free script](scripts/square-to-sheets.gs) (about 5 minutes). Other tools: see the [industry map](#industry-map).
3. **Build the page.** Paste the [One-Page Layout](prompts/4-charts-and-layout.md#one-page) prompt. Then turn on the [Monday Morning Email](prompts/5-automate-it.md#weekly-email).

You end up with a Google Sheet dashboard that refreshes itself and lands in your inbox every Monday.

## The 6-step path

| Step | What you get | Prompts |
|---|---|---|
| **1. [Plan it](prompts/1-plan-it.md)** | The 5 to 7 numbers worth watching, and a sketch of the page | KPI Picker · Data Inventory · Dashboard Sketch |
| **2. [Get your data in](prompts/2-get-your-data-in.md)** | Your POS, books and CRM feeding a Sheet automatically | Square · Toast · QuickBooks · Booking apps · Jobber / Housecall Pro · CRM · Clean My Export |
| **3. [Build in Sheets](prompts/3-build-in-sheets.md)** | Tabs and formulas that don't break | Tab Structure · Monthly QUERY · Formula Fixer · Targets and Pacing |
| **4. [Charts and layout](prompts/4-charts-and-layout.md)** | One page anyone reads in 10 seconds | Chart Chooser · One-Page Layout · Red/Yellow/Green Alerts |
| **5. [Automate it](prompts/5-automate-it.md)** | Hourly refresh, a Monday email, a shareable web dashboard | Auto-Refresh · Monday Email · Web Dashboard |
| **6. [Read your numbers](prompts/6-read-your-numbers.md)** | Decisions, not just charts | Monthly Review · Why Did This Drop? · Lender Summary · Menu Mix · Staffing vs. Sales |

## Industry map

Where your numbers already live, and the 5 worth putting on screen.

| Industry | Data usually lives in | Numbers to watch | Typical route into Sheets |
|---|---|---|---|
| Restaurant / cafe | Square, Toast, Clover | Sales vs. last year, average ticket, labor %, food cost %, repeat guests | Square API ([script](scripts/square-to-sheets.gs)) · Toast scheduled email reports |
| Salon / barbershop | Square Appointments, Vagaro, Booksy | Rebooking rate, revenue per chair, no-show %, retail add-on rate | Square API · scheduled report exports |
| Home services | Jobber, Housecall Pro, ServiceTitan, QuickBooks | Booked revenue, close rate, average job size, callbacks | Zapier / Make · QuickBooks connector |
| Retail shop | Square, Shopify, Lightspeed | Sales per day, sell-through, top items by profit, inventory days | Square API · Shopify connector |
| Small sales team | HubSpot, Pipedrive, Salesforce | Pipeline, win rate, cycle length, activity per rep | CRM connector or API |
| Any business | QuickBooks, Xero, bank | Cash on hand, 13-week cash, gross margin | Accounting connector · bank CSV |

Manual export is the last resort, never the plan.

## What AI can do with spreadsheets right now

- **Claude:** Claude Sheets builds full spreadsheets in chat, with connected sheets, sliders and charts. It's rolling out on every plan, including Free ([changelog](https://claude.com/changelog/claude-sheets-is-generally-available)). There's also an Excel add-in on paid plans.
- **Gemini:** Gemini works inside Google Sheets, and [Sheets canvas](https://workspaceupdates.googleblog.com/2026/08/use-google-sheets-canvas-to-visualize-data.html) turns a sheet into a live dashboard app.
- **ChatGPT:** There's an Excel add-in, and ChatGPT can create native Google Sheets once you connect Google Workspace ([help](https://help.openai.com/en/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt)).

**One line to add to every prompt:** *"Before you finish, pick 3 numbers and show me step by step how each was calculated from the raw data."*

## Want it built for you?

**[Dashboards in a Week](https://nomathdash.ai/#done-for-you)** builds it for you: connected to your POS, branded, with a Monday email, in one week, at a fixed price.

## Contribute

Got a prompt that works for your industry? Open an issue or a pull request. One prompt per pull request, tested on real (or realistic) data, with no client data included.

---

<p align="center">
  If this saved you an afternoon, <b>⭐ star the repo</b> so other owners find it.<br>
  Follow <a href="https://x.com/NoMathDash">@NoMathDash</a> on X for new prompts and AI updates that matter to business owners.
</p>

<sub>Prompts: CC BY 4.0. Code: MIT. Not affiliated with Square, Toast, Intuit, Google, OpenAI or Anthropic.</sub>
