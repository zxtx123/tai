"use client";

import { useState, useRef } from "react";
import {
  ChevronRight,
  Edit2,
  Plus,
  X,
  Check,
  XCircle,
  Folder,
  FolderOpen,
  FileText,
  Download,
  Upload,
  ChevronDown,
  Trash2,
  ArrowDownToLine,
} from "lucide-react";
import Link from "next/link";
import MarkdownEditor from "@/components/markdown-editor";
import ModelDownloadDrawer from "@/components/model-download-drawer";

// 模型详情数据
const modelDetail = {
  id: 1,
  name: "百度千帆-OCR",
  scope: "项目内公开",
  updateTime: "2025-04-11 21:08:35",
  description: "千帆-OCR是由百度千帆团队开发的40亿参数端到端文档智能模型。",
  tags: ["图像打标", "人体关键点语音识别", "文字识别"],
  introduction: `千帆-OCR 是由百度千帆团队开发的 40亿参数端到端文档智能模型。它在一个统一的视觉-语言架构中集成了文档解析、版面分析和文档理解功能。

与传统的多阶段OCR流水线（将独立的版面检测、文字识别和语言理解模块串联）不同，千帆-OCR可执行直接的图像到Markdown转换，并支持广泛的提示驱动任务——从结构化文档解析、表格提取，到图表理解、文档问答和关键信息抽取——全部由单一模型完成。`,
  highlights: [
    { icon: "🏆", title: "OmniDocBench v1.5 端到端模型排名第一", desc: "总分达93.12，超越DeepSeek-OCR-v2 (91.09)、Gemini-3 Pro (90.33) 以及其他所有端到端模型" },
    { icon: "🏆", title: "OlmOCR Bench 端到端模型排名第一", desc: "得分为79.8" },
    { icon: "🏆", title: "关键信息抽取（KIE）任务排名第一", desc: "在五个公开KIE基准测试中平均得分为87.9，超越Gemini-3.1-Pro、Gemini-3-Pro、Seed-2.0和Qwen3-VL-235B-A22B" },
    { icon: "🎨", title: "Layout-as-Thought（版面即思维）", desc: "一种创新的可选思维阶段，通过token在端到端范式内显式恢复版面分析能力" },
    { icon: "🌐", title: "支持192种语言", desc: "覆盖多种文字系统的多语言OCR能力" },
    { icon: "⚡", title: "高效部署", desc: "在单张A100 GPU上采用W8A8量化时，达到1.024 PPS（每秒处理页数）" },
  ],
  architecture: {
    intro: "千帆-OCR 采用了 Qianfan-VL 的多模态桥接架构，包含三个核心组件：",
    components: [
      { name: "视觉编码器", detail: "Qianfan-ViT，24层Transformer，AnyResolution设计（最高支持4K），每个448×448图块生成256个视觉token，单图最多支持4,096个token" },
      { name: "语言模型", detail: "Qwen3-4B（非嵌入参数量36亿），36层，隐藏层维度2560，GQA（32个查询头/8个KV头），上下文长度32K（可扩展至131K）" },
      { name: "跨模态适配", detail: "2层MLP，使用GELU激活函数，将1024维投影至2560维" },
    ],
  },
};

// 版本数据
interface Version {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
  createdAt: string;
}

// 模型文件数据
interface ModelFile {
  id: string;
  name: string;
  size: string;
  type: string;
  updatedAt: string;
}

interface FileFolder {
  id: string;
  name: string;
  files: ModelFile[];
}

// 模拟版本数据
const initialVersions: Version[] = [
  { id: "v1", name: "v1.0.0", description: "初始版本", isDefault: true, createdAt: "2025-04-01 10:00:00" },
  { id: "v2", name: "v1.1.0", description: "优化OCR识别精度", isDefault: false, createdAt: "2025-04-10 15:30:00" },
];

