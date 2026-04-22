import { useNavigate } from 'react-router-dom'
import CoinCounter from '../ui/CoinCounter'
import { getTotalCoins } from '../../utils/progressStore'

export default function Header({ title, breadcrumbs, showBack = false, showCoins = true, muted, onToggleMute }) {
  const navigate = useNavigate()
  const coins = getTotalCoins()

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            aria-label="Quay lại"
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
          >
            ←
          </button>
        )}
        <h1 className="font-extrabold text-gray-800 leading-tight max-w-[220px]">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <span className="flex flex-col">
              {breadcrumbs.length > 1 && (
                <span className="text-[10px] font-normal text-gray-400 truncate">
                  {breadcrumbs.slice(0, -1).join(' › ')}
                </span>
              )}
              <span className="text-sm font-extrabold truncate">
                {breadcrumbs[breadcrumbs.length - 1]}
              </span>
            </span>
          ) : (
            <span className="text-lg truncate">{title || '🐰 Giỏi Toán Lớp 2'}</span>
          )}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {showCoins && <CoinCounter coins={coins} />}
        {onToggleMute && (
          <button
            onClick={onToggleMute}
            aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg transition-colors"
          >
            {muted ? '🔇' : '🔊'}
          </button>
        )}
      </div>
    </header>
  )
}
