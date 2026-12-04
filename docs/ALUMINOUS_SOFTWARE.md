# Aluminous internal software

This marketing repo (`mainwebsite`) is separate from your **quotation**, **sales CRM**, and **invoice** apps. Those run on Vercel under team **Aluminous' projects**.

## Production URLs

| App | URL |
|-----|-----|
| Quotations / ERP | https://quotation.aluminous.in |
| Sales CRM | https://sales.aluminous.in |
| GST invoices | https://invoice.aluminous.in |
| CRM (factory) | https://crm.aluminous.in |

## Vercel projects

- `aluminouds-quotation` → quotation.aluminous.in
- `aluminous-crm` → sales + invoice + crm subdomains

Dashboard: https://vercel.com/aluminous-projects

## Recovering source code

Source is restored from the last **READY** Vercel deployment (CLI uploads) into:

- `aluminous-crm` → GitHub `ritiksachdeva1512-create/aluminous-crm` (when push completes)
- `aluminouds-quotation` → GitHub `ritiksachdeva1512-create/aluminouds-quotation`

After Git is linked, every `git push` to `main` triggers an automatic Vercel deploy.

## Cursor chats

Chats are per folder. Search all projects: **Agents Window** → `Ctrl+K` → `quotation`, `invoice`, `CRM`.

A personal index is saved at your Cursor user store: `aluminous-software-index.md`.

## Safe deploy

Always deploy from the **full app folder** (must contain `package.json`). A partial upload breaks production builds.