// 模拟文件数据
const versionFiles: Record<string, { folders: FileFolder[]; files: ModelFile[] }> = {
  v1: {
    folders: [
      {
        id: "f1",
        name: "checkpoints",
        files: [
          { id: "file1", name: "model.pt", size: "2.5 GB", type: "pt", updatedAt: "2025-04-01 10:30:00" },
          { id: "file2", name: "config.json", size: "1.2 KB", type: "json", updatedAt: "2025-04-01 10:35:00" },
        ],
      },
      {
        id: "f2",
        name: "weights",
        files: [
          { id: "file3", name: "encoder.bin", size: "1.8 GB", type: "bin", updatedAt: "2025-04-01 11:00:00" },
          { id: "file4", name: "decoder.bin", size: "1.6 GB", type: "bin", updatedAt: "2025-04-01 11:05:00" },
        ],
      },
    ],
    files: [
      { id: "file5", name: "README.md", size: "5.2 KB", type: "md", updatedAt: "2025-04-01 10:00:00" },
    ],
  },
  v2: {
    folders: [],
    files: [
      { id: "file6", name: "model_v1.1.pt", size: "2.8 GB", type: "pt", updatedAt: "2025-04-10 15:30:00" },
      { id: "file7", name: "config.json", size: "1.5 KB", type: "json", updatedAt: "2025-04-10 15:35:00" },
      { id: "file8", name: "README.md", size: "6.1 KB", type: "md", updatedAt: "2025-04-10 15:40:00" },
    ],
  },
};

// 模拟文件内容数据
const fileContents: Record<string, string> = {
  file1: "二进制模型文件，无法预览",
  file2: `{
  "model_name": "Qianfan-OCR",
  "version": "1.0.0",
  "architecture": "transformer",
  "hidden_size": 2560,
  "num_attention_heads": 32,
  "num_hidden_layers": 36,
  "vocab_size": 151936,
  "max_position_embeddings": 32768,
  "torch_dtype": "float16",
  "transformers_version": "4.40.0"
}`,
  file3: "二进制编码器权重文件，无法预览",
  file4: "二进制解码器权重文件，无法预览",
  file5: `# Qianfan-OCR 模型说明

## 简介
Qianfan-OCR 是由百度千帆团队开发的40亿参数端到端文档智能模型。

## 主要特性
- 支持文档解析、版面分析和文档理解
- 支持图像到Markdown转换
- 支持192种语言

## 使用方法
\`\`\`python
from qianfan_ocr import QianfanOCR

model = QianfanOCR.from_pretrained("Qianfan-OCR")
result = model.process("document.png")
print(result.markdown)
\`\`\`

## 许可证
Apache 2.0`,
  file6: "二进制模型文件，无法预览",
  file7: `{
  "model_name": "Qianfan-OCR",
  "version": "1.1.0",
  "architecture": "transformer",
  "hidden_size": 2560,
  "num_attention_heads": 32,
  "num_hidden_layers": 36,
  "vocab_size": 151936,
  "max_position_embeddings": 32768,
  "torch_dtype": "float16",
  "transformers_version": "4.40.0",
  "optimization": {
    "ocr_accuracy": "improved",
    "layout_analysis": "enhanced"
  }
}`,
  file8: `# Qianfan-OCR v1.1.0 模型说明

## 更新内容
- 优化OCR识别精度
- 增强版面分析能力
- 修复已知问题

## 简介
Qianfan-OCR 是由百度千帆团队开发的40亿参数端到端文档智能模型。

## 主要特性
- 支持文档解析、版面分析和文档理解
- 支持图像到Markdown转换
- 支持192种语言
- 新增Layout-as-Thought功能

## 使用方法
\`\`\`python
from qianfan_ocr import QianfanOCR

model = QianfanOCR.from_pretrained("Qianfan-OCR", version="1.1.0")
result = model.process("document.png")
print(result.markdown)
\`\`\`

## 许可证
Apache 2.0`,
};

// 将结构化数据转换为 Markdown 格式
function convertToMarkdown(data: typeof modelDetail): string {
  let markdown = `# 基础介绍\n\n${data.introduction}\n\n# 核心亮点\n\n`;
  data.highlights.forEach((h) => {
    markdown += `- ${h.icon} **${h.title}** —— ${h.desc}\n`;
  });
  markdown += `\n# 架构\n\n${data.architecture.intro}\n\n`;
  markdown += `| 组件 | 详情 |\n| --- | --- |\n`;
  data.architecture.components.forEach((c) => {
    markdown += `| ${c.name} | ${c.detail} |\n`;
  });
  return markdown;
}

