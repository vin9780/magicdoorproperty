/**
 * Notes Component
 * Provides a UI to Create, Read, Update and Delete notes
 * Connects to the Express REST API at /notes
 */

import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/notes';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchNotes = () => fetch(API).then(r => r.json()).then(setNotes);

  useEffect(() => { fetchNotes(); }, []);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/${editId}` : API;
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });
    setTitle(''); setContent(''); setEditId(null);
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchNotes();
  };

  const handleEdit = (note) => {
    setEditId(note.id); setTitle(note.title); setContent(note.content);
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>Notes</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 30 }}>
        <input
          style={{ border: '1px solid #ccc', padding: 10, borderRadius: 6 }}
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          style={{ border: '1px solid #ccc', padding: 10, borderRadius: 6 }}
          placeholder="Content"
          rows={3}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <button
          style={{ background: '#2563eb', color: '#fff', padding: '10px', borderRadius: 6, cursor: 'pointer', border: 'none' }}
          onClick={handleSubmit}
        >
          {editId ? 'Update Note' : 'Add Note'}
        </button>
        {editId && (
          <button
            style={{ background: '#aaa', color: '#fff', padding: '10px', borderRadius: 6, cursor: 'pointer', border: 'none' }}
            onClick={() => { setEditId(null); setTitle(''); setContent(''); }}
          >
            Cancel
          </button>
        )}
      </div>

      {notes.length === 0 && <p style={{ color: '#888' }}>No notes yet. Add one above!</p>}

      {notes.map(note => (
        <div key={note.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <h2 style={{ fontWeight: '600', marginBottom: 4 }}>{note.title}</h2>
          <p style={{ color: '#555', marginBottom: 10 }}>{note.content}</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => handleEdit(note)}>Edit</button>
            <button style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => handleDelete(note.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notes;