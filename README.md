# UPSCALE — Agency OS

Internal operating system for the UPSCALE brand-scaling agency: clients, pipeline, tasks, research, creatives, campaigns, analytics, monthly operations, finance, meetings, files and an AI assistant — in one place.

Static single-page app (no build step) + Supabase (Postgres, Auth, Storage).

## Files

| File | |
|---|---|
| `index.html` · `style.css` · `app.js` | The app |
| `logo.png` · `favicon.png` | Brand assets |
| `supabase/schema.sql` | Database schema, RLS and storage bucket |
| `vercel.json` | Security headers for Vercel |
| `tools/` | Standalone offline HTML files (Client Playbook, Clients System) |

## Sections

01 Overview · 02 Clients · 03 Leads & Pipeline · 04 Tasks & Projects (Kanban / Calendar / List) · 05 Brand Research · 06 Creative Library · 07 Campaigns · 08 Analytics · 09 Monthly Operations · 10 Financial Management · 11 Meetings & Notes · 12 Files & Resources · 13 AI Assistant · 14 Settings

Plus: global search (`/`), quick add, notifications, activity log, recurring tasks, client timeline, templates, document storage, time tracking.

## Automations

- Client moves to **Contract Signed / Onboarding** → onboarding tasks (from the template) + first contract record are created.
- New month → a **Monthly Operations** cycle is created for every active client.
- Recurring task completed → the next one is created.
- Contract ending within N days (Settings) → alert on Overview + notifications.
- Overdue tasks, today's meetings, overdue payments and due follow-ups → notifications.
- "Generate invoices" → a pending payment per active client for the month.

## Setup

1. Supabase project `upscale-os` already has the schema from `supabase/schema.sql`.
2. In Supabase → Authentication → URL Configuration, set **Site URL** to the deployed URL.
3. Deploy the repo root on Vercel (Framework: Other, no build command).
4. Open the site and create the first account — it becomes the admin. Any later account stays pending.

## AI Assistant

Add an Anthropic API key in Settings. It is stored only in the browser on that device (localStorage), never in the database. The assistant sends the selected client's data with an instruction to use only that data.
