(function () {
  const services = [
    "https://apps.fs.usda.gov/fsgisx02/rest/services/rmrs/RMRSAWAE_Aquatic_eDNAtlas_West_Results/MapServer",
    "https://apps.fs.usda.gov/fsgisx02/rest/services/rmrs/RMRSAWAE_Aquatic_eDNAtlas_East_Plains_Results/MapServer"
  ];
  const pageSize = 2000;
  const statusColors = {
    Y: "#1677d2",
    N: "#263238",
    IP: "#e68613"
  };
  const highlights = Array.from(document.querySelectorAll(".species-map[data-species]")).map(function (element) {
    return {
      code: element.dataset.species,
      statusElement: document.getElementById(element.id.replace("map-", "status-")),
      map: L.map(element, { preferCanvas: true }).fitBounds([[24, -126], [50, -66]])
    };
  });

  highlights.forEach(function (highlight) {
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }).addTo(highlight.map);
  });

  async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("The eDNAtlas service returned HTTP " + response.status);
    }
    const data = await response.json();
    if (data.error) {
      throw new Error(data.error.message || "The eDNAtlas service returned an error.");
    }
    return data;
  }

  async function loadSampleLayers(root) {
    const metadata = await fetchJson(root + "?f=pjson");
    if (!Array.isArray(metadata.layers)) {
      throw new Error("The eDNAtlas service did not provide its layer list.");
    }
    const layers = metadata.layers.filter(function (layer) {
      return layer.type === "Feature Layer"
        && (/sampling sites spaced at 1-km intervals/i.test(layer.name)
          || /samples collected off the eDNAtlas 1-km grid/i.test(layer.name));
    });
    if (layers.length === 0) {
      throw new Error("No eDNAtlas sample layers were found in " + root);
    }
    const details = await Promise.all(layers.map(async function (layer) {
      const layerMetadata = await fetchJson(root + "/" + layer.id + "?f=pjson");
      return {
        id: layer.id,
        fields: new Set((layerMetadata.fields || []).map(function (field) {
          return field.name;
        }))
      };
    }));
    return details;
  }

  async function querySpecies(root, layer, code) {
    if (!layer.fields.has(code)) {
      return [];
    }
    const endpoint = root + "/" + layer.id + "/query";
    const where = code + " IN ('Y','N','IP')";
    const countParameters = new URLSearchParams({
      f: "json",
      where: where,
      returnCountOnly: "true"
    });
    const countData = await fetchJson(endpoint + "?" + countParameters.toString());
    if (!Number.isInteger(countData.count) || countData.count < 0) {
      throw new Error("The eDNAtlas service returned an invalid result count.");
    }
    const pageCount = Math.ceil(countData.count / pageSize);
    const outFields = ["OBJECTID", "HUC8", "HUC8_Name", "ID_Tag", "eDNA_ID", code]
      .filter(function (field) {
        return layer.fields.has(field);
      }).join(",");
    const pages = [];
    for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
      const offset = pageIndex * pageSize;
      const parameters = new URLSearchParams({
        f: "geojson",
        where: where,
        outFields: outFields,
        returnGeometry: "true",
        resultOffset: String(offset),
        resultRecordCount: String(pageSize),
        orderByFields: "OBJECTID"
      });
      pages.push(fetchJson(endpoint + "?" + parameters.toString()));
    }
    const results = await Promise.all(pages);
    return results.reduce(function (features, page) {
      if (!Array.isArray(page.features)) {
        throw new Error("The eDNAtlas service returned an invalid feature page.");
      }
      return features.concat(page.features);
    }, []);
  }

  function addResultsToMap(highlight, features) {
    const renderer = L.canvas({ padding: 0.5 });
    const resultLayer = L.geoJSON(features, {
      pointToLayer: function (feature, latlng) {
        const status = String((feature.properties || {})[highlight.code] || "").toUpperCase();
        return L.circleMarker(latlng, {
          renderer: renderer,
          radius: 3.2,
          color: "#fff",
          weight: 0.7,
          fillColor: statusColors[status] || statusColors.N,
          fillOpacity: 0.9
        });
      },
      onEachFeature: function (feature, layer) {
        const properties = feature.properties || {};
        const status = String(properties[highlight.code] || "").toUpperCase();
        const popup = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = highlight.code + " eDNA result";
        const result = document.createElement("p");
        result.textContent = "Status: " + status;
        popup.append(title, result);
        if (properties.HUC8 || properties.HUC8_Name) {
          const watershed = document.createElement("p");
          watershed.textContent = [properties.HUC8_Name, properties.HUC8]
            .filter(Boolean).join(" · ");
          popup.appendChild(watershed);
        }
        layer.bindPopup(popup);
      }
    }).addTo(highlight.map);
    const bounds = resultLayer.getBounds();
    if (bounds.isValid()) {
      highlight.map.fitBounds(bounds, { padding: [18, 18], maxZoom: 5 });
    }
  }

  async function loadHighlight(highlight, sampleLayers) {
    highlight.statusElement.textContent = "Loading sample results from the Forest Service services…";
    const recordsByService = await Promise.all(services.map(async function (root, serviceIndex) {
      return Promise.all(sampleLayers[serviceIndex].map(function (layer) {
        return querySpecies(root, layer, highlight.code);
      })).then(function (layerResults) {
        return layerResults.reduce(function (records, layerRecords) {
          return records.concat(layerRecords);
        }, []);
      });
    }));
    const features = recordsByService.reduce(function (records, serviceRecords) {
      return records.concat(serviceRecords);
    }, []);
    const counts = { Y: 0, N: 0, IP: 0 };
    features.forEach(function (feature) {
      const status = String((feature.properties || {})[highlight.code] || "").toUpperCase();
      if (Object.prototype.hasOwnProperty.call(counts, status)) {
        counts[status] += 1;
      }
    });
    addResultsToMap(highlight, features);
    const total = counts.Y + counts.N + counts.IP;
    highlight.statusElement.textContent = total.toLocaleString()
      + " result records loaded: " + counts.Y.toLocaleString() + " detected, "
      + counts.N.toLocaleString() + " not detected, and "
      + counts.IP.toLocaleString() + " in progress. Click a point for its result.";
  }

  Promise.all(services.map(loadSampleLayers)).then(function (sampleLayers) {
    return Promise.all(highlights.map(function (highlight) {
      return loadHighlight(highlight, sampleLayers).catch(function (error) {
        console.error("Unable to load " + highlight.code + " highlights:", error);
        highlight.statusElement.textContent = "Unable to load this species' results: " + error.message;
      });
    }));
  }).catch(function (error) {
    console.error("Unable to initialize the species highlight maps:", error);
    highlights.forEach(function (highlight) {
      highlight.statusElement.textContent = "Unable to load map layers: " + error.message;
    });
  });
})();