// 简单的 Markdown 渲染器
function renderMarkdown(text: string): string {
  let html = text;
  html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-gray-800 mt-6 mb-3">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold text-gray-800 mt-6 mb-3">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h2 class="text-lg font-semibold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200">$1</h2>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/~~(.+?)~~/g, '<del class="line-through text-gray-500">$1</del>');
  html = html.replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 text-pink-600 rounded text-sm font-mono">$1</code>');
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-gray-100 p-4 rounded-lg my-3 overflow-x-auto border border-gray-200"><code class="text-sm text-gray-700 font-mono">$2</code></pre>');
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote class="border-l-4 border-blue-400 pl-4 my-3 text-gray-600 italic bg-blue-50 py-2">$1</blockquote>');
  html = html.replace(/^- (.+)$/gm, '<li class="ml-6 list-disc text-gray-700 my-1">$1</li>');
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-6 list-decimal text-gray-700 my-1">$1</li>');
  html = html.replace(/^\| (.+) \|$/gm, (match, content: string) => {
    const cells = content.split(' | ');
    if (cells.some((c: string) => c.trim().match(/^-+$/))) return '';
    const isHeader = html.indexOf(match) < html.indexOf('| --- |');
    if (isHeader) return `<thead><tr>${cells.map((c: string) => `<th class="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b border-gray-200">${c}</th>`).join('')}</tr></thead>`;
    return `<tr>${cells.map((c: string) => `<td class="px-4 py-3 text-sm text-gray-600 border-b border-gray-100">${c}</td>`).join('')}</tr>`;
  });
  html = html.replace(/(<thead>[\s\S]*?<\/thead>[\s\S]*?(<tr>[\s\S]*?<\/tr>)*)/g, '<table class="w-full border border-gray-200 rounded-lg overflow-hidden my-4">$1</table>');
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');
  html = html.replace(/\n\n/g, '</p><p class="my-3">');
  html = html.replace(/\n/g, '<br />');
  return `<div class="markdown-content"><p class="my-3">${html}</p></div>`;
}

// 获取文件图标颜色
function getFileColor(type: string): string {
  const colors: Record<string, string> = {
    pt: "text-orange-500",
    bin: "text-blue-500",
    json: "text-yellow-600",
    md: "text-gray-500",
    py: "text-green-500",
    txt: "text-gray-400",
  };
  return colors[type] || "text-gray-400";
}

