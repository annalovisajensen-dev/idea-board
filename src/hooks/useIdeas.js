/**
 * useIdeas
 *
 * Custom hook som hanterar all datakommunikation med Supabase
 * for ideas-tabellen.
 *
 * Ansvar:
 * - Hamta ideer fran Supabase vid mount (nyast forst)
 * - addIdea: INSERT ny idea med optimistic update
 * - toggleFavorite: UPDATE is_favorite pa befintlig idea
 */
import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

export function useIdeas() {
  const [ideas, setIdeas] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchIdeas() {
    setLoading(true)
    const { data, error } = await supabase
      .from('ideas')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setIdeas(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchIdeas()
  }, [])

  async function addIdea(content) {
    const trimmed = content.trim()
    if (!trimmed) return

    // Optimistic update: lagg till lokalt direkt
    const tempId = crypto.randomUUID()
    const optimisticIdea = {
      id: tempId,
      content: trimmed,
      is_favorite: false,
      created_at: new Date().toISOString(),
    }
    setIdeas((prev) => [optimisticIdea, ...prev])

    const { data, error } = await supabase
      .from('ideas')
      .insert({ content: trimmed })
      .select()
      .single()

    if (error) {
      // Aterstall vid fel
      setIdeas((prev) => prev.filter((idea) => idea.id !== tempId))
      console.error('Kunde inte spara idea:', error.message)
    } else {
      // Ersatt temporart id med riktigt id fran Supabase
      setIdeas((prev) =>
        prev.map((idea) => (idea.id === tempId ? data : idea))
      )
    }
  }

  async function toggleFavorite(id, currentValue) {
    const newValue = !currentValue

    // Optimistic update
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id ? { ...idea, is_favorite: newValue } : idea
      )
    )

    const { error } = await supabase
      .from('ideas')
      .update({ is_favorite: newValue })
      .eq('id', id)

    if (error) {
      // Aterstall vid fel
      setIdeas((prev) =>
        prev.map((idea) =>
          idea.id === id ? { ...idea, is_favorite: currentValue } : idea
        )
      )
      console.error('Kunde inte uppdatera favorit:', error.message)
    }
  }

  async function deleteIdea(id) {
    const previous = ideas.find((idea) => idea.id === id)
    setIdeas((prev) => prev.filter((idea) => idea.id !== id))

    const { error } = await supabase.from('ideas').delete().eq('id', id)

    if (error) {
      setIdeas((prev) => [previous, ...prev].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      ))
      console.error('Kunde inte radera idea:', error.message)
    }
  }

  return { ideas, loading, addIdea, toggleFavorite, deleteIdea }
}
