import React from 'react';
import { HeroUIProvider } from '@heroui/react';
import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import Editor from './components/Editor';
import { useStore } from './hooks/useStore';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const { sidebarOpen, toggleSidebar, notes, addNote } = useStore();

  React.useEffect(() => {
    if (notes.length === 0) {
      addNote({
        title: '欢迎使用笔记',
        content: '<p>这是你的第一条笔记！开始编辑吧...</p>',
        folderId: null,
        tagIds: [],
      });
    }
  }, []);

  return (
    <HeroUIProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-white">
        <button
          onClick={toggleSidebar}
          className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
        >
          <Menu size={24} />
        </button>

        <div className={`hidden md:block`}>
          <Sidebar />
        </div>

        <div
          className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 md:hidden ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Sidebar />
        </div>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={toggleSidebar}
          />
        )}

        <div className="hidden md:block">
          <NoteList />
        </div>

        <div className="flex-1 h-full">
          <Editor />
        </div>
      </div>
    </HeroUIProvider>
  );
};

export default App;
