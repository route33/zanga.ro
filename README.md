# zanga.ro

Pagina [zanga.ro](https://zanga.ro): HTML, CSS și puțin JavaScript, fără biblioteci și fără nimic încărcat din altă parte.

- `pagina/` – tot ce ajunge pe internet
- `.github/workflows/pagina.yml` – la fiecare commit pe `master`, urcă `pagina/` la Cloudflare Pages, cu wrangler

Fluxul are nevoie de două secrete în GitHub (Settings → Secrets and variables → Actions): `CLOUDFLARE_API_TOKEN`, cu dreptul *Cloudflare Pages: Edit*, și `CLOUDFLARE_ACCOUNT_ID`.

Fontul este [Source Sans 3](https://github.com/adobe-fonts/source-sans), licență SIL OFL 1.1. Numele și siglele Zanga și CriptAlo nu pot fi refolosite.
