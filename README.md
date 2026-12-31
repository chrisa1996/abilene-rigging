# Abilene Rigging

Public lead-generation site for machinery rigging and heavy equipment moving quotes in Abilene, TX and the Big Country.

## Configuration

Edit `src/lib/site.ts` to change:

- business name
- canonical domain (`https://abilenerigging.com`)
- phone display and `tel:` link
- lead notification email (`leadNotifyEmail`, default `chris@strtupboost.com`)

Quote requests always save to the database. After a successful save, the app notifies `LEAD_NOTIFY_EMAIL` (or `chris@strtupboost.com` when that variable is unset).

Set any of these in the published app secrets when you want outbound notifications:

- `LEAD_WEBHOOK_URL` — POST the lead JSON to an external webhook
- `RESEND_API_KEY` — send the lead email through Resend
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — send the lead email through SMTP
- `LEAD_FROM_EMAIL` — optional From address for Resend or SMTP

If no webhook or email transport is configured, the form still succeeds and the lead stays in the database.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Leads are stored in local PGlite (`.pglite/`) when `DATABASE_URL` is unset. Published hosting uses Postgres.

## Quote form

`POST /api/leads` stores:

- Name, Company, Phone, Email
- Service Needed
- Equipment Description & Approx. Weight
- Jobsite City/ZIP
- Target Timeline
- Project Notes

The confirmation screen returns a reference ID such as `AR-1A2B3C4D`.

## IndexNow

The site hosts an IndexNow key file at `https://abilenerigging.com/db7b9008a62f4fa7f195258abb84b424.txt`. After a production deploy, resubmit every sitemap URL with:

```bash
npm run indexnow
```

That script reads `https://abilenerigging.com/sitemap.xml` and POSTs the URL list to `https://api.indexnow.org/indexnow`. No account is required. Override `INDEXNOW_SITEMAP`, `INDEXNOW_HOST`, or `INDEXNOW_ENDPOINT` if you need to resubmit a different host.
