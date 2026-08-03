# research-finder

Searchable directory of 100 academic research labs across 15 fields and 35 universities.
Built to make cold-emailing professors less painful.

**Live:** https://research-finder-drab.vercel.app

Finding a lab normally means trawling a dozen department pages that are each organised
differently. The useful facts — who runs it, what it works on, how to contact them — are
the same every time, so they belong in one place with one shape.

## Features

- Browse all 100 labs with PI, university, field, topic tags, and a one-line research summary
- Search by lab name, PI, or university
- Filter by field — CS, Neuroscience, Physics, Economics, Math, Public Policy, and 9 more
- Open any lab for full detail and contact address

## Run it

```bash
npm install
npm start        # localhost:3000
npm run build
```

React, no backend. Lab data is a static module in `src/labsData.js`, so it deploys as a
static site.

```
src/
  App.js            routing and shared state
  LabsScreen.js     list, search, field filtering
  ProfileScreen.js  single-lab detail
  labsData.js       the dataset
```

## Limitations

Dataset is hand-curated and static — it goes stale as faculty move, and refreshing means
editing `labsData.js`. Contacts are publicly listed university addresses. Coverage skews
toward large US research universities, which is where listings were easiest to verify, not
a claim about where good work happens.
