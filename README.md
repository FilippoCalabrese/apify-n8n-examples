# n8n workflows for Apify actors

Ready-to-import n8n workflows built on my actors in the Apify Store. Each folder has the workflow JSON, a README with setup, cost and limits, and sample output from a real run.

| Workflow | Actor | What it does |
|---|---|---|
| [ted-tender-digest](ted-tender-digest/) | [TED Tender Monitor](https://apify.com/filippocalabrese/ted-tender-monitor) | Emails new EU tenders for your countries and CPV codes every weekday at 8:00 |

The workflows call the plain Apify REST API, so they run on any n8n instance without community nodes. Bring your own Apify API token and keep it in an n8n credential, never in the workflow JSON.

License: MIT.
