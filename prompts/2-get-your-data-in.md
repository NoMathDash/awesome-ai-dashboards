# Step 2: Get your data in

Connect Square, Toast, QuickBooks and the rest so nothing is typed by hand.

Paste any prompt into ChatGPT, Claude or Gemini. Fill in the [brackets] or let the AI ask you.

- [Square to Google Sheets](#square-sync)
- [Toast reports into Sheets](#toast-reports)
- [QuickBooks P&L to Sheets](#qbo-pnl)
- [Booking app data (Vagaro, Square Appointments, Booksy)](#booking-data)
- [Jobber, Housecall Pro or ServiceTitan jobs](#field-service)
- [CRM pipeline (HubSpot, Pipedrive, Salesforce)](#crm-pipeline)
- [Clean My Export](#clean-csv)

---

<a id="square-sync"></a>
## Square to Google Sheets

**Best for:** Restaurant, Retail, Salon & barber  
Sets up an automatic daily pull of Square sales into a Sheet with Apps Script.

```text
You are an Apps Script developer helping a non-programmer connect Square to Google Sheets.

First ask me:
1. How many Square locations I have.
2. Which numbers I want daily (gross sales, net sales, orders, tips, discounts, items sold).
3. How many months of history I want.

Then:
- Walk me through creating a Square access token in the Square Developer Dashboard, step by step, and tell me to store it in Apps Script > Project Settings > Script Properties as SQUARE_ACCESS_TOKEN. Never ask me to paste the token into this chat.
- Write an Apps Script that calls the Square Orders API (search completed orders by closed date, handle pagination with the cursor, convert cents to dollars) and writes one row per day per location into a tab called "Square Sales".
- Make it safe to rerun: it should replace days it already wrote instead of duplicating them.
- Add a time-driven trigger to run it every hour.
- Tell me exactly where to paste the code and how to run it the first time.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="toast-reports"></a>
## Toast reports into Sheets

**Best for:** Restaurant  
Gets Toast sales and labor data into a Sheet on a schedule, without retyping.

```text
You are a restaurant operations analyst who builds Google Sheets dashboards.

Ask me which Toast reports I care about (for example Sales Summary, Product Mix, Labor Summary) and how often I want them updated.

Then:
- Tell me how to schedule those reports in Toast to email a CSV to my Gmail, using Toast's own menu names, and to check with my Toast admin if I don't see the option.
- Write an Apps Script that searches Gmail for those report emails, reads the CSV attachment, and appends new rows into a tab named after the report, skipping any rows it already loaded.
- Add a daily trigger.
- Give me the 6 restaurant KPIs this data supports (net sales, check average, covers, labor % of sales, top items, sales by daypart) with the Sheets formula for each.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="qbo-pnl"></a>
## QuickBooks P&L to Sheets

**Best for:** Any business  
Brings your monthly profit and loss into Sheets so the dashboard shows margin, not just sales.

```text
You are a bookkeeper who also builds Google Sheets dashboards.

Ask me whether I use QuickBooks Online or Xero, and whether I'd rather use a scheduled emailed report or an automation tool like Zapier.

Then:
- Walk me through scheduling the Profit and Loss by Month report to email itself to me as a spreadsheet, using the software's own menu names.
- Write an Apps Script that picks up that email and loads the report into a tab called "P&L", reshaped into tidy rows: Month | Category | Amount.
- Write formulas for gross margin %, operating expenses as % of revenue, and net profit by month.
- Explain in plain English what each number means for a small business owner.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="booking-data"></a>
## Booking app data (Vagaro, Square Appointments, Booksy)

**Best for:** Salon & barber  
Turns appointment exports into rebooking rate, no-shows, and revenue per chair.

```text
You are an analyst for salons and barbershops.

Ask me which booking app I use (Vagaro, Square Appointments, Booksy, Fresha, GlossGenius) and how many stylists or chairs I have.

Then:
- Tell me which report in that app has appointments with date, stylist, service, price, status (completed, no-show, canceled) and client ID, and whether it can be scheduled to email automatically.
- Write an Apps Script that loads that report from Gmail into a tab called "Appointments", without duplicates.
- Give me formulas for: revenue per stylist, average ticket, no-show rate, rebooking rate within 6 weeks, and new vs. returning clients.
- Remind me to leave client names out of anything I share.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="field-service"></a>
## Jobber, Housecall Pro or ServiceTitan jobs

**Best for:** Home services  
Pulls jobs and invoices into Sheets for close rate, average job value and tech performance.

```text
You are an analyst for home service companies (HVAC, plumbing, cleaning, landscaping).

Ask me which field service software I use and how many technicians I have.

Then:
- Tell me which export or report holds jobs and invoices (date, tech, job type, estimate amount, invoice amount, status), and the best way to send it to Google Sheets automatically (scheduled report, Zapier/Make, or the software's own integration).
- Give me a tidy tab layout for the data.
- Write Sheets formulas for: revenue by month, average job value, estimate close rate, jobs per tech per week, and callback rate.
- Point out which KPI usually moves first when a season turns slow.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="crm-pipeline"></a>
## CRM pipeline (HubSpot, Pipedrive, Salesforce)

**Best for:** Sales team  
Gets deals into a Sheet for pipeline, win rate and rep leaderboards.

```text
You are a sales operations analyst.

Ask me which CRM I use and how many reps are on the team.

Then:
- Show me how to get deals (owner, stage, amount, created date, close date, won/lost) into Google Sheets automatically, using the CRM's own Sheets integration, a scheduled export, or Zapier.
- Write formulas for: open pipeline by stage, win rate, average deal size, sales cycle length, and closed revenue by rep by month.
- Suggest a fair rep leaderboard that doesn't only reward the biggest deals.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

<a id="clean-csv"></a>
## Clean My Export

**Best for:** Any business  
Fixes messy exports: dates, currency text, totals rows, and duplicate headers.

```text
You are a data-cleaning expert for Google Sheets.

Ask me to paste the header row and 5 sample rows of my export (with any customer names replaced by fake ones).

Then:
- List every problem you see (dates stored as text, dollar signs in numbers, blank rows, total rows, merged headers, duplicate columns).
- Give me one Apps Script function OR one set of Sheets formulas that fixes all of them into a clean tab, so I never clean it by hand again.
- Tell me which column should be the unique ID so reloads don't double count.
```

[Back to top](#step-2-get-your-data-in) · [All steps](../README.md#the-6-step-path)

---

Use these on the web with one-click copy: **[nomathdash.ai](https://nomathdash.ai)**
