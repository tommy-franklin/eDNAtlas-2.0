# Aquatic eDNAtlas Results Map

An interactive map combining the USDA Forest Service Aquatic eDNAtlas 2024
western and East/Great Plains results. The site is a static GitHub Pages app:
it queries the public ArcGIS services in the visitor's browser rather than
bundling a local copy of the results.

The map uses a wide, right-hand Map layers panel that can be collapsed to
expand the map. A welcome dialog explains basic use, links to source downloads,
and cautions users to review raw data and metadata before making management
decisions.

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
- Clickable result points with sample metadata and other species assays
  reported for the sample.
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
  - The **Clear area selections** button clears either boundary filter and
    restores the full map extent.
  - Selecting an area zooms to it and summarizes unique sampling locations,
    total eDNA analyses across species, and the number of species analyzed
    there. Species with no assay results in the area are omitted. Click species
    names in this summary to toggle them on the map while keeping the area
    filter active. Multiple species can be selected; clicking a selected name
    again deselects it. Selected species and sampling locations remain visible
    outside the boundary, with the area exterior lightly shaded; area summaries
    count only samples within it.
  - Selecting either **All** geographic-filter option restores the full map
    extent. Selecting a species zooms to its sample extent when no geographic
    filter is active.
- CSV export for the currently filtered results. With a geographic filter
  active, the export includes all species results available in that area.

## Site pages

The shared navigation links the map to supporting pages in this order:

- `about.html` explains the eDNAtlas, NGC's role, sampling workflow, and
  interpretation limits, with an editable funding-support placeholder.
- `project-highlights.html` provides three project cards with editable
  placeholders for titles, partners, species, images, and resources.
- `species-highlights.html` presents Bull Trout, Brook Trout, and Pacific
  Lamprey, selected by their result-record totals in the combined
  services on December 8, 2026. Totals are assay records rather than unique
  sampling locations. Each species has its own live map of detected (`Y`),
  not detected (`N`), and in-progress (`IP`) results, loaded by
  `species-highlights.js`.
- `contact.html` lists NGC contact information.
- `citations.html` provides eDNA/NGC and Science You Can Use (SYCU) reference
  sections, including an editable placeholder.

Species photos are locally stored under `assets/images/species/`; the page
credits USFWS photographers and links to the public-domain image records.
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

## Run locally

From the repository directory, start a local static web server:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with
Ctrl+C in the terminal.

## Publish with GitHub Pages

The workflow at `.github/workflows/pages.yml` deploys the repository root to
GitHub Pages when changes are pushed to `main` or when manually triggered.
In the repository, open **Settings → Pages** and set the deployment source to
**GitHub Actions**. After a successful deployment, GitHub shows the site URL
in the Pages settings and the deployment workflow.

Making the repository private does not necessarily make the Pages site
private. Access-restricted GitHub Pages sites require an organization using
[GitHub Enterprise Cloud](https://docs.github.com/en/enterprise-cloud/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites).