export default function ModelDetailPage() {
  const [activeTab, setActiveTab] = useState("intro");
  const [tags, setTags] = useState<string[]>(modelDetail.tags);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTag, setNewTag] = useState("");

  // 模型介绍编辑状态
  const [isEditing, setIsEditing] = useState(false);
  const [markdownContent, setMarkdownContent] = useState(convertToMarkdown(modelDetail));
  const [editedContent, setEditedContent] = useState(markdownContent);

  // 模型文件状态
  const [versions, setVersions] = useState<Version[]>(initialVersions);
  const [selectedVersion, setSelectedVersion] = useState<string>(
    initialVersions.find((v) => v.isDefault)?.id || initialVersions[0].id
  );
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [showAddVersion, setShowAddVersion] = useState(false);
  const [newVersionName, setNewVersionName] = useState("");
  const [newVersionDesc, setNewVersionDesc] = useState("");
  const [fileVersions, setFileVersions] = useState(versionFiles);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFolder, setUploadingFolder] = useState<string | null>(null);
  
  // 下载模型抽屉状态
  const [showDownloadDrawer, setShowDownloadDrawer] = useState(false);
  
  // 上传文件弹窗状态
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedSource, setSelectedSource] = useState<string>("cephfs");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  
  // 上传来源相关状态
  const [uploadDataDisk, setUploadDataDisk] = useState("");
  const [uploadModelPath, setUploadModelPath] = useState("");
  const [uploadS3Address, setUploadS3Address] = useState("");
  const [uploadS3Credential, setUploadS3Credential] = useState("");
  const [uploadHdfsAddress, setUploadHdfsAddress] = useState("");
  const [uploadHfAddress, setUploadHfAddress] = useState("");
  const [uploadHfSubset, setUploadHfSubset] = useState("");
  const [uploadHfUsage, setUploadHfUsage] = useState("");
  const [uploadModelScopeId, setUploadModelScopeId] = useState("");
  
  // 项目列表
  const projectOptions = [
    "内部测试",
    "AI研发项目",
    "数据分析项目",
    "模型训练项目",
  ];
  
  // 凭证列表
  const credentialOptions = [
    "AWS凭证",
    "阿里云OSS凭证",
    "腾讯云COS凭证",
    "自定义凭证",
  ];
  
  // HuggingFace 模型子集选项
  const hfSubsetOptions = [
    "default",
    "main",
    "master",
    "v1.0",
    "latest",
  ];
  
  // HuggingFace 模型用途选项
  const hfUsageOptions = [
    "文本生成",
    "文本分类",
    "问答系统",
    "图像生成",
    "图像分类",
    "语音识别",
    "语音合成",
    "多模态",
  ];

  // 查看文件内容状态
  const [viewingFile, setViewingFile] = useState<ModelFile | null>(null);
  const [viewingFolderName, setViewingFolderName] = useState<string>("");
  
  // 查看文件内容
  const handleViewFile = (file: ModelFile, folderName?: string) => {
    setViewingFile(file);
    setViewingFolderName(folderName || "");
  };
  
  // 返回文件列表
  const handleBackToList = () => {
    setViewingFile(null);
    setViewingFolderName("");
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
    setIsAddingTag(false);
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAddTag();
    else if (e.key === "Escape") {
      setIsAddingTag(false);
      setNewTag("");
    }
  };

  const handleStartEdit = () => {
    setEditedContent(markdownContent);
    setIsEditing(true);
  };

  const handleSave = () => {
    setMarkdownContent(editedContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  // 版本管理
  const handleAddVersion = () => {
    if (!newVersionName.trim()) return;
    const newVersion: Version = {
      id: `v${Date.now()}`,
      name: newVersionName.trim(),
      description: newVersionDesc.trim(),
      isDefault: false,
      createdAt: new Date().toLocaleString("zh-CN"),
    };
    setVersions([...versions, newVersion]);
    setFileVersions({ ...fileVersions, [newVersion.id]: { folders: [], files: [] } });
    setShowAddVersion(false);
    setNewVersionName("");
    setNewVersionDesc("");
  };

  // 文件夹展开/收起
  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  // 模拟文件下载
  const handleDownload = (file: ModelFile) => {
    // 模拟下载
    const link = document.createElement('a');
    link.href = '#';
    link.download = file.name;
    // 实际项目中这里应该是真实的文件URL
    alert(`模拟下载文件: ${file.name}`);
  };

  // 删除文件
  const handleDeleteFile = (fileId: string, folderId?: string) => {
    const currentFiles = fileVersions[selectedVersion];
    if (folderId) {
      const updatedFolders = currentFiles.folders.map((folder) => {
        if (folder.id === folderId) {
          return { ...folder, files: folder.files.filter((f) => f.id !== fileId) };
        }
        return folder;
      });
      setFileVersions({
        ...fileVersions,
        [selectedVersion]: { ...currentFiles, folders: updatedFolders },
      });
    } else {
      setFileVersions({
        ...fileVersions,
        [selectedVersion]: { ...currentFiles, files: currentFiles.files.filter((f) => f.id !== fileId) },
      });
    }
  };

  // 当前版本的文件
  const currentVersionFiles = fileVersions[selectedVersion] || { folders: [], files: [] };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between">
        <div className="flex items-center text-sm text-gray-500">
          <span>AI资产</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/ai-assets/model" className="hover:text-gray-700">模型</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">模型详情</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6">
        {/* 模型头部信息 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-xl font-semibold text-gray-900">{modelDetail.name}</h1>
            <span className="px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded">{modelDetail.scope}</span>
          </div>
          <p className="text-sm text-gray-500 mb-3">更新时间：{modelDetail.updateTime}</p>
          <p className="text-sm text-gray-600 mb-4">{modelDetail.description}</p>
          <div className="flex flex-wrap gap-2 items-center">
            {tags.map((tag) => (
              <span key={tag} className="group inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
                {tag}
                <button onClick={() => handleRemoveTag(tag)} className="ml-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" title="删除标签">
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
            {isAddingTag ? (
              <input type="text" value={newTag} onChange={(e) => setNewTag(e.target.value)} onBlur={handleAddTag} onKeyDown={handleKeyDown} placeholder="输入标签" className="px-3 py-1 text-xs border border-blue-500 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-500 w-24" autoFocus />
            ) : (
              <button onClick={() => setIsAddingTag(true)} className="inline-flex items-center gap-1 px-3 py-1 text-xs text-blue-600 border border-dashed border-blue-400 rounded-full hover:bg-blue-50 transition-colors">
                <Plus className="w-3 h-3" />添加标签
              </button>
            )}
          </div>
        </div>

        {/* 标签页 */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="flex border-b border-gray-200 items-center justify-between">
            <div className="flex">
              <button onClick={() => setActiveTab("intro")} className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "intro" ? "text-blue-600 border-blue-600" : "text-gray-500 border-transparent hover:text-gray-700"}`}>模型介绍</button>
              <button onClick={() => setActiveTab("files")} className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "files" ? "text-blue-600 border-blue-600" : "text-gray-500 border-transparent hover:text-gray-700"}`}>模型文件</button>
            </div>
            {activeTab === "intro" && !isEditing && (
              <button onClick={handleStartEdit} className="flex items-center gap-1 px-3 py-1.5 mr-4 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors">
                <Edit2 className="w-3.5 h-3.5" />编辑
              </button>
            )}
          </div>

          <div className="p-6">
            {activeTab === "intro" && (
              <div>
                {isEditing && (
                  <div className="flex items-center justify-end gap-2 mb-6">
                    <button onClick={handleSave} className="flex items-center gap-1 px-4 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors">
                      <Check className="w-3.5 h-3.5" />保存
                    </button>
                    <button onClick={handleCancel} className="flex items-center gap-1 px-4 py-1.5 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                      <XCircle className="w-3.5 h-3.5" />取消
                    </button>
                  </div>
                )}
                {isEditing ? (
                  <MarkdownEditor value={editedContent} onChange={setEditedContent} placeholder="开始编辑模型介绍..." />
                ) : (
                  <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: renderMarkdown(markdownContent) }} />
                )}
              </div>
            )}

            {activeTab === "files" && (
              <div>
                {/* 版本选择和添加版本 */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">版本：</span>
                      <div className="relative">
                        <select
                          value={selectedVersion}
                          onChange={(e) => setSelectedVersion(e.target.value)}
                          className="appearance-none pl-3 pr-8 py-1.5 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 min-w-[140px]"
                        >
                          {versions.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.name}{v.isDefault ? " (默认)" : ""}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                      <button
                        onClick={() => setShowAddVersion(true)}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />添加版本
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowDownloadDrawer(true)}
                        className="flex items-center gap-1 px-4 py-1.5 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                      >
                        <ArrowDownToLine className="w-4 h-4" />下载模型
                      </button>
                      <button
                        onClick={() => {
                          setUploadingFolder("root");
                          setShowUploadModal(true);
                        }}
                        className="flex items-center gap-1 px-4 py-1.5 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                      >
                        <Upload className="w-4 h-4" />上传文件
                      </button>
                    </div>
                  </div>
                  {/* 版本描述 */}
                  {versions.find((v) => v.id === selectedVersion)?.description && (
                    <div className="mt-2 text-sm text-gray-500">
                      {versions.find((v) => v.id === selectedVersion)?.description}
                    </div>
                  )}
                </div>

                {/* 添加版本弹窗 */}
                {showAddVersion && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl w-[480px]">
                      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <h3 className="text-base font-medium text-gray-900">添加版本</h3>
                        <button onClick={() => setShowAddVersion(false)} className="text-gray-400 hover:text-gray-600">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-6 space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">版本名称 <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            value={newVersionName}
                            onChange={(e) => setNewVersionName(e.target.value)}
                            placeholder="请输入版本名称，如 v1.0.0"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">版本描述</label>
                          <textarea
                            value={newVersionDesc}
                            onChange={(e) => setNewVersionDesc(e.target.value)}
                            placeholder="请输入版本描述"
                            rows={3}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                        <button onClick={() => setShowAddVersion(false)} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">取消</button>
                        <button onClick={handleAddVersion} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors">确定</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 上传文件弹窗 */}
                {showUploadModal && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl w-[880px]">
                      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <h3 className="text-base font-medium text-gray-900">上传文件</h3>
                        <button onClick={() => {
                          setShowUploadModal(false);
                          setSelectedFiles([]);
                        }} className="text-gray-400 hover:text-gray-600">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-6 space-y-4">
                        {/* 来源选择 */}
                        <div className="flex items-center gap-4">
                          <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">来源 <span className="text-red-500">*</span></label>
                          <div className="flex gap-2">
                            {[
                              { id: "cephfs", name: "CephFs" },
                              { id: "polefs", name: "PoleFs" },
                              { id: "s3", name: "S3" },
                              { id: "hdfs", name: "HDFS" },
                              { id: "huggingface", name: "HuggingFace" },
                              { id: "modelscope", name: "ModelScope" },
                              { id: "local", name: "本地上传" },
                            ].map((source) => (
                              <button
                                key={source.id}
                                onClick={() => setSelectedSource(source.id)}
                                className={`px-3 py-1.5 text-sm rounded border transition-colors whitespace-nowrap ${
                                  selectedSource === source.id
                                    ? "border-blue-500 text-blue-600 bg-blue-50 ring-1 ring-blue-500"
                                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                }`}
                              >
                                {source.name}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* CephFs / PoleFs 来源配置 */}
                        {(selectedSource === "cephfs" || selectedSource === "polefs") && (
                          <>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">挂载数据盘 <span className="text-red-500">*</span></label>
                              <select
                                value={uploadDataDisk}
                                onChange={(e) => setUploadDataDisk(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                              >
                                <option value="">请选择挂载数据盘</option>
                                <option value="disk1">数据盘1</option>
                                <option value="disk2">数据盘2</option>
                                <option value="disk3">数据盘3</option>
                              </select>
                            </div>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型路径 <span className="text-red-500">*</span></label>
                              <input
                                type="text"
                                placeholder="请输入挂载点,示例:/data"
                                value={uploadModelPath}
                                onChange={(e) => setUploadModelPath(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                              />
                            </div>
                          </>
                        )}

                        {/* S3 来源配置 */}
                        {selectedSource === "s3" && (
                          <>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型地址 <span className="text-red-500">*</span></label>
                              <input
                                type="text"
                                placeholder="请输入模型地址"
                                value={uploadS3Address}
                                onChange={(e) => setUploadS3Address(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                              />
                            </div>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">添加凭证</label>
                              <select
                                value={uploadS3Credential}
                                onChange={(e) => setUploadS3Credential(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                              >
                                <option value="">请选择凭证</option>
                                {credentialOptions.map((credential) => (
                                  <option key={credential} value={credential}>{credential}</option>
                                ))}
                              </select>
                            </div>
                            <div className="flex items-start gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20"></label>
                              <div className="flex-1 bg-gray-50 p-3 rounded text-xs text-gray-500">
                                若您的模型地址可以公开访问，则不需要添加凭证；若您的模型地址有权限限制，则需要添加凭证；您可以直接使用凭证管理中注册的凭证，未注册请先注册
                              </div>
                            </div>
                          </>
                        )}

                        {/* HDFS 来源配置 */}
                        {selectedSource === "hdfs" && (
                          <div className="flex items-center gap-4">
                            <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型地址 <span className="text-red-500">*</span></label>
                            <input
                              type="text"
                              placeholder="请输入模型地址"
                              value={uploadHdfsAddress}
                              onChange={(e) => setUploadHdfsAddress(e.target.value)}
                              className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                            />
                          </div>
                        )}

                        {/* HuggingFace 来源配置 */}
                        {selectedSource === "huggingface" && (
                          <div className="bg-gray-50 p-4 rounded space-y-3">
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型地址 <span className="text-red-500">*</span></label>
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  type="text"
                                  placeholder="请输入模型地址"
                                  value={uploadHfAddress}
                                  onChange={(e) => setUploadHfAddress(e.target.value)}
                                  className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                                />
                                <button
                                  type="button"
                                  className="px-3 py-1.5 text-sm text-gray-500 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors whitespace-nowrap"
                                >
                                  获取数据
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型子集</label>
                              <select
                                value={uploadHfSubset}
                                onChange={(e) => setUploadHfSubset(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                              >
                                <option value="">请选择数据子集</option>
                                {hfSubsetOptions.map((subset) => (
                                  <option key={subset} value={subset}>{subset}</option>
                                ))}
                              </select>
                            </div>
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型用途</label>
                              <select
                                value={uploadHfUsage}
                                onChange={(e) => setUploadHfUsage(e.target.value)}
                                className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                              >
                                <option value="">请选择数据用途</option>
                                {hfUsageOptions.map((usage) => (
                                  <option key={usage} value={usage}>{usage}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}

                        {/* ModelScope 来源配置 */}
                        {selectedSource === "modelscope" && (
                          <div className="flex items-center gap-4">
                            <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20">模型ID <span className="text-red-500">*</span></label>
                            <input
                              type="text"
                              placeholder="请输入ModelScope模型ID"
                              value={uploadModelScopeId}
                              onChange={(e) => setUploadModelScopeId(e.target.value)}
                              className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                            />
                          </div>
                        )}

                        {/* 本地上传 来源配置 */}
                        {selectedSource === "local" && (
                          <>
                            <div className="flex items-start gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20 pt-2">选择文件 <span className="text-red-500">*</span></label>
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-4 py-1.5 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                                  >
                                    点击选择文件
                                  </button>
                                  <span className="text-sm text-gray-400">
                                    {selectedFiles.length > 0 ? `已选择 ${selectedFiles.length} 个文件` : "未选择任何文件"}
                                  </span>
                                </div>
                                <input
                                  ref={fileInputRef}
                                  type="file"
                                  multiple
                                  onChange={(e) => {
                                    const files = e.target.files;
                                    if (files) {
                                      setSelectedFiles(Array.from(files));
                                    }
                                  }}
                                  className="hidden"
                                />
                              </div>
                            </div>
                            <div className="flex items-start gap-4">
                              <label className="text-sm font-medium text-gray-700 whitespace-nowrap w-20"></label>
                              <div className="flex-1 bg-gray-50 p-3 rounded text-xs text-gray-500">
                                文件限制100G，超过文件大小时建议使用S3进行挂载
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                        <button onClick={() => {
                          setShowUploadModal(false);
                          setSelectedFiles([]);
                        }} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">取消</button>
                        <button onClick={() => {
                          if (selectedFiles.length > 0) {
                            // 处理文件上传
                            const newFiles: ModelFile[] = selectedFiles.map((file) => ({
                              id: `file${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                              name: file.name,
                              size: file.size > 1024 * 1024 ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : `${(file.size / 1024).toFixed(2)} KB`,
                              type: file.name.split('.').pop() || 'file',
                              updatedAt: new Date().toLocaleString("zh-CN"),
                            }));
                            const currentFiles = fileVersions[selectedVersion];
                            if (uploadingFolder) {
                              const updatedFolders = currentFiles.folders.map((folder) => {
                                if (folder.id === uploadingFolder) {
                                  return { ...folder, files: [...folder.files, ...newFiles] };
                                }
                                return folder;
                              });
                              setFileVersions({
                                ...fileVersions,
                                [selectedVersion]: { ...currentFiles, folders: updatedFolders },
                              });
                            } else {
                              setFileVersions({
                                ...fileVersions,
                                [selectedVersion]: { ...currentFiles, files: [...currentFiles.files, ...newFiles] },
                              });
                            }
                          }
                          setShowUploadModal(false);
                          setSelectedFiles([]);
                          setUploadingFolder(null);
                        }} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors">确定</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 文件列表 / 文件内容查看 */}
                {viewingFile ? (
                  /* 文件内容查看 */
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* 头部 */}
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleBackToList}
                          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                        >
                          <ChevronRight className="w-4 h-4 rotate-180" />
                          返回列表
                        </button>
                        <span className="text-gray-300">|</span>
                        <FileText className={`w-4 h-4 ${getFileColor(viewingFile.type)}`} />
                        <span className="text-sm font-medium text-gray-700">{viewingFile.name}</span>
                        {viewingFolderName && (
                          <span className="text-xs text-gray-400">({viewingFolderName})</span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>大小: {viewingFile.size}</span>
                        <span>更新时间: {viewingFile.updatedAt}</span>
                        <button
                          onClick={() => handleDownload(viewingFile)}
                          className="flex items-center gap-1 px-3 py-1 text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />下载文件
                        </button>
                      </div>
                    </div>
                    {/* 文件内容 */}
                    <div className="p-4 bg-gray-900 min-h-[400px]">
                      <pre className="text-sm font-mono text-gray-100 whitespace-pre-wrap break-all">
                        {fileContents[viewingFile.id] || "暂无文件内容"}
                      </pre>
                    </div>
                  </div>
                ) : (
                  /* 文件列表 */
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* 表头 */}
                    <div className="flex items-center px-4 py-3 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-600">
                      <div className="flex-1">文件名</div>
                      <div className="w-28 text-right">大小</div>
                      <div className="w-44 text-center">更新时间</div>
                      <div className="w-24 text-center">操作</div>
                    </div>

                    {/* 文件夹列表 */}
                    {currentVersionFiles.folders.map((folder) => (
                      <div key={folder.id} className="border-b border-gray-100">
                        {/* 文件夹行 */}
                        <div className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors">
                          <div className="flex-1 flex items-center gap-2 cursor-pointer" onClick={() => toggleFolder(folder.id)}>
                            {expandedFolders.has(folder.id) ? (
                              <FolderOpen className="w-5 h-5 text-yellow-500" />
                            ) : (
                              <Folder className="w-5 h-5 text-yellow-500" />
                            )}
                            <span className="text-sm text-gray-700">{folder.name}</span>
                            <span className="text-xs text-gray-400">({folder.files.length} 个文件)</span>
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedFolders.has(folder.id) ? "rotate-180" : ""}`} />
                          </div>
                          <div className="w-28 text-right text-sm text-gray-500">-</div>
                          <div className="w-44 text-center text-sm text-gray-500">-</div>
                          <div className="w-24 text-center">
                            <button
                              onClick={() => {
                                setUploadingFolder(folder.id);
                                setShowUploadModal(true);
                              }}
                              className="p-1 text-blue-600 hover:text-blue-700"
                              title="上传文件到此文件夹"
                            >
                              <Upload className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        {/* 文件夹内的文件 */}
                        {expandedFolders.has(folder.id) && folder.files.map((file) => (
                          <div key={file.id} className="flex items-center px-4 py-2 bg-gray-50/50 hover:bg-gray-100 transition-colors">
                            <div 
                              className="flex-1 flex items-center gap-2 pl-7 cursor-pointer"
                              onClick={() => handleViewFile(file, folder.name)}
                            >
                              <FileText className={`w-4 h-4 ${getFileColor(file.type)}`} />
                              <span className="text-sm text-blue-600 hover:underline">{file.name}</span>
                            </div>
                            <div className="w-28 text-right text-sm text-gray-500">{file.size}</div>
                            <div className="w-44 text-center text-sm text-gray-500">{file.updatedAt}</div>
                            <div className="w-24 text-center flex items-center justify-center gap-1">
                              <button onClick={() => handleDownload(file)} className="p-1 text-blue-600 hover:text-blue-700" title="下载">
                                <Download className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDeleteFile(file.id, folder.id)} className="p-1 text-gray-400 hover:text-red-500" title="删除">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}

                    {/* 根目录文件列表 */}
                    {currentVersionFiles.files.map((file) => (
                      <div key={file.id} className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100">
                        <div 
                          className="flex-1 flex items-center gap-2 cursor-pointer"
                          onClick={() => handleViewFile(file)}
                        >
                          <FileText className={`w-5 h-5 ${getFileColor(file.type)}`} />
                          <span className="text-sm text-blue-600 hover:underline">{file.name}</span>
                        </div>
                        <div className="w-28 text-right text-sm text-gray-500">{file.size}</div>
                        <div className="w-44 text-center text-sm text-gray-500">{file.updatedAt}</div>
                        <div className="w-24 text-center flex items-center justify-center gap-1">
                          <button onClick={() => handleDownload(file)} className="p-1 text-blue-600 hover:text-blue-700" title="下载">
                            <Download className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteFile(file.id)} className="p-1 text-gray-400 hover:text-red-500" title="删除">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* 空状态 */}
                    {currentVersionFiles.folders.length === 0 && currentVersionFiles.files.length === 0 && (
                      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                        <FileText className="w-12 h-12 mb-3" />
                        <p className="text-sm">暂无模型文件</p>
                        <button
                          onClick={() => {
                            setUploadingFolder("root");
                            setShowUploadModal(true);
                          }}
                          className="mt-3 flex items-center gap-1 px-4 py-1.5 text-sm text-blue-600 border border-blue-500 rounded hover:bg-blue-50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />上传文件
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 下载模型抽屉 */}
      <ModelDownloadDrawer
        isOpen={showDownloadDrawer}
        onClose={() => setShowDownloadDrawer(false)}
        modelName={modelDetail.name}
        modelId="Qianfan-OCR"
      />
    </main>
  );
}
