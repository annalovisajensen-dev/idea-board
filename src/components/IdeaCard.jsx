/**
 * IdeaCard
 *
 * Visar en enskild idea som ett klickbart kort.
 * Klick pa kortet toggar is_favorite via onToggle.
 *
 * Ansvar:
 * - Visa ideens content
 * - Markera favoritkort med indigo-bakgrund + stjarna
 * - Anropa onToggle(id, is_favorite) vid klick
 *
 * Props:
 * @param {object} idea       - { id, content, is_favorite, created_at }
 * @param {function} onToggle - (id, currentIsFavorite) => void
 */
export function IdeaCard({ idea, onToggle, onDelete }) {
  const isFavorite = idea.is_favorite

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onToggle(idea.id, isFavorite)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle(idea.id, isFavorite)
        }
      }}
      className={[
        'relative rounded-2xl shadow-md p-5 cursor-pointer select-none transition-all duration-200',
        'hover:shadow-lg hover:scale-[1.02]',
        isFavorite
          ? 'bg-indigo-500 text-white'
          : 'bg-white text-slate-800',
      ].join(' ')}
    >
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete(idea.id)
        }}
        aria-label="Radera idea"
        className={[
          'absolute top-2.5 right-2.5 w-6 h-6 flex items-center justify-center',
          'rounded-full opacity-40 hover:opacity-100 transition-opacity',
          'hover:bg-black/10 cursor-pointer',
          isFavorite ? 'text-white/70 hover:text-white' : 'text-slate-400 hover:text-slate-600',
        ].join(' ')}
      >
        &#x2715;
      </button>

      <div className="flex items-start gap-2 pr-6">
        {isFavorite && (
          <span className="text-yellow-300 text-lg leading-none mt-0.5" aria-label="Favorit">
            &#9733;
          </span>
        )}
        <p className="flex-1 text-base leading-relaxed break-words">
          {idea.content}
        </p>
      </div>
    </div>
  )
}
