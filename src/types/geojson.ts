export type GeometryType = 'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon';

export interface GeoJSONFeature {
  type: 'Feature';
  geometry: {
    type: GeometryType;
    coordinates: number[] | number[][] | number[][][] | number[][][][];
  };
  properties?: Record<string, unknown>;
}

export interface GeoJSONFeatureCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

export type GeoJSONData = GeoJSONFeature | GeoJSONFeatureCollection;
