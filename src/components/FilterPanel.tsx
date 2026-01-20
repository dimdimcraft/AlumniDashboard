import { ChevronDown } from 'lucide-react';

interface FilterPanelProps {
  selectedAlumni: string;
  onAlumniChange: (alumni: string) => void;
}

const alumniOptions = ['ALM-1081', 'ALM-1082', 'ALM-1083', 'ALM-1084', 'ALM-1085'];

export function FilterPanel({ selectedAlumni, onAlumniChange }: FilterPanelProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-gray-700">Select Alumni_ID</label>
      <div className="relative">
        <select
          value={selectedAlumni}
          onChange={(e) => onAlumniChange(e.target.value)}
          className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-gray-700 hover:border-[#4F6DFF] focus:outline-none focus:ring-2 focus:ring-[#4F6DFF] focus:border-transparent transition-colors cursor-pointer"
        >
          {alumniOptions.map((alumni) => (
            <option key={alumni} value={alumni}>
              {alumni}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
      </div>
    </div>
  );
}
