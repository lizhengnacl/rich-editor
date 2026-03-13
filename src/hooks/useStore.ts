import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState, Note, Folder, Tag, FilterType } from '@/types';

const generateId = () => Math.random().toString(36).substr(2, 9);

const tagColors = [
  '#4F46E5',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#EC4899',
  '#8B5CF6',
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      notes: [],
      folders: [],
      tags: [],
      activeNoteId: null,
      filterType: 'all',
      filterValue: null,
      searchQuery: '',
      sidebarOpen: true,

      addNote: (note) => {
        const newNote: Note = {
          ...note,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          notes: [newNote, ...state.notes],
          activeNoteId: newNote.id,
        }));
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, ...updates, updatedAt: new Date() }
              : note
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
          activeNoteId: state.activeNoteId === id ? null : state.activeNoteId,
        }));
      },

      addFolder: (folder) => {
        const newFolder: Folder = {
          ...folder,
          id: generateId(),
          createdAt: new Date(),
        };
        set((state) => ({
          folders: [...state.folders, newFolder],
        }));
      },

      updateFolder: (id, updates) => {
        set((state) => ({
          folders: state.folders.map((folder) =>
            folder.id === id ? { ...folder, ...updates } : folder
          ),
        }));
      },

      deleteFolder: (id) => {
        set((state) => ({
          folders: state.folders.filter((folder) => folder.id !== id),
          notes: state.notes.map((note) =>
            note.folderId === id ? { ...note, folderId: null } : note
          ),
          filterType:
            state.filterType === 'folder' && state.filterValue === id
              ? 'all'
              : state.filterType,
          filterValue:
            state.filterType === 'folder' && state.filterValue === id
              ? null
              : state.filterValue,
        }));
      },

      addTag: (tag) => {
        const newTag: Tag = {
          ...tag,
          id: generateId(),
          createdAt: new Date(),
        };
        set((state) => ({
          tags: [...state.tags, newTag],
        }));
      },

      updateTag: (id, updates) => {
        set((state) => ({
          tags: state.tags.map((tag) =>
            tag.id === id ? { ...tag, ...updates } : tag
          ),
        }));
      },

      deleteTag: (id) => {
        set((state) => ({
          tags: state.tags.filter((tag) => tag.id !== id),
          notes: state.notes.map((note) => ({
            ...note,
            tagIds: note.tagIds.filter((tagId) => tagId !== id),
          })),
          filterType:
            state.filterType === 'tag' && state.filterValue === id
              ? 'all'
              : state.filterType,
          filterValue:
            state.filterType === 'tag' && state.filterValue === id
              ? null
              : state.filterValue,
        }));
      },

      setActiveNoteId: (id) => {
        set({ activeNoteId: id });
      },

      setFilter: (type, value) => {
        set({ filterType: type, filterValue: value });
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query });
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },

      getFilteredNotes: () => {
        const state = get();
        let filtered = [...state.notes];

        if (state.filterType === 'folder' && state.filterValue) {
          filtered = filtered.filter((note) => note.folderId === state.filterValue);
        }

        if (state.filterType === 'tag' && state.filterValue) {
          filtered = filtered.filter((note) => note.tagIds.includes(state.filterValue));
        }

        if (state.searchQuery) {
          const query = state.searchQuery.toLowerCase();
          filtered = filtered.filter(
            (note) =>
              note.title.toLowerCase().includes(query) ||
              note.content.toLowerCase().includes(query)
          );
        }

        return filtered.sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
      },

      getActiveNote: () => {
        const state = get();
        return state.notes.find((note) => note.id === state.activeNoteId) || null;
      },
    }),
    {
      name: 'rich-text-editor-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
