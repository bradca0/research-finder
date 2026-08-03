# research-finder

A searchable directory of academic research labs, built to make cold-emailing
professors less painful. Browse 100 labs across 15 fields and 35 universities,
filter by field or institution, and open a lab profile with its principal
investigator, research focus, and contact address.

**Live:** https://research-finder-drab.vercel.app

## Why

Finding a lab to reach out to normally means trawling a dozen university
department pages that are each organised differently. The useful facts — who
runs the lab, what it actually works on, and how to contact them — are the same
every time, so they belong in one place with a consistent shape.

## What it does

- **Browse** all 100 labs, each with its PI, university, field, topic tags, and a
  one-line description of the research.
- **Search** by lab name, principal investigator, or university.
- **Filter** by field — Computer Science, Neuroscience, Physics, Economics,
  Mathematics, Public Policy, and ten others.
- **Open a profile** for any lab to see its full detail and contact address.

## Running it

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production bundle
```

React (Create React App), no backend — the lab data is a static module in
`src/labsData.js`, so the whole thing deploys as a static site.

## Structure

```
src/
  App.js         routing and shared state
  LabsScreen.js  list, search, and field filtering
  ProfileScreen.js  single-lab detail view
  labsData.js    the 100-lab dataset
```

## Limitations

The dataset is hand-curated and static, so it goes stale as faculty move and
labs change focus; refreshing it means editing `labsData.js`. Contact addresses
are the publicly listed university ones. Coverage skews toward large US research
universities, which is where the listings were easiest to verify, not a judgement
about where good work happens.
