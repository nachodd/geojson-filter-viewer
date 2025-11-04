import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { EditorView } from '@codemirror/view';

interface GeoJSONEditorProps {
  value: string;
  onChange: (value: string) => void;
  onPaste?: (value: string) => void;
  isValid: boolean;
}

export const GeoJSONEditor = ({ value, onChange, onPaste, isValid }: GeoJSONEditorProps) => {
  const pasteEventHandler = EditorView.domEventHandlers({
    paste: (event) => {
      const pastedText = event.clipboardData?.getData('text');
      if (pastedText && onPaste) {
        // Let CodeMirror handle the paste, then notify parent
        setTimeout(() => {
          onPaste(pastedText);
        }, 0);
      }
    },
  });

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between bg-gray-50 border-b border-gray-200 px-4 py-2">
        <h2 className="text-sm font-semibold text-gray-700">GeoJSON</h2>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${
              isValid
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {isValid ? 'Valid' : 'Invalid'}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <CodeMirror
          value={value}
          height="100%"
          extensions={[json(), pasteEventHandler]}
          onChange={(value) => onChange(value)}
          theme="light"
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightActiveLine: true,
            foldGutter: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            highlightSelectionMatches: true,
          }}
          placeholder="Paste your GeoJSON here..."
          className={isValid ? '' : 'border-2 border-red-300'}
          style={{
            fontSize: '14px',
            fontFamily: 'ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace',
          }}
        />
      </div>
    </div>
  );
};
