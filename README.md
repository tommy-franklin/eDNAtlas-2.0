# Aquatic eDNAtlas Explore Data

This standalone version serves Explore Data at `index.html`. It includes the
map, filters, sample details, disclaimer, and CSV export. The agency branding
and public data sources are retained. The header shows disabled buttons for the other eDNAtlas pages.
Filters and layers open by default. The December 2026 dataset snapshot appears directly in the toolbar
on desktop and mobile. Official agency and data source links are available in the map help
and disclaimer.

The standalone branch is based on the production baseline. Its scientific map and sample counting logic match the full redesign in
draft pull request #12. This branch can be
reviewed independently of that pull request.

## Local preview

Run `python3 -m http.server 8766 --bind 127.0.0.1` from this checkout and open
[the standalone preview](http://127.0.0.1:8766/). An internet connection is
needed for the public Forest Service and USGS data and map tiles. Press Ctrl+C
to stop the preview.

The Pages workflow targets `main` on pushes. Publish only after an explicit
decision about which version and where to publish it.
