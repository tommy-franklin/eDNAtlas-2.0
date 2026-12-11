# Aquatic eDNAtlas partner preview

This temporary, map-only version opens at `index.html`. It includes the map,
filters, sample details, and CSV export. The other page buttons are disabled.

Filters and layers open by default on desktop and start collapsed when the map
uses its narrow layout (1,050 pixels wide or less). Use the arrow tab to toggle
the panel. The toolbar shows four totals: eDNA samples, species analyses,
species, and National Forests & Grasslands. On a first visit, the Partner preview
Data Disclaimer opens automatically. Choose **Continue to Map** to dismiss it.
The **Data Disclaimer** button opens it again.

## Local preview

Run `python3 -m http.server 8766 --bind 127.0.0.1` from this checkout and open
[the local preview](http://127.0.0.1:8766/). An internet connection is needed for
the public Forest Service and USGS data and map tiles. Press Ctrl+C to stop the
preview.

## Publish or restore the public site

1. Open [Deploy GitHub Pages](https://github.com/tommy-franklin/eDNAtlas-2.0/actions/workflows/pages.yml)
   and select **Run workflow**.
2. Choose `codex/temporary-explore-only` to publish the partner preview. Choose
   `codex/live-site-backup-2026-12-10` to restore the previous public site.
3. Select **Run workflow** again. After the green check appears, open the public
   site in a private browser window and verify the expected version loads.

A push to `main` also triggers a Pages deployment. The full redesign is tracked
separately in [draft PR #12](https://github.com/tommy-franklin/eDNAtlas-2.0/pull/12).
