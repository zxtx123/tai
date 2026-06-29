"use client";

import { useState } from "react";
import { X, Copy, Check } from "lucide-react";

interface ModelDownloadDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  modelName: string;
  modelId: string;
}

// 代码块组件
function CodeBlock({ code, language = "bash" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
      <div className="flex items-center justify-between px-3 py-2 bg-gray-200 border-b border-gray-200">
        <span className="text-xs text-gray-500 font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-900 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-500">已复制</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3 text-sm text-gray-800 font-mono overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function ModelDownloadDrawer({ isOpen, onClose, modelName, modelId }: ModelDownloadDrawerProps) {
  if (!isOpen) return null;

  const modelPath = `baidu-qianfan/${modelId}`;

  return (
    <>
      {/* 遮罩层 */}
      <div 
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* 抽屉 */}
      <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 overflow-hidden flex flex-col animate-slide-in-right">
        {/* 头部 */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900">模型下载</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* 前置说明 */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-gray-700 leading-relaxed">
              我们推荐使用命令行或者 ModelScope SDK 来进行模型的下载。
              <a href="#" className="text-blue-600 hover:underline ml-1">
                操作指引
              </a>
            </p>
          </div>

          {/* 安装提示 */}
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-3">
              在下载前，请先通过如下命令安装 ModelScope：
            </p>
            <CodeBlock code="pip install modelscope" language="bash" />
          </div>

          {/* 命令行下载 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-gray-900 mb-4">命令行下载</h3>
            
            {/* 下载完整模型库 */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">下载完整模型库</p>
              <CodeBlock 
                code={`modelscope download --model ${modelPath}`} 
                language="bash" 
              />
            </div>

            {/* 下载单个文件 */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                下载单个文件到指定本地文件夹（以下载 README.md 到当前路径下 "dir" 目录为例）
              </p>
              <CodeBlock 
                code={`modelscope download --model ${modelPath} README.md --local_dir dir`} 
                language="bash" 
              />
            </div>

            <p className="text-sm text-gray-500">
              更多更丰富的命令行下载选项，可参见
              <a href="#" className="text-blue-600 hover:underline ml-1">具体文档</a>
            </p>
          </div>

          {/* SDK 下载 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-gray-900 mb-4">SDK 下载</h3>
            <CodeBlock 
              code={`# 模型下载
from modelscope import snapshot_download
model_dir = snapshot_download('${modelPath}')`}
              language="python"
            />
          </div>

          {/* Git 下载 */}
          <div>
            <h3 className="text-base font-medium text-gray-900 mb-4">Git 下载</h3>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
              <p className="text-sm text-yellow-800">
                请确保 lfs 已经被正确安装
              </p>
            </div>
            <div className="mt-3">
              <CodeBlock 
                code={`git lfs install
git clone https://www.modelscope.cn/${modelPath}.git`} 
                language="bash" 
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
