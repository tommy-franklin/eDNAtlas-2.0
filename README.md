# Aquatic eDNAtlas Results Map

An interactive map combining the USDA Forest Service Aquatic eDNAtlas 2024
western and East/Great Plains results. The site is a static GitHub Pages app:
it queries the public ArcGIS services in the visitor's browser rather than
bundling a local copy of the results.

Home uses a static screenshot, coverage summary, and linked education and
species photo cards. It makes no map or assay requests. Explore Data uses Leaflet and Esri Leaflet with collapsible filters,
area and species summaries, and a docked sample panel. The data disclaimer
appears on first entry and remains available from the toolbar. Its acknowledgement
is stored in the visitor's browser and is versioned in `explore.html`.

## What the map includes

- One **eDNA sampling location** layer for on-grid and off-grid sampling
  locations from both services. Sample symbols stay at their map coordinates
  at wide views. At zoom level 12 and higher, only overlapping records fan
  apart with connector lines. Clicking a fanned group opens details for each
  sample record separately, including repeat samples at the same site. The
  display offsets are visual only and do not change coordinates or merge
  records or results.
- A searchable species list with each species listed once across both regions,
  grouped by taxa.
- Selectable result points at every zoom. Desktop hover previews at zoom 10
  or closer show reported assay codes. The sample panel shows metadata and
  assays from the selected record.
- Species result symbols and legends: a single-species detection (`Y`) is
  blue; not detected (`N`) is charcoal; in progress (`IP`) is amber. Multiple
  selected species use pie-chart symbols with a unique, vivid color for each
  species detected, charcoal for non-detections, and amber for in-progress
  results. Only selected species with a result at that sample get a slice;
  untested species are omitted.
- A HUC8 watershed filter grouped by HUC4 and a Forest Service filter grouped
  by region. National Forests, Grasslands, and Forest Service Regions are
  selectable. Only one geographic filter can be active at a time:
  - A selected HUC8 limits Forest Service choices to boundaries that intersect
    the watershed.
  - A selected Forest Service area limits HUC8 choices to watersheds with
    sampling locations in that area.
  - **Clear area selections** clears either boundary filter. If species remain
    selected, it fits their results. Otherwise it restores the full map extent.
  - Selecting an area zooms to it and summarizes eDNA samples, analyses, and
    species. The sample key is scoped to the service and uses the lab sample
    identifier first. Distinct lab samples at the same site count separately. Species with no assay results in the area are omitted. Click species
    names in this summary to toggle them on the map while keeping the area
    filter active. Multiple species can be selected; clicking a selected name
    again deselects it. Selected species and sampling locations remain visible
    outside the boundary, with the area exterior lightly shaded; area summaries
    count only samples within it.
  - Selecting species with no geographic filter fits the union of their
    available assay result points.
- CSV export for the currently filtered results. With a geographic filter
  active, the export includes all species results available in that area.

## Site pages

The shared navigation is Home, Explore Data, Species, Projects, Resources,
About, and Contact. Contact is the final item and opens its own page.
The citations and contact pages also remain linked from the footer.

- `index.html` is Home. The map image opens Explore Data, **What is eDNA?**
  opens About, and the Bull Trout and Candy Darter photo card opens Species.
- `explore.html` hosts the interactive map and filtered CSV export.
- `resources.html` links to the public source services, archive, interpretation
  guidance, and citations.
- `about.html` explains the eDNAtlas, NGC's role, sampling workflow, and
  interpretation limits. Funding placeholders are retained in an inert template.
- `project-highlights.html` displays a **Page under development** notice and
  links to the published Aquatic eDNAtlas project, methods, and data. Draft
  project cards are retained in an inert template.
- `species-highlights.html` presents Bull Trout, Brook Trout, and Pacific
  Lamprey, selected by their result-record totals in the combined
  services on December 8, 2026. Totals are assay records rather than unique
  sampling locations. Each species has its own live map of detected (`Y`),
  not detected (`N`), and in-progress (`IP`) results, loaded by
  `species-highlights.js`. Species links open `explore.html?species=CODE`;
  Explore Data validates the code against the loaded services.
- `contact.html` lists NGC contact information.
- `citations.html` provides eDNA/NGC and Science You Can Use (SYCU) reference
  sections, including an editable placeholder.

