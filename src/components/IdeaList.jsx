/**
 * IdeaList
 *
 * Renderar en responsiv grid av IdeaCard-komponenter.
 *
 * Ansvar:
 * - Layouta korten i en grid (1 kolumn mobil, 2 kolumner sm+)
 * - Visa tomt-meddelande nar det inte finns nagra ideer
 * - Skicka vidare onToggle till varje kort
 *
 * Props:
 * @param {Array}    ideas     - array av idea-objekt
 * @param {function} onToggle  - (id, currentIsFavorite) => void
 */
import { IdeaCard } from './IdeaCard'

export function IdeaList({ ideas, onToggle, onDelete }) {
  if (ideas.length === 0) {
    return (
      <p className="text-slate-400 text-center py-12">
        Inga idéer än. Lägg till din första!
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {ideas.map((idea) => (
        <IdeaCard key={idea.id} idea={idea} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  )
}
