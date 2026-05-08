/**
 * Notes API - RESTful CRUD endpoints
 * POST   /notes       - Create a new note
 * GET    /notes       - Get all notes
 * GET    /notes/:id   - Get a specific note by ID
 * PUT    /notes/:id   - Update a note by ID
 * DELETE /notes/:id   - Delete a note by ID
 *
 * Uses in-memory array for storage (no database required)
 */


const express = require('express');
const router = express.Router();

let notes = [];
let nextId = 1;

router.post('/', (req, res) => {
  const { title, content } = req.body;
  const note = { id: nextId++, title, content };
  notes.push(note);
  console.log('Created:', note);
  res.status(201).json(note);
});

router.get('/', (req, res) => {
  console.log('All notes:', notes);
  res.json(notes);
});

router.get('/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  console.log('Fetched:', note);
  res.json(note);
});

router.put('/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  const { title, content } = req.body;
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  console.log('Updated:', note);
  res.json(note);
});

router.delete('/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Note not found' });
  const deleted = notes.splice(index, 1)[0];
  console.log('Deleted:', deleted);
  res.json({ message: 'Note deleted', note: deleted });
});

module.exports = router;