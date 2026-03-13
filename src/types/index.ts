export interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  tagIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: Date;
}

export type FilterType = 'all' | 'folder' | 'tag';

export interface AppState {
  notes: Note[];
  folders: Folder[];
  tags: Tag[];
  activeNoteId: string | null;
  filterType: FilterType;
  filterValue: string | null;
  searchQuery: string;
  sidebarOpen: boolean;
  
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  
  addFolder: (folder: Omit<Folder, 'id' | 'createdAt'>) => void;
  updateFolder: (id: string, updates: Partial<Omit<Folder, 'id' | 'createdAt'>>) => void;
  deleteFolder: (id: string) => void;
  
  addTag: (tag: Omit<Tag, 'id' | 'createdAt'>) => void;
  updateTag: (id: string, updates: Partial<Omit<Tag, 'id' | 'createdAt'>>) => void;
  deleteTag: (id: string) => void;
  
  setActiveNoteId: (id: string | null) => void;
  setFilter: (type: FilterType, value: string | null) => void;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
  
  getFilteredNotes: () => Note[];
  getActiveNote: () => Note | null;
}
