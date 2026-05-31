# Melbourne Global Pathways Decision Dashboard

A static, browser-based prototype dashboard for University of Melbourne decision makers assessing transnational education (TNE), dual degrees, joint degrees, structured transfer, articulation pathways, and joint institute opportunities.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## What is included

- Market attractiveness tab with risk-adjusted country rankings.
- Institution short-list tab with searchable partner scoring.
- Discipline tab mapping degrees to appropriate pathway models.
- Editable portfolio tab with local browser persistence.
- Evidence tab listing source systems to connect in a production implementation.

The current dataset is a curated seed dataset intended for executive workshops. A production deployment should replace static values in `data.js` with automated refreshes from source APIs, licensed ranking datasets, and University CRM/partnership records.
