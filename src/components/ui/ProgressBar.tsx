interface ProgressBarProps {
  value: number; // 0 to 100
  label?: string;
  showLabel?: boolean;
}

function getColorClass(value: number): string {
  if (value >= 80) return 'bg-green-500';
  if (value >= 60) return 'bg-blue-500';
  if (value >= 40) return 'bg-yellow-500';
  return 'bg-red-400';
}

export function ProgressBar({ value, label, showLabel = true }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {(label || showLabel) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-sm font-medium text-gray-600">{label}</span>}
          {showLabel && (
            <span className="text-sm font-bold" style={{ color: clamped >= 80 ? '#16a34a' : clamped >= 60 ? '#2563eb' : '#ca8a04' }}>
              {clamped.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-3 rounded-full transition-all duration-700 ease-out ${getColorClass(clamped)}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
