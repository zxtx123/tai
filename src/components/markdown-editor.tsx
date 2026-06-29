"use client";

import { useState, useRef, useCallback } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Quote,
  List,
  ListOrdered,
  Code,
  Table,
  Undo,
  Redo,
  Trash2,
  Eye,
  Edit3,
  MoreVertical,
  HelpCircle,
  FileUp,
  AlignLeft,
  AlignCenter,
  AlignRight,
  LucideIcon,
} from "lucide-react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

interface ToolbarButton {
  icon?: LucideIcon;
  title: string;
  action?: () => void;
  type?: "divider";
}

// 简单的 Markdown 渲染器
function renderMarkdown(text: string): string {
  let html = text;

  // 转义 HTML
  html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // 标题
  html = html.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-gray-800 mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold text-gray-800 mt-4 mb-2">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="text-xl font-bold text-gray-900 mt-4 mb-2">$1</h1>');

  // 加粗
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>');
  html = html.replace(/__(.+?)__/g, '<strong class="font-semibold">$1</strong>');

  // 斜体
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');

  // 删除线
  html = html.replace(/~~(.+?)~~/g, '<del class="line-through text-gray-500">$1</del>');

  // 行内代码
  html = html.replace(/`(.+?)`/g, '<code class="px-1 py-0.5 bg-gray-100 text-pink-600 rounded text-sm">$1</code>');

  // 代码块
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-gray-100 p-3 rounded-lg my-2 overflow-x-auto"><code class="text-sm text-gray-700">$2</code></pre>');

  // 引用
  html = html.replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-3 my-2 text-gray-600 italic">$1</blockquote>');

  // 无序列表
  html = html.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>');

  // 有序列表
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal">$1</li>');

  // 链接
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');

  // 换行
  html = html.replace(/\n/g, '<br />');

  return html;
}

export default function MarkdownEditor({ value, onChange, placeholder = "开始编辑..." }: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [history, setHistory] = useState<string[]>([value]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 更新历史记录
  const updateHistory = useCallback((newValue: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newValue);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  // 插入文本
  const insertText = useCallback((before: string, after: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end);
    
    onChange(newText);
    updateHistory(newText);

    // 恢复光标位置
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
    }, 0);
  }, [value, onChange, updateHistory]);

  // 工具栏按钮
  const toolbarButtons: ToolbarButton[] = [
    { icon: Bold, title: "加粗", action: () => insertText("**", "**") },
    { icon: Italic, title: "斜体", action: () => insertText("*", "*") },
    { icon: Underline, title: "下划线", action: () => insertText("<u>", "</u>") },
    { icon: Strikethrough, title: "删除线", action: () => insertText("~~", "~~") },
    { type: "divider", title: "" },
    { icon: Quote, title: "引用", action: () => insertText("> ") },
    { icon: List, title: "无序列表", action: () => insertText("- ") },
    { icon: ListOrdered, title: "有序列表", action: () => insertText("1. ") },
    { icon: Code, title: "代码块", action: () => insertText("```\n", "\n```") },
    { icon: Table, title: "表格", action: () => insertText("\n| 列1 | 列2 | 列3 |\n| --- | --- | --- |\n| 内容 | 内容 | 内容 |\n") },
    { type: "divider", title: "" },
    { icon: AlignLeft, title: "左对齐", action: () => insertText("<div style='text-align:left'>\n", "\n</div>") },
    { icon: AlignCenter, title: "居中", action: () => insertText("<div style='text-align:center'>\n", "\n</div>") },
    { icon: AlignRight, title: "右对齐", action: () => insertText("<div style='text-align:right'>\n", "\n</div>") },
    { type: "divider", title: "" },
    { icon: Undo, title: "撤销", action: () => {
      if (historyIndex > 0) {
        setHistoryIndex(historyIndex - 1);
        onChange(history[historyIndex - 1]);
      }
    }},
    { icon: Redo, title: "重做", action: () => {
      if (historyIndex < history.length - 1) {
        setHistoryIndex(historyIndex + 1);
        onChange(history[historyIndex]);
      }
    }},
    { icon: Trash2, title: "清空", action: () => {
      onChange("");
      updateHistory("");
    }},
  ];

  // 处理文件上传
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.md')) {
      alert('仅支持 .md 格式文件');
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      onChange(content);
      updateHistory(content);
    };
    reader.readAsText(file);
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* 顶部文件操作区域 */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-1.5 text-sm text-white bg-blue-500 rounded hover:bg-blue-600 transition-colors"
          >
            <FileUp className="w-4 h-4 inline-block mr-1" />
            解析本地文件
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".md"
            onChange={handleFileUpload}
            className="hidden"
          />
          <span className="text-sm text-gray-500">
            {fileName || "未选择任何文件"}
          </span>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          仅支持.md格式文件，再次选择文件会覆盖当前内容
        </p>
      </div>

      {/* 工具栏 */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-200 bg-white">
        {toolbarButtons.map((btn, index) => {
          if (btn.type === "divider") {
            return <div key={index} className="w-px h-5 bg-gray-200 mx-1" />;
          }
          const Icon = btn.icon;
          return (
            <button
              key={index}
              onClick={btn.action}
              title={btn.title}
              className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
            >
              {Icon && <Icon className="w-4 h-4" />}
            </button>
          );
        })}
        
        <div className="flex-1" />
        
        {/* 右侧工具按钮 */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          className={`flex items-center gap-1 px-3 py-1 text-sm rounded transition-colors ${
            showPreview ? "bg-blue-100 text-blue-600" : "text-gray-600 hover:bg-gray-100"
          }`}
          title={showPreview ? "编辑模式" : "预览模式"}
        >
          {showPreview ? <Edit3 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPreview ? "编辑" : "预览"}
        </button>
        <button className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
        <button className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors">
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>

      {/* 编辑区域 */}
      <div className="flex min-h-[300px]">
        {/* 编辑区 */}
        <div className={`flex-1 ${showPreview ? "w-1/2 border-r border-gray-200" : "w-full"}`}>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
            }}
            placeholder={placeholder}
            className="w-full h-full min-h-[300px] p-4 text-sm text-gray-700 resize-none focus:outline-none font-mono"
          />
        </div>

        {/* 预览区 */}
        {showPreview && (
          <div className="flex-1 w-1/2 p-4 bg-gray-50 overflow-auto">
            {value ? (
              <div 
                className="prose prose-sm max-w-none text-sm"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
              />
            ) : (
              <p className="text-sm text-gray-400">预览区域</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
