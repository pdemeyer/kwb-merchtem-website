KWB Merchtem website.

alles installeren:
- npm install

Lokaal starten:
- gatsby develop

Content beheren via Sveltia CMS:
- Open `/admin/` op de website.
- Meld je aan met je eigen GitHub Personal Access Token. Elke redacteur heeft GitHub-schrijfrechten op deze repository nodig; gebruik een fine-grained token dat alleen toegang heeft tot deze repository en `Contents: Read and write`.
- Het token wordt door Sveltia CMS in de lokale browseropslag bewaard. Deel geen tokens en trek ze in wanneer ze niet meer nodig zijn.
- Opslaan maakt rechtstreeks een commit op `main`. De bestaande Azure Static Web Apps-workflow bouwt en publiceert die wijzigingen.

De CMS-configuratie staat in `static/admin/config.yml`. De lokale editor op `http://localhost:8000/admin/` gebruikt dezelfde GitHub-configuratie; opslaan daar commit dus ook rechtstreeks naar `main`.
