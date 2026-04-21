export default function Badge({ badge, isNew = false }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl p-4 border-2 transition-all ${
        isNew
          ? 'bg-yellow-50 border-yellow-400 bounce-in'
          : 'bg-white border-gray-200'
      }`}
    >
      <span className="text-4xl">{badge.emoji}</span>
      <div>
        <div className="font-extrabold text-gray-800">{badge.name}</div>
        <div className="text-sm text-gray-500">{badge.description}</div>
      </div>
      {isNew && (
        <span className="ml-auto text-xs font-bold text-yellow-600 bg-yellow-200 rounded-full px-2 py-1">
          MỚI!
        </span>
      )}
    </div>
  )
}