Species photos are locally stored under `assets/images/species/`; the page
credits USFWS photographers and links to the public-domain image records.
The Home cards use public-domain photographs. The
[Okanogan River eDNA sampling photo](https://www.fws.gov/media/collecting-edna-sample)
by Ann Grote/USFWS is a replaceable placeholder at
`assets/images/edna-field-sampling.webp`. The fish card pairs the existing
[Bull Trout photo by R. Tabor/USFWS](https://commons.wikimedia.org/wiki/File:Bull_trout_and_sockeye_salmon.png)
with [Ryan Hagerty's Candy Darter photo](https://www.fws.gov/media/candy-darter-3).
If the placeholder changes, update its alt text and credit with the image.

USDA and Forest Service logo assets are stored under
`assets/images/branding/`, alongside a National Genomics Center wordmark.

## Data sources and citation

The map retrieves sample and assay data live from the Forest Service:

- [Western 2024 results service](https://apps.fs.usda.gov/fsgisx02/rest/services/rmrs/RMRSAWAE_Aquatic_eDNAtlas_West_Results/MapServer)
- [East and Great Plains 2024 results service](https://apps.fs.usda.gov/fsgisx02/rest/services/rmrs/RMRSAWAE_Aquatic_eDNAtlas_East_Plains_Results/MapServer)
- [Forest Service administrative forest boundaries](https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_ForestSystemBoundaries_01/MapServer)
- [Forest Service regional boundaries](https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RegionBoundaries_01/MapServer)
- [USGS Watershed Boundary Dataset](https://hydro.nationalmap.gov/arcgis/rest/services/wbd/MapServer)
- [eDNAtlas species-occurrence data archive and geodatabase](https://doi.org/10.2737/RDS-2018-0010)

Results are included where data contributors have agreed to share them. For
research use, cite Young et al. (2018), *Species occurrence data from the
aquatic eDNAtlas database*, Forest Service Research Data Archive,
[doi:10.2737/RDS-2018-0010](https://doi.org/10.2737/RDS-2018-0010). Consult
the archive for data limitations and the full citation.

The map depends on these external services and an internet connection; their
availability and contents are maintained by the respective agencies.

## Home coverage screenshot and statistics

To replace the Home image, wait for the unfiltered Explore Data map to finish
loading, hide the filters, and capture the map with its attribution. Export the
crop as WebP at `assets/images/explore-map-screenshot.webp` and update its dimensions in
`index.html`.

The December 2026 snapshot uses the public West and East/Great Plains sample
layers. It counts 33,472 distinct sample keys using the same service and ID
fields as the explorer. Each sample–species pair contributes one completed
analysis if it has a Detected or Not Detected result. There were 43,572 completed
pairs and 7,872 additional in-progress pairs across 101 species codes. The
National Forests & Grasslands figure of 74 was supplied for the project. To
refresh the first three figures, run `python3 scripts/count-home-statistics.py`
from the checkout and use the public counts it prints.

## Run locally

From the repository directory, start a local static web server:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with
Ctrl+C in the terminal.

## Phase 6 verification

The December 10, 2026 local verification compared this candidate with Phase 0
commit `e2924c2`. The local map and its CSV both returned 33,472 unfiltered
records. The downloaded CSV had the same nine columns and identical row
contents as Phase 0, with a different row order. Controlled tests also
matched the Phase 0 species- and watershed-filtered CSVs and verified that two
lab samples from one site count separately. Source comparison confirmed that
sample keys, result classifications, symbol definitions, geographic filter
predicates, and CSV serialization matched the baseline.

Browser checks covered all eight pages at 320, 768, and 1280 CSS pixels,
including the fixed-height Explorer, filter and summary controls, keyboard
focus return, disclaimer access, map point selection, and species deep links.
Candy Darter returned 95 matching sample records. Havasu Canyon displayed
7 samples, 8 analyses, and 8 species after the area query settled. Timing
depends on the public services. Keyboard smoke checks do not constitute a
formal Section 508 audit. The map still uses its original OpenStreetMap
street basemap.

## Publish with GitHub Pages

The workflow at `.github/workflows/pages.yml` deploys the repository root to
GitHub Pages when changes are pushed to `main` or when manually triggered.
In the repository, open **Settings → Pages** and set the deployment source to
**GitHub Actions**. After a successful deployment, GitHub shows the site URL
in the Pages settings and the deployment workflow.

Making the repository private does not necessarily make the Pages site
private. Access-restricted GitHub Pages sites require an organization using
[GitHub Enterprise Cloud](https://docs.github.com/en/enterprise-cloud/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites).
