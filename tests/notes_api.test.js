import { beforeEach, describe, test } from 'node:test'
import assert from 'node:assert'
import supertest from 'supertest'
import app, { resetNotes } from '../server/app.js'

const api = supertest(app)

beforeEach(() => {
  resetNotes([
    { id: '1', content: 'HTML is easy', important: true },
    { id: '2', content: 'Browser can execute only JavaScript', important: false },
  ])
})

describe('notes API', () => {
  test('returns health ok', async () => {
    const res = await api.get('/health').expect(200)
    assert.strictEqual(res.text, 'ok')
  })

  test('returns initial notes as json', async () => {
    const res = await api
      .get('/api/notes')
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(res.body.length, 2)
  })

  test('adds a valid note and rejects too short content', async () => {
    await api.post('/api/notes').send({ content: 'hi' }).expect(400)

    const created = await api
      .post('/api/notes')
      .send({ content: 'CI pipeline works', important: true })
      .expect(201)

    assert.strictEqual(created.body.content, 'CI pipeline works')

    const all = await api.get('/api/notes').expect(200)
    assert.strictEqual(all.body.length, 3)
  })

  test('updates an existing note', async () => {
    const res = await api
      .put('/api/notes/1')
      .send({ important: false })
      .expect(200)

    assert.strictEqual(res.body.important, false)
  })

  test('deletes a note by id', async () => {
    await api.delete('/api/notes/1').expect(204)
    const all = await api.get('/api/notes').expect(200)
    assert.strictEqual(all.body.length, 1)
  })
})
