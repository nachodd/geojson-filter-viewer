import { GeoJSONData, GeoJSONFeatureCollection, GeometryType } from '../types/geojson';

export const parseGeoJSON = (text: string): GeoJSONData | null => {
  try {
    const parsed = JSON.parse(text);
    if (parsed.type === 'FeatureCollection' || parsed.type === 'Feature') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

export const normalizeToFeatureCollection = (data: GeoJSONData): GeoJSONFeatureCollection => {
  if (data.type === 'FeatureCollection') {
    return data;
  }
  return {
    type: 'FeatureCollection',
    features: [data],
  };
};

export const filterByGeometryType = (
  data: GeoJSONData,
  selectedTypes: Set<GeometryType>
): GeoJSONFeatureCollection => {
  const featureCollection = normalizeToFeatureCollection(data);

  if (selectedTypes.size === 0) {
    return featureCollection;
  }

  return {
    type: 'FeatureCollection',
    features: featureCollection.features.filter((feature) =>
      selectedTypes.has(feature.geometry.type)
    ),
  };
};

export const getAvailableGeometryTypes = (data: GeoJSONData): GeometryType[] => {
  const featureCollection = normalizeToFeatureCollection(data);
  const types = new Set<GeometryType>();

  featureCollection.features.forEach((feature) => {
    types.add(feature.geometry.type);
  });

  return Array.from(types).sort();
};

export const DEFAULT_GEOJSON = `{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-122.4194, 37.7749]
      },
      "properties": {
        "name": "San Francisco"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [-122.4194, 37.7749],
          [-122.4089, 37.7849],
          [-122.3989, 37.7949]
        ]
      },
      "properties": {
        "name": "Sample Path"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-122.43, 37.77],
          [-122.41, 37.77],
          [-122.41, 37.79],
          [-122.43, 37.79],
          [-122.43, 37.77]
        ]]
      },
      "properties": {
        "name": "Sample Area"
      }
    }
  ]
}`;
