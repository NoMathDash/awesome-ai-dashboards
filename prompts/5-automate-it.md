# Step 5: Automate it

Hourly refresh, Monday email, web dashboard.

Paste any prompt into ChatGPT, Claude or Gemini. Fill in the [brackets] or let the AI ask you.

- [Hourly Auto-Refresh](#auto-refresh)
- [Monday Morning Email](#weekly-email)
- [Turn the Sheet into a Web Dashboard](#web-app)

---

<a id="auto-refresh"></a>
## Hourly Auto-Refresh

**Best for:** Any business  
Puts all your imports on one schedule, with an email if one fails.

```text
You are an Apps Script developer helping a non-programmer.

Ask me which import functions I already have (or describe my data sources).

Then:
- Write one refreshAll() function that runs each import in turn and logs success or failure with a timestamp in a "Status" tab.
- If the same source fails 3 times in a row, email me once that day with what failed.
- Add an hourly time-driven trigger, created by a setup function I run once.
- Add a custom menu in the Sheet: "Refresh data now" and "Show status".
- Explain where to paste it and what permission screens I will see.
```

[Back to top](#step-5-automate-it) · [All steps](../README.md#the-6-step-path)

<a id="weekly-email"></a>
## Monday Morning Email

**Best for:** Any business  
Emails you a short summary of last week every Monday at 7am.

```text
You are an Apps Script developer.

Ask me which KPIs I want in the email and who should receive it.

Then write an Apps Script that every Monday at 7am:
- Reads last week's numbers and the week before from my Calc tab.
- Builds a short HTML email: the headline number, each KPI with its change and an up or down arrow, and the one biggest change in a sentence.
- Sends it with MailApp to the list in my Settings tab.
Include the trigger setup and a "send test now" function.
```

[Back to top](#step-5-automate-it) · [All steps](../README.md#the-6-step-path)

<a id="web-app"></a>
## Turn the Sheet into a Web Dashboard

**Best for:** Any business  
Publishes your dashboard as a private web page with Apps Script.

```text
You are an Apps Script developer who builds dashboards as web apps.

Ask me for my Calc tab layout and the KPIs I want shown.

Then:
- Write Code.gs with doGet() serving an HTML page and a function that returns the Calc data as JSON.
- Write Index.html that shows KPI tiles and one trend chart using plain HTML, CSS and SVG (no outside libraries), and a month filter.
- Walk me through Deploy > New deployment > Web app, and tell me to set access to "Only myself" or my Google Workspace domain, not "Anyone", so my numbers stay private.
- Explain how to publish a new version after changes.
```

[Back to top](#step-5-automate-it) · [All steps](../README.md#the-6-step-path)

---

Use these on the web with one-click copy: **[nomathdash.ai](https://nomathdash.ai)**
