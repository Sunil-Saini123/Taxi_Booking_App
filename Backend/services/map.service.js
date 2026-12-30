const captainModel = require("../models/captain.model");

async function getGeoapifyResults(endpoint, params) {
  const apiKey = process.env.GEOAPIFY_API_KEY;
  if (!apiKey) {
    throw new Error("Geoapify API key is not configured");
  }

  const url = new URL(`https://api.geoapify.com/v1/geocode/${endpoint}`);
  url.searchParams.set("format", "json");
  url.searchParams.set("apiKey", apiKey);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geoapify error: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data.results)) {
    throw new Error("Unexpected Geoapify response");
  }

  return data.results;
}

module.exports.getCoordinatesFromAddress = async (address) => {
  if (!address) {
    throw new Error("Address is required");
  }

  const results = await getGeoapifyResults("search", {
    text: address,
    limit: "1",
  });
  const place = results[0];

  if (!place) {
    throw new Error("Address not found");
  }

  return {
    lat: Number(place.lat),
    lon: Number(place.lon),
  };
};

module.exports.getAddressSuggestions = async (query) => {
  if (!query || query.trim().length < 3) {
    throw new Error("Query too short");
  }

  const results = await getGeoapifyResults("autocomplete", {
    text: query.trim(),
    limit: "5",
  });

  return results.map((place) => ({
    label: place.formatted,
    lat: Number(place.lat),
    lon: Number(place.lon),
  }));
};


module.exports.getDistanceAndTime = async (origin, destination, mode = "driving-car") => {
  if (!origin || !destination) {
    throw new Error("Both 'from' and 'to' addresses are required");
  }

  const fromCoords = await this.getCoordinatesFromAddress(origin);
  if (!fromCoords) {
    throw new Error(`Origin address not found: ${origin}`);
  }

  const toCoords = await this.getCoordinatesFromAddress(destination);
  if (!toCoords) {
    throw new Error(`Destination address not found: ${destination}`);
  }

  const apiKey = process.env.OpenRouteKey;
  const url = `https://api.heigit.org/openrouteservice/v2/directions/${mode}`;

  const routeRes = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      coordinates: [
        [fromCoords.lon, fromCoords.lat],
        [toCoords.lon, toCoords.lat],
      ],
    }),
  });

  const routeData = await routeRes.json();

  if (!routeData || !routeData.routes || routeData.routes.length === 0) {
    throw new Error("Route not found");
  }

  const summary = routeData.routes[0].summary;

  return {
    origin,
    destination,
    origin_coord: fromCoords,
    destination_coord: toCoords,
    distance_km: (summary.distance / 1000).toFixed(2),
    duration_min: (summary.duration / 60).toFixed(2),
    // geometry: routeData.routes[0].geometry, // Uncomment if needed for maps
  };
};

module.exports.getCaptainInRadius = async (ltd, lng, radius, vehicleType) => {
  const captains = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [[ltd, lng], radius / 6371], // radius in radians
      },
    },
    "vehicle.type": vehicleType, // filter by type: "auto", "moto", "taxi"
  });

  return captains;
};
