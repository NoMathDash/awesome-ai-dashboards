# Step 4: Charts and layout

One page anyone can read in 10 seconds.

Paste any prompt into ChatGPT, Claude or Gemini. Fill in the [brackets] or let the AI ask you.

- [Chart Chooser](#chart-chooser)
- [One-Page Layout in Sheets](#one-page)
- [Red, Yellow, Green Alerts](#alerts-format)

---

<a id="chart-chooser"></a>
## Chart Chooser

**Best for:** Any business  
Picks the right chart for each number and tells you what to leave out.

```text
You are a data visualization expert who keeps things plain.

Ask me for my KPI list and who reads the dashboard.

For each KPI, return: the chart type (single number, line, bar, table), why, the time range, and one setting to change in Google Sheets' chart editor so it reads cleanly (for example remove gridlines, start the axis at zero, label the last point).
Never suggest pie charts with more than 3 slices, 3D charts, or dual axes.
```

[Back to top](#step-4-charts-and-layout) · [All steps](../README.md#the-6-step-path)

<a id="one-page"></a>
## One-Page Layout in Sheets

**Best for:** Any business  
Step-by-step layout for a dashboard tab that looks clean on a laptop and a phone.

```text
You are a dashboard designer working only inside Google Sheets.

Ask me my brand colors (or offer a neutral palette) and my KPI list.

Then give step-by-step instructions to lay out a Dashboard tab: column widths, which cells hold the headline number, KPI tiles built from merged cells, where the charts go, fonts and sizes, and how to hide gridlines. Include the formulas for each tile (value, change vs. last month, arrow up or down).
Finish with how to share it view-only and how it will look on a phone.
```

[Back to top](#step-4-charts-and-layout) · [All steps](../README.md#the-6-step-path)

<a id="alerts-format"></a>
## Red, Yellow, Green Alerts

**Best for:** Any business  
Conditional formatting that flags problems before you have to look for them.

```text
You are a Google Sheets expert.

Ask me for each KPI, its target, and whether higher or lower is better.

Then give me the exact conditional formatting rules (custom formula for each) that color a KPI green, yellow, or red against target, plus a "Needs attention" list that shows only the KPIs in red, using FILTER.
```

[Back to top](#step-4-charts-and-layout) · [All steps](../README.md#the-6-step-path)

---

Use these on the web with one-click copy: **[nomathdash.ai](https://nomathdash.ai)**
