# Combined eDNAtlas Results

A static GitHub Pages site with one interactive map combining the USDA Forest
Service's western and East/Great Plains Aquatic eDNAtlas results services.
The map displays all grid and off-grid sampling locations from the western and
East/Great Plains services in one default layer, **eDNA sampling location**.
Visitors can search and toggle species and the combined location layer.
Each species appears once in the layer list; selecting it displays matching
sample results from both regions as individual points without clustering.
Species controls are grouped by taxa. The map opens at the full extent of all
sampling locations; choosing either "All" geographic-filter option restores it.
Filter by HUC8 watershed (grouped by HUC4) or by National Forest/Grassland
(grouped by Forest Service Region); Forest Service Regions are selectable too.
Only one geographic filter can be active at a time, and each filter narrows
the other dropdown to areas containing sampling locations. Selecting a forest
or region zooms to its boundary; the area summary reports unique sampling
locations and counts for every species with assay results there, including
detections, non-detections, and in-progress results. The map includes USFS
administrative forest and regional boundaries, recognizes `IP` assay results
as in-progress, and can export the currently filtered sample results as CSV.
Click a result point to view its collection metadata and reported results for
other species. Single-species maps use blue for detections and black for
non-detections, with amber for in-progress results; multi-species selections
use per-species pie slices, with gray for results that were not assayed.

## Run locally

Open `index.html` in a browser. The map uses Leaflet to query the Forest Service
ArcGIS REST services and OpenStreetMap tiles for the basemap. An internet
connection is required.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the repository root to
GitHub Pages on pushes to `main` or when manually triggered. In the repository
settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The REST services are maintained externally by the Forest Service. The
geodatabase archive and recommended citation are linked from the site.
Watershed names are from the USGS Watershed Boundary Dataset.
