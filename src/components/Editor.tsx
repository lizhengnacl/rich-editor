import React, { useEffect, useCallback, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Placeholder from '@tiptap/extension-placeholder';
import EditorToolbar from './EditorToolbar';
import { useStore } from '@/hooks/useStore';
import { Tag, Download, Check } from 'lucide-react';
import { Button, Popover, PopoverTrigger, PopoverContent } from '@heroui/react';

const Editor: React.FC = () => {
  const {
    activeNoteId,
    notes,
    tags,
    getActiveNote,
    updateNote,
  } = useStore();

  const [showSaved, setShowSaved] = useState(false);
  const [showTagPopover, setShowTagPopover] = useState(false);

  const activeNote = getActiveNote();

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      TaskList.configure({
        HTMLAttributes: {
          class: 'list-none pl-0',
        },
      }),
      TaskItem.configure({
        HTMLAttributes: {
          class: 'flex items-start gap-2',
        },
      }),
      Placeholder.configure({
        placeholder: '开始输入内容...',
      }),
    ],
    content: activeNote?.content || '',
    onUpdate: ({ editor }) => {
      if (activeNoteId) {
        const content = editor.getHTML();
        debouncedUpdate(content);
      }
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
      },
    },
  });

  useEffect(() => {
    if (editor && activeNote) {
      const currentContent = editor.getHTML();
      if (currentContent !== activeNote.content) {
        editor.commands.setContent(activeNote.content || '');
      }
    }
  }, [activeNoteId, editor]);

  const debouncedUpdate = useCallback(
    debounce((content: string) => {
      if (activeNoteId) {
        updateNote(activeNoteId, { content });
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 2000);
      }
    }, 500),
    [activeNoteId, updateNote]
  );

  function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (activeNoteId) {
      updateNote(activeNoteId, { title: e.target.value });
    }
  };

  const toggleTag = (tagId: string) => {
    if (!activeNote) return;
    const hasTag = activeNote.tagIds.includes(tagId);
    const newTagIds = hasTag
      ? activeNote.tagIds.filter((id) => id !== tagId)
      : [...activeNote.tagIds, tagId];
    updateNote(activeNoteId!, { tagIds: newTagIds });
  };

  const exportHTML = () => {
    if (!activeNote) return;
    const content = editor?.getHTML() || '';
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeNote.title || '无标题'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = () => {
    if (!activeNote) return;
    const content = editor?.storage.markdown?.getMarkdown() || editor?.getText() || '';
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeNote.title || '无标题'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!activeNote) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-gray-500 text-lg">选择或创建一条笔记开始</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden">
      <EditorToolbar editor={editor} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-8 py-6">
          <div className="flex items-start justify-between mb-4">
            <input
              type="text"
              value={activeNote.title}
              onChange={handleTitleChange}
              placeholder="无标题"
              className="flex-1 text-3xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none bg-transparent"
            />
            {showSaved && (
              <div className="flex items-center gap-1 text-emerald-500 text-sm ml-4">
                <Check size={16} />
                <span>已保存</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 flex-wrap">
              <Popover
                isOpen={showTagPopover}
                onOpenChange={setShowTagPopover}
                placement="bottom"
              >
                <PopoverTrigger>
                  <Button
                    size="sm"
                    variant="light"
                    startContent={<Tag size={16} />}
                    className="text-gray-600"
                  >
                    标签
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-2">
                  <div className="space-y-1 min-w-[180px]">
                    {tags.length === 0 ? (
                      <p className="text-sm text-gray-500 px-2 py-1">暂无标签</p>
                    ) : (
                      tags.map((tag) => (
                        <button
                          key={tag.id}
                          onClick={() => toggleTag(tag.id)}
                          className={`w-full text-left px-2 py-1.5 rounded text-sm flex items-center gap-2 transition-colors ${
                            activeNote.tagIds.includes(tag.id)
                              ? 'bg-indigo-50 text-indigo-700'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: tag.color }}
                          />
                          {tag.name}
                          {activeNote.tagIds.includes(tag.id) && <Check size={14} className="ml-auto" />}
                        </button>
                      ))
                    )}
                  </div>
                </PopoverContent>
              </Popover>

              {activeNote.tagIds.map((tagId) => {
                const tag = tags.find((t) => t.id === tagId);
                if (!tag) return null;
                return (
                  <span
                    key={tag.id}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                    style={{
                      backgroundColor: `${tag.color}15`,
                      color: tag.color,
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: tag.color }}
                    />
                    {tag.name}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Popover placement="bottom-end">
                <PopoverTrigger>
                  <Button
                    size="sm"
                    variant="light"
                    startContent={<Download size={16} />}
                    className="text-gray-600"
                  >
                    导出
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-1">
                  <div className="space-y-1 min-w-[140px]">
                    <button
                      onClick={exportHTML}
                      className="w-full text-left px-3 py-2 rounded text-sm text-gray-700 hover:bg-gray-50"
                    >
                      导出 HTML
                    </button>
                    <button
                      onClick={exportMarkdown}
                      className="w-full text-left px-3 py-2 rounded text-sm text-gray-700 hover:bg-gray-50"
                    >
                      导出 Markdown
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="prose prose-indigo max-w-none">
            <EditorContent editor={editor} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
