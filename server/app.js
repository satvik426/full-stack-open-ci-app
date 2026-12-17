import express from 'express'

const app = express()

let notes = [
  { id: '1', content: 'HTML is easy', important: true },
  { id: '2', content: 'Browser can execute only JavaScript', important: false },
]

export const resetNotes = (initialNotes) => {
  notes = initialNotes.map((n) => ({ ...n }))
}

app.use(express.static('dist'))
app.use(express.json())

app.get('/health', (req, res) => {
  res.send('ok')
})

app.get('/version', (req, res) => {
  res.send('1')
})

app.get('/api/notes', (req, res) => {
  res.json(notes)
})

app.post('/api/notes', (req, res) => {
  const { content, important = false } = req.body

  if (!content || content.trim().length < 3) {
    return res.status(400).json({ error: 'content must be at least 3 characters' })
  }

  const note = {
    id: String(Date.now()),
    content: content.trim(),
    important: Boolean(important),
  }
  notes = notes.concat(note)
  res.status(201).json(note)
})

app.put('/api/notes/:id', (req, res) => {
  const existing = notes.find((note) => note.id === req.params.id)
  if (!existing) {
    return res.status(404).end()
  }

  const updated = {
    ...existing,
    content: req.body.content !== undefined ? req.body.content : existing.content,
    important: req.body.important !== undefined ? Boolean(req.body.important) : existing.important,
  }
  notes = notes.map((note) => (note.id === req.params.id ? updated : note))
  res.json(updated)
})

app.delete('/api/notes/:id', (req, res) => {
  notes = notes.filter((note) => note.id !== req.params.id)
  res.status(204).end()
})

export default app
