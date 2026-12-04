# Restore Aluminous apps from Vercel to Git

Cloud-side bulk export stopped early (API limits). **Production is unaffected.** Use this guide once on a machine where you can `vercel login`.

## Production deployment IDs (source snapshots)

| Project | READY deployment | Domains |
|---------|------------------|---------|
| `aluminous-crm` | `dpl_Bs3NJzYr8ammPttVz1JZxdBjLfpP` | sales, invoice, crm `.aluminous.in` |
| `aluminouds-quotation` | `dpl_C9wa1YJsJj74Yxbo6U68Gs9pPDDQ` | quotation.aluminous.in |

Inspect in dashboard: `https://vercel.com/aluminous-projects/<project>/deployments`

## One-time restore

```bash
npm i -g vercel
vercel login   # team: aluminous-projects

cd ~/aluminous-crm-restore
vercel link --project aluminous-crm --scope aluminous-projects
vercel pull --environment=production
git init && git add . && git commit -m "restore: from Vercel production"

cd ~/aluminous-quotation-restore
vercel link --project aluminouds-quotation --scope aluminous-projects
vercel pull --environment=production
git init && git add . && git commit -m "restore: from Vercel production"
```

Create **private** GitHub repositories, push both folders, then in Vercel connect each project to its repo (`main` branch).

## Deploy after Git is linked

- Push to `main` → automatic production deploy.
- Copy environment variables from Vercel **Project → Settings → Environment Variables** (already set on cloud; export list, never commit `.env`).

## Avoid breaking quotation again

Always deploy from a directory that contains `package.json`. Partial CLI uploads caused the 2026-12-04 failed build.