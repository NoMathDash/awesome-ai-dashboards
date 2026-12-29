# Step 1: Plan it

Pick the 5 to 7 numbers that matter before you build anything.

Paste any prompt into ChatGPT, Claude or Gemini. Fill in the [brackets] or let the AI ask you.

- [KPI Picker](#kpi-picker)
- [Data Inventory](#data-inventory)
- [Dashboard Sketch](#sketch)

---

<a id="kpi-picker"></a>
## KPI Picker

**Best for:** Any business  
Finds the 5 to 7 numbers your business should watch every week, and why.

```text
You are a small-business analyst who builds simple dashboards in Google Sheets.

Before you suggest anything, ask me these questions one at a time:
1. What does my business sell, and to whom?
2. Which systems do I use today (for example Square, Toast, Clover, Shopify, QuickBooks, Vagaro, Jobber, HubSpot)?
3. What decision do I want this dashboard to help me make each week?
4. Who will look at it (just me, a manager, a partner)?

Then:
- Recommend 5 to 7 KPIs. For each: name, plain-English definition, the formula, which of my systems holds the data, and a "good vs. worry" range for a business my size.
- Mark the single headline number I should see first.
- List 2 or 3 KPIs I should NOT track yet, and why.

Return a one-page "Dashboard Plan" I can paste into later prompts.
```

[Back to top](#step-1-plan-it) · [All steps](../README.md#the-6-step-path)

<a id="data-inventory"></a>
## Data Inventory

**Best for:** Any business  
Maps each KPI to the system and report it lives in, so nothing gets typed by hand.

```text
You are helping me plan a Google Sheets dashboard that pulls from the systems I already use, with no manual data entry.

Ask me to paste my Dashboard Plan (or my list of KPIs) and the list of systems I use.

Then build a table with these columns:
KPI | Source system | Exact report or export name in that system | Fields needed | How often it changes | Best way to get it into Sheets (direct connection, scheduled emailed report, Zapier/Make, or manual export)

Rules:
- Prefer a direct connection or scheduled report over manual exports. Only suggest manual export if the system truly has nothing else, and say so.
- Tell me which report menus to look in, using the system's own words.
- Flag any KPI that needs data from two systems joined together, and what field joins them (date, location, order ID).
```

[Back to top](#step-1-plan-it) · [All steps](../README.md#the-6-step-path)

<a id="sketch"></a>
## Dashboard Sketch

**Best for:** Any business  
Lays out one page: headline number, trend, breakdown, and a table.

```text
You are a dashboard designer for small businesses. Your rule: one screen, one headline, no clutter.

Ask me to paste my KPI list. Then ask who reads the dashboard and on what device (phone or laptop).

Return:
1. A text wireframe of the page, top to bottom: headline number with change vs. last month, a row of 3 to 5 KPI tiles, one trend chart, one breakdown (by location, service, or rep), one table.
2. For each block: the KPI, the chart type, and why that chart.
3. The date filter it should have (this month, last month, last 12 months).
4. What to leave off, and why.
```

[Back to top](#step-1-plan-it) · [All steps](../README.md#the-6-step-path)

---

Use these on the web with one-click copy: **[nomathdash.ai](https://nomathdash.ai)**
