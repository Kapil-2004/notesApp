class NotesApp {
    constructor() {
        this.notes = JSON.parse(localStorage.getItem('notes')) || [];
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderNotes();
    }

    bindEvents() {
        const addNoteBtn = document.getElementById('addNoteBtn');
        const noteTitle = document.getElementById('noteTitle');
        const noteContent = document.getElementById('noteContent');

        addNoteBtn.addEventListener('click', () => this.handleAddNote());
        
        // Allow Enter key to submit
        noteTitle.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') noteContent.focus();
        });
        
        noteContent.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) this.handleAddNote();
        });
    }

    handleAddNote() {
        const title = document.getElementById('noteTitle').value.trim();
        const content = document.getElementById('noteContent').value.trim();

        if (!title || !content) {
            alert('Please fill in both title and content!');
            return;
        }

        if (this.currentEditId !== null) {
            // Editing existing note
            this.editNote(this.currentEditId, title, content);
            this.currentEditId = null;
            document.getElementById('addNoteBtn').textContent = 'Add Note';
        } else {
            // Adding new note
            const note = {
                id: Date.now(),
                title: title,
                content: content,
                createdAt: new Date().toLocaleString(),
                updatedAt: new Date().toLocaleString()
            };
            this.notes.unshift(note);
        }

        this.saveNotes();
        this.renderNotes();
        this.clearForm();
    }

    editNote(id, title, content) {
        const noteIndex = this.notes.findIndex(note => note.id === id);
        if (noteIndex !== -1) {
            this.notes[noteIndex].title = title;
            this.notes[noteIndex].content = content;
            this.notes[noteIndex].updatedAt = new Date().toLocaleString();
        }
    }

    deleteNote(id) {
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(note => note.id !== id);
            this.saveNotes();
            this.renderNotes();
        }
    }

    startEdit(id) {
        const note = this.notes.find(note => note.id === id);
        if (note) {
            this.currentEditId = id;
            document.getElementById('noteTitle').value = note.title;
            document.getElementById('noteContent').value = note.content;
            document.getElementById('addNoteBtn').textContent = 'Update Note';
            document.getElementById('noteTitle').focus();
        }
    }

    clearForm() {
        document.getElementById('noteTitle').value = '';
        document.getElementById('noteContent').value = '';
        this.currentEditId = null;
        document.getElementById('addNoteBtn').textContent = 'Add Note';
    }

    saveNotes() {
        localStorage.setItem('notes', JSON.stringify(this.notes));
    }

    renderNotes() {
        const notesList = document.getElementById('notesList');
        
        if (this.notes.length === 0) {
            notesList.innerHTML = '<div class="empty-state">No notes yet. Create your first note above!</div>';
            return;
        }

        notesList.innerHTML = this.notes.map(note => `
            <div class="note" data-id="${note.id}">
                <h3>${this.escapeHtml(note.title)}</h3>
                <p>${this.escapeHtml(note.content)}</p>
                <div class="note-meta">
                    <span>Created: ${note.createdAt}</span>
                    ${note.updatedAt !== note.createdAt ? `<span>Updated: ${note.updatedAt}</span>` : ''}
                </div>
                <div class="note-actions">
                    <button class="edit-btn" onclick="notesApp.startEdit(${note.id})" title="Edit note">
                        ✏️ Edit
                    </button>
                    <button class="delete-btn" onclick="notesApp.deleteNote(${note.id})" title="Delete note">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.notesApp = new NotesApp();
});

// Add some sample notes if no notes exist
if (localStorage.getItem('notes') === null) {
    const sampleNotes = [
        {
            id: Date.now() - 2,
            title: "Welcome to Notes App!",
            content: "This is your first note. You can edit or delete it, or create new ones using the form above. Use Ctrl+Enter to quickly save notes!",
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString()
        },
        {
            id: Date.now() - 1,
            title: "Features",
            content: "• Add notes with title and content\n• Edit existing notes\n• Delete notes\n• Local storage (notes persist between sessions)\n• Responsive design\n• Keyboard shortcuts (Enter to focus, Ctrl+Enter to save)",
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString()
        }
    ];
    localStorage.setItem('notes', JSON.stringify(sampleNotes));
} 