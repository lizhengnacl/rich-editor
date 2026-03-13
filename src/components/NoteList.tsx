import React from 'react';
import { useStore } from '@/hooks/useStore';
import { Trash2, Clock } from 'lucide-react';

const NoteList: React.FC = () => {
  const {
    notes,
    folders,
    tags,
    activeNoteId,
    filterType,
    filterValue,
    searchQuery,
    getFilteredNotes,
    setActiveNoteId,
    deleteNote,
  } = useStore();

  const filteredNotes = getFilteredNotes();

  const getFolderName = (folderId: string | null) => {
    if (!folderId) return '';
    const folder = folders.find((f) => f.id === folderId);
    return folder?.name || '';
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const noteDate = new Date(date);
    const diff = now.getTime() - noteDate.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60));
      if (hours === 0) {
        const minutes = Math.floor(diff / (1000 * 60));
        return minutes <= 1 ? '刚刚' : `${minutes}分钟前`;
      }
      return `${hours}小时前`;
    } else if (days === 1) {
      return '昨天';
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return noteDate.toLocaleDateString('zh-CN', {
        month: 'short',
        day: 'numeric',
      });
    }
  };

  const stripHtml = (html: string) => {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || '';
  };

  const getListTitle = () => {
    if (searchQuery) {
      return `搜索结果 (${filteredNotes.length})`;
    }
    if (filterType === 'folder' && filterValue) {
      const folder = folders.find((f) => f.id === filterValue);
      return folder?.name || '文件夹';
    }
    if (filterType === 'tag' && filterValue) {
      const tag = tags.find((t) => t.id === filterValue);
      return `#${tag?.name || '标签'}`;
    }
    return '所有笔记';
  };

  return (
    <div className="w-[320px] h-full bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-900">{getListTitle()}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <p className="text-gray-500 text-sm">
              {searchQuery ? '没有找到匹配的笔记' : '暂无笔记，点击新建笔记开始'}
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className={`group relative p-3 rounded-lg cursor-pointer transition-all border ${
                  activeNoteId === note.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-transparent hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3
                    className={`font-semibold text-sm truncate flex-1 ${
                      activeNoteId === note.id ? 'text-indigo-900' : 'text-gray-900'
                    }`}
                  >
                    {note.title || '无标题'}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('确定要删除这条笔记吗？')) {
                        deleteNote(note.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition-opacity"
                  >
                    <Trash2 size={14} className="text-red-500" />
                  </button>
                </div>

                {note.content && (
                  <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                    {stripHtml(note.content)}
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock size={12} />
                  <span>{formatDate(note.updatedAt)}</span>
                  {note.folderId && (
                    <span className="bg-gray-100 px-2 py-0.5 rounded">
                      {getFolderName(note.folderId)}
                    </span>
                  )}
                </div>

                {note.tagIds.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {note.tagIds.map((tagId) => {
                      const tag = tags.find((t) => t.id === tagId);
                      if (!tag) return null;
                      return (
                        <div
                          key={tag.id}
                          className="flex items-center gap-1 text-xs"
                        >
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: tag.color }}
                          />
                          <span className="text-gray-500">{tag.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteList;
