export default function ProgressBar({ current, total }) {
  const pct = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm font-bold text-gray-500 mb-1">
        <span>Câu {current}/{total}</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #4ECDC4, #45B7D1)',
          }}
        />
      </div>
      {/* Dot indicators */}
      <div className="flex justify-between mt-2">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i < current
                ? 'bg-mint scale-110'
                : i === current
                ? 'bg-sky ring-2 ring-sky ring-offset-1'
                : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
