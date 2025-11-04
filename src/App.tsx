import { useState, useEffect, useRef } from 'react';
import { GeoJSONEditor } from './components/GeoJSONEditor';
import { MapView } from './components/MapView';
import { GeometryFilter } from './components/GeometryFilter';
import { GeometryType, GeoJSONData, GeoJSONFeatureCollection } from './types/geojson';
import {
  parseGeoJSON,
  filterByGeometryType,
  getAvailableGeometryTypes,
  DEFAULT_GEOJSON,
} from './utils/geojsonUtils';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

function App() {
  const [geoJsonText, setGeoJsonText] = useState(DEFAULT_GEOJSON);
  const [originalGeoJSON, setOriginalGeoJSON] = useState(DEFAULT_GEOJSON);
  const [originalParsedData, setOriginalParsedData] = useState<GeoJSONData | null>(null);
  const [isValid, setIsValid] = useState(true);
  const [availableTypes, setAvailableTypes] = useState<GeometryType[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<Set<GeometryType>>(new Set());
  const [filteredData, setFilteredData] = useState<GeoJSONFeatureCollection | null>(null);
  const isFilteringRef = useRef(false);

  // Initialize with default data
  useEffect(() => {
    const parsed = parseGeoJSON(DEFAULT_GEOJSON);
    if (parsed) {
      setOriginalParsedData(parsed);
      const types = getAvailableGeometryTypes(parsed);
      setAvailableTypes(types);
      setSelectedTypes(new Set(types));
    }
  }, []);

  // Validate current text
  useEffect(() => {
    const parsed = parseGeoJSON(geoJsonText);
    setIsValid(parsed !== null);
  }, [geoJsonText]);

  // Update filtered data and editor text when filters change
  useEffect(() => {
    if (originalParsedData) {
      const filtered = filterByGeometryType(originalParsedData, selectedTypes);
      setFilteredData(filtered);

      // Update the editor to show filtered GeoJSON only when filtering
      if (isFilteringRef.current) {
        const filteredText = JSON.stringify(filtered, null, 2);
        setGeoJsonText(filteredText);
        isFilteringRef.current = false;
      }
    } else {
      setFilteredData(null);
    }
  }, [selectedTypes, originalParsedData]);

  const handleGeoJSONChange = (value: string) => {
    setGeoJsonText(value);
  };

  const handlePaste = (pastedText: string) => {
    // When user pastes, set this as the original/source data
    const parsed = parseGeoJSON(pastedText);
    if (parsed) {
      setOriginalGeoJSON(pastedText);
      setOriginalParsedData(parsed);

      // Get all geometry types from the pasted data
      const types = getAvailableGeometryTypes(parsed);
      setAvailableTypes(types);

      // Select all types by default
      setSelectedTypes(new Set(types));
    }
  };

  const handleToggleType = (type: GeometryType) => {
    isFilteringRef.current = true;
    setSelectedTypes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(type)) {
        newSet.delete(type);
      } else {
        newSet.add(type);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    isFilteringRef.current = true;
    setSelectedTypes(new Set(availableTypes));
  };

  const handleSelectNone = () => {
    isFilteringRef.current = true;
    setSelectedTypes(new Set());
  };

  const handleReset = () => {
    // Reset to the original pasted GeoJSON
    setGeoJsonText(originalGeoJSON);
    const parsed = parseGeoJSON(originalGeoJSON);
    if (parsed) {
      setOriginalParsedData(parsed);
      const types = getAvailableGeometryTypes(parsed);
      setAvailableTypes(types);
      setSelectedTypes(new Set(types));
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold">GeoJSON Viewer</h1>
        <p className="text-sm text-blue-100 mt-1">
          Paste your GeoJSON and filter features by geometry type
        </p>
      </header>

      <div className="flex-1 overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={50} minSize={30}>
            <div className="h-full flex flex-col border-r border-gray-200">
              {availableTypes.length > 0 && (
                <GeometryFilter
                  availableTypes={availableTypes}
                  selectedTypes={selectedTypes}
                  onToggleType={handleToggleType}
                  onSelectAll={handleSelectAll}
                  onSelectNone={handleSelectNone}
                  onReset={handleReset}
                />
              )}
              <div className="flex-1 overflow-hidden">
                <GeoJSONEditor
                  value={geoJsonText}
                  onChange={handleGeoJSONChange}
                  onPaste={handlePaste}
                  isValid={isValid}
                />
              </div>
            </div>
          </Panel>

          <PanelResizeHandle className="w-2 bg-gray-100 hover:bg-blue-200 transition-colors cursor-col-resize" />

          <Panel defaultSize={50} minSize={30}>
            <MapView data={filteredData} />
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}

export default App;
