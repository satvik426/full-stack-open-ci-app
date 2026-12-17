import { useEffect, useState } from 'react'

const App = () => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/notes')
      .then((res) => res.json())
      .then((data) => setNotes(data))
  }, [])

  const addNote = async (event) => {
    event.preventDefault()
    setError(null)
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: newNote, important: true }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'failed to add note')
      return
    }
    setNotes(notes.concat(data))
    setNewNote('')
  }

  return (
    <div>
      <h1>Notes</h1>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="new note"
        />
        <button type="submit">save</button>
      </form>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.content}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
