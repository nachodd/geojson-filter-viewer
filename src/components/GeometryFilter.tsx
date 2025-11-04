import { GeometryType } from '../types/geojson';
import { Filter, RotateCcw } from 'lucide-react';

interface GeometryFilterProps {
  availableTypes: GeometryType[];
  selectedTypes: Set<GeometryType>;
  onToggleType: (type: GeometryType) => void;
  onSelectAll: () => void;
  onSelectNone: () => void;
  onReset: () => void;
}

export const GeometryFilter = ({
  availableTypes,
  selectedTypes,
  onToggleType,
  onSelectAll,
  onSelectNone,
  onReset,
}: GeometryFilterProps) => {
  return (
    <div className="bg-white border-b border-gray-200 p-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Filter className="w-4 h-4" />
          <span>Filter by geometry:</span>
        </div>

        <div className="flex gap-2 flex-wrap flex-1">
          {availableTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer transition-colors text-sm"
            >
              <input
                type="checkbox"
                checked={selectedTypes.has(type)}
                onChange={() => onToggleType(type)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700">{type}</span>
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className="px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
          >
            All
          </button>
          <button
            onClick={onSelectNone}
            className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            None
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50 rounded-md transition-colors"
            title="Reset to original GeoJSON"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
