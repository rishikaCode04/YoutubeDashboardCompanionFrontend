import React, { useState, useEffect, useMemo } from 'react';
import { FileText, Plus, Edit, Trash2, Tag, Search, X } from 'lucide-react';
import { getNotes, createNote, updateNote, deleteNote } from '../services/api';
import toast from 'react-hot-toast';

const Notes = ({ videoId }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [newNote, setNewNote] = useState({ content: '', tags: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTag, setSearchTag] = useState('');
  const [allTags, setAllTags] = useState([]);

  useEffect(() => {
    if (videoId) {
      fetchNotes();
    }
  }, [videoId]);

  useEffect(() => {
    // Extract all unique tags
    const tags = new Set();
    notes.forEach(note => {
      if (note.tags) {
        note.tags.split(',').forEach(tag => tags.add(tag.trim()));
      }
    });
    setAllTags([...tags]);
  }, [notes]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const notesData = await getNotes(videoId, searchQuery, searchTag);
      setNotes(notesData.notes || []);
    } catch (error) {
      toast.error('Failed to load notes');
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!newNote.content.trim()) return;

    try {
      const createdNote = await createNote(videoId, newNote.content, newNote.tags);
      setNotes([createdNote, ...notes]);
      setNewNote({ content: '', tags: [] });
      setShowCreateForm(false);
      toast.success('Note created successfully');
    } catch (error) {
      toast.error('Failed to create note');
      console.error('Error creating note:', error);
    }
  };

  const handleUpdateNote = async (noteId, content, tags) => {
    try {
      const updatedNote = await updateNote(noteId, content, tags);
      setNotes(notes.map(note => note.id === noteId ? updatedNote : note));
      setEditingNote(null);
      toast.success('Note updated successfully');
    } catch (error) {
      toast.error('Failed to update note');
      console.error('Error updating note:', error);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      await deleteNote(noteId);
      setNotes(notes.filter(note => note.id !== noteId));
      toast.success('Note deleted successfully');
    } catch (error) {
      toast.error('Failed to delete note');
      console.error('Error deleting note:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim() && !searchTag) {
      fetchNotes();
      return;
    }

    setLoading(true);
    try {
      const searchResults = await getNotes(videoId, searchQuery, searchTag);
      setNotes(searchResults.notes || []);
    } catch (error) {
      toast.error('Search failed');
      console.error('Error searching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchTag('');
    fetchNotes();
  };

  const parseTagsFromString = (tagString) => {
    return tagString.split(',').map(tag => tag.trim()).filter(tag => tag);
  };

  if (loading && notes.length === 0) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-100 rounded-lg p-4">
              <div className="bg-gray-300 h-4 rounded w-3/4 mb-2"></div>
              <div className="bg-gray-300 h-20 rounded mb-2"></div>
              <div className="flex space-x-2">
                <div className="bg-gray-300 h-6 w-16 rounded"></div>
                <div className="bg-gray-300 h-6 w-20 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <FileText className="h-5 w-5" />
          <span>Notes ({notes.length})</span>
        </h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200"
        >
          <Plus className="h-4 w-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Search Section */}
      <div className="mb-6 space-y-4">
        <div className="flex space-x-4">
          <div className="flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes by content..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={searchTag}
            onChange={(e) => setSearchTag(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All tags</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
          <button
            onClick={handleSearch}
            className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
          </button>
          {(searchQuery || searchTag) && (
            <button
              onClick={clearSearch}
              className="flex items-center space-x-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-200"
            >
              <X className="h-4 w-4" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Create Note Form */}
      {showCreateForm && (
        <div className="mb-6 bg-green-50 rounded-lg p-4 border border-green-200">
          <h3 className="font-medium text-gray-900 mb-3">Create New Note</h3>
          <form onSubmit={handleCreateNote} className="space-y-4">
            <textarea
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              placeholder="Enter your note content..."
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              required
            />
            <input
              type="text"
              placeholder="Tags (comma-separated, e.g., SEO, Thumbnail Idea, Future Improvements)"
              onChange={(e) => setNewNote({ ...newNote, tags: parseTagsFromString(e.target.value) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setNewNote({ content: '', tags: [] });
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200"
              >
                Create Note
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-4">
        {notes.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={setEditingNote}
            onDelete={handleDeleteNote}
            onUpdate={handleUpdateNote}
            isEditing={editingNote === note.id}
          />
        ))}
      </div>

      {notes.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500">
          <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No notes found</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="mt-2 text-blue-600 hover:text-blue-700"
          >
            Create your first note
          </button>
        </div>
      )}
    </div>
  );
};

const NoteCard = ({ note, onEdit, onDelete, onUpdate, isEditing }) => {
  const [editContent, setEditContent] = useState(note.content);
  const [editTags, setEditTags] = useState(note.tags ? note.tags.split(',').join(', ') : '');

  const handleUpdate = () => {
    const tagsArray = editTags.split(',').map(tag => tag.trim()).filter(tag => tag);
    onUpdate(note.id, editContent, tagsArray);
  };

  const handleCancel = () => {
    setEditContent(note.content);
    setEditTags(note.tags ? note.tags.split(',').join(', ') : '');
    onEdit(null);
  };

  if (isEditing) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="space-y-4">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <input
            type="text"
            value={editTags}
            onChange={(e) => setEditTags(e.target.value)}
            placeholder="Tags (comma-separated)"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="flex justify-end space-x-2">
            <button
              onClick={handleCancel}
              className="px-3 py-1 text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
      <div className="flex justify-between items-start mb-3">
        <div className="text-sm text-gray-500">
          {new Date(note.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(note.id)}
            className="text-gray-400 hover:text-blue-600 transition duration-200"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-gray-400 hover:text-red-600 transition duration-200"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <p className="text-gray-800 mb-3 whitespace-pre-wrap">{note.content}</p>
      
      {note.tags && note.tags.split(',').filter(tag => tag.trim()).length > 0 && (
        <div className="flex flex-wrap gap-2">
          {note.tags.split(',').filter(tag => tag.trim()).map(tag => (
            <span
              key={tag}
              className="inline-flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              <Tag className="h-3 w-3" />
              <span>{tag.trim()}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes; 