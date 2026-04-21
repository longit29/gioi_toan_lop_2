export default function StarRating({ stars, total = 3, size = 'md', animate = false }) {
  const sizes = { sm: 'text-xl', md: 'text-4xl', lg: 'text-6xl' }

  return (
    <div className="flex gap-2 items-center justify-center">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`${sizes[size]} transition-all duration-300 ${
            animate ? 'star-pop' : ''
          }`}
          style={{
            animationDelay: animate ? `${i * 0.2}s` : '0s',
            filter: i < stars ? 'none' : 'grayscale(100%) opacity(0.3)',
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  )
}
