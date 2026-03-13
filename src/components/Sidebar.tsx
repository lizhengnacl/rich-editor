import React, { useState } from 'react';
import { Search, Plus, Folder, Tag, X, Edit, Trash2 } from 'lucide-react';
import { useStore } from '@/hooks/useStore';
import { Button, Input, Popover, PopoverTrigger, PopoverContent } from '@heroui/react';

const Sidebar: React.FC = () => {
  const {
    folders,
    tags,
    filterType,
    filterValue,
    searchQuery,
    addNote,
    addFolder,
    addTag,
    deleteFolder,
    deleteTag,
    setFilter,
    setSearchQuery,
  } = useStore();

  const [newFolderName, setNewFolderName] = useState('');
  const [newTagName, setNewTagName] = useState('');
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [showTagInput, setShowTagInput] = useState(false);

  const tagColors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'];

  const handleAddNote = () => {
    addNote({
      title: '',
      content: '',
      folderId: filterType === 'folder' ? filterValue : null,
      tagIds: [],
    });
    setFilter('all', null);
  };

  const handleAddFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      addFolder({ name: newFolderName.trim(), parentId: null });
      setNewFolderName('');
      setShowFolderInput(false);
    }
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagName.trim()) {
      addTag({
        name: newTagName.trim(),
        color: tagColors[Math.floor(Math.random() * tagColors.length)],
      });
      setNewTagName('');
      setShowTagInput(false);
    }
  };

  const handleAllNotes = () => {
    setFilter('all', null);
  };

  const handleFolderClick = (folderId: string) => {
    setFilter('folder', folderId);
  };

  const handleTagClick = (tagId: string) => {
    setFilter('tag', tagId);
  };

  return (
    <div className="w-[280px] h-full bg-gray-100 flex flex-col border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">笔记</h1>
          <Button
            size="sm"
            color="primary"
            onPress={handleAddNote}
            startContent={<Plus size={16} />}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            新建
          </Button>
        </div>
        <Input
          placeholder="搜索笔记..."
          value={searchQuery}
          onValueChange={setSearchQuery}
          startContent={<Search size={16} className="text-gray-400" />}
          classNames={{
            inputWrapper: 'bg-gray-50 border-gray-200 data-[focus=true]:bg-white data-[focus=true]:border-indigo-500',
          }}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <div>
          <button
            onClick={handleAllNotes}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
              filterType === 'all'
                ? 'bg-indigo-100 text-indigo-700 font-medium'
                : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-sm">所有笔记</span>
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              文件夹
            </span>
            <button
              onClick={() => setShowFolderInput(!showFolderInput)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <Plus size={14} className="text-gray-500" />
            </button>
          </div>

          {showFolderInput && (
            <form onSubmit={handleAddFolder} className="px-3 mb-2">
              <Input
                autoFocus
                placeholder="文件夹名称"
                value={newFolderName}
                onValueChange={setNewFolderName}
                size="sm"
                classNames={{
                  inputWrapper: 'bg-white',
                }}
              />
            </form>
          )}

          <div className="space-y-1">
            {folders.map((folder) => (
              <div key={folder.id} className="group relative">
                <button
                  onClick={() => handleFolderClick(folder.id)}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
                    filterType === 'folder' && filterValue === folder.id
                      ? 'bg-indigo-100 text-indigo-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Folder size={16} />
                  <span className="text-sm truncate">{folder.name}</span>
                </button>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden group-hover:flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-1 hover:bg-gray-300 rounded"
                  >
                    <Edit size={14} className="text-gray-500" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteFolder(folder.id);
                    }}
                    className="p-1 hover:bg-red-100 rounded"
                  >
                    <Trash2 size={14} className="text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              标签
            </span>
            <button
              onClick={() => setShowTagInput(!showTagInput)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <Plus size={14} className="text-gray-500" />
            </button>
          </div>

          {showTagInput && (
            <form onSubmit={handleAddTag} className="px-3 mb-2">
              <Input
                autoFocus
                placeholder="标签名称"
                value={newTagName}
                onValueChange={setNewTagName}
                size="sm"
                classNames={{
                  inputWrapper: 'bg-white',
                }}
              />
            </form>
          )}

          <div className="space-y-1">
            {tags.map((tag) => (
              <div key={tag.id} className="group relative">
                <button
                  onClick={() => handleTagClick(tag.id)}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
                    filterType === 'tag' && filterValue === tag.id
                      ? 'bg-indigo-100 text-indigo-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  <span className="text-sm truncate">{tag.name}</span>
                </button>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden group-hover:flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-1 hover:bg-gray-300 rounded"
                  >
                    <Edit size={14} className="text-gray-500" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTag(tag.id);
                    }}
                    className="p-1 hover:bg-red-100 rounded"
                  >
                    <Trash2 size={14} className="text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
