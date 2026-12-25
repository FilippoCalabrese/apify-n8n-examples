# EU tender digest by email (n8n + TED Tender Monitor)

An n8n workflow that checks TED, the EU's official tender journal, every weekday at 8:00 and emails you the calls for competition that match your countries and CPV codes. You only get tenders you have not seen before, sorted by submission deadline, with buyer, estimated value and a link to the notice.

It calls the [TED Tender Monitor](https://apify.com/filippocalabrese/ted-tender-monitor) actor on Apify through the plain Apify REST API, so it works on any n8n instance without community nodes.

## What you need

- An Apify account and an API token (Apify Console > Settings > API & Integrations).
- An SMTP account for the email node. Swap the last node for Slack, Microsoft Teams or Google Sheets if you prefer.

## Setup

1. In n8n, go to Workflows > Import from file and pick `ted-tender-digest.n8n.json`.
2. Open "Run TED Tender Monitor" and create a Header Auth credential: name `Authorization`, value `Bearer <your Apify token>`.
3. Edit the JSON body to set your search:
   - `countries`: ISO codes of the buying countries, for example `["IT", "DE"]`. Leave it empty to search every country on TED.
   - `cpvCodes`: CPV codes. A code also matches its sub-codes, so `72000000` covers every IT service and `45000000` every construction work.
   - `keywords`: optional words searched in the full notice text, in the language of the notices.
   - `stateKey`: a name for this search. The actor remembers which tenders it already returned under that name, and `onlyNew: true` makes it skip them.
4. Set sender and recipient in "Send email", then activate the workflow.

The first run returns every match from the last `publishedSinceDays` days. After that you only receive new notices. On days with nothing new, the Code node returns no items and no email goes out.

## What one row looks like

From a real run on 25 Dec 2026 (countries IT and DE, CPV 72000000):

| Tender and buyer | CPV | Estimated value | Deadline |
|---|---|---|---|
| Projektcontrolling, Universitätsklinikum Essen (DE) | 72000000 | not disclosed | 2027-01-22 |

Each actor item also carries `procedureType`, `contractNature`, lots with their own values and deadlines, a short structured summary and links to the HTML, PDF and XML notice. `sample-output.json` has five full items.

## Cost

TED Tender Monitor is pay per event: $0.005 per tender returned. The optional AI summary (`aiSummary: true`) costs $0.02 per tender. `maxItems` caps what a single run can return and bill, so 50 tenders a day costs at most $0.25. With `onlyNew` most days return far fewer.

## Limits

- Data comes from TED only, so you will see notices above the EU thresholds and those that national buyers choose to publish there. Purely national tenders below the thresholds are often missing.
- Many notices do not disclose an estimated value. If you set `minValue` or `maxValue`, those notices are excluded.
- The workflow uses Apify's synchronous endpoint with a 240-second limit. A normal run takes about 10 seconds; for very broad searches (all countries, `maxItems` in the thousands) switch to an asynchronous run plus a webhook.

The actor is mine, by the way. Issues and feature requests go on its Apify page.
