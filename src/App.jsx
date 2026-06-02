/**
 * App
 *
 * Rotkomponent for Idea Board.
 * Kopplar ihop useIdeas-hooken med IdeaForm och IdeaList.
 */
import { useIdeas } from './hooks/useIdeas'
import { IdeaForm } from './components/IdeaForm'
import { IdeaList } from './components/IdeaList'

function App() {
  const { ideas, loading, addIdea, toggleFavorite, deleteIdea } = useIdeas()

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-indigo-600 tracking-tight">
            Idea Board
          </h1>
          <p className="mt-2 text-slate-500 text-base">
            Klicka på ett kort för att markera det som favorit
          </p>
        </header>

        {/* Formular */}
        <div className="mb-8">
          <IdeaForm onAdd={addIdea} />
        </div>

        {/* Innehall */}
        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-slate-500">Laddar...</span>
          </div>
        ) : (
          <IdeaList ideas={ideas} onToggle={toggleFavorite} onDelete={deleteIdea} />
        )}

      </div>
    </div>
  )
}

export default App
