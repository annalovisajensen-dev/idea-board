/**
 * IdeaForm
 *
 * Kontrollerat formular for att lagga till nya ideer.
 *
 * Ansvar:
 * - Halla lokalt inputstate
 * - Anropa onAdd(content) vid submit
 * - Nollstalla faltet och lasa knappen under sparande
 *
 * Props:
 * @param {function} onAdd - asynkron funktion som tar emot content-strang
 */
import { useState } from 'react'

export function IdeaForm({ onAdd }) {
  const [value, setValue] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim() || saving) return

    setSaving(true)
    await onAdd(value)
    setValue('')
    setSaving(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4 sm:flex-row sm:items-end"
    >
      <div className="flex flex-col gap-1 flex-1">
        <label
          htmlFor="idea-input"
          className="text-sm font-medium text-slate-600"
        >
          Ny idea
        </label>
        <input
          id="idea-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Skriv din idea har..."
          className="border border-slate-200 rounded-lg px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          disabled={saving}
          autoComplete="off"
        />
      </div>
      <button
        type="submit"
        disabled={saving || !value.trim()}
        className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
      >
        {saving ? 'Sparar...' : 'Spara idea'}
      </button>
    </form>
  )
}
