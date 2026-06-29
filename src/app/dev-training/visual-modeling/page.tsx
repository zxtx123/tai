"use client";

import { ChevronRight } from "lucide-react";

export default function VisualModelingPage() {
  return (
    <main className="ml-[248px] pt-14 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span>开发训练</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">可视化建模</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <p className="text-sm">可视化建模功能开发中...</p>
          </div>
        </div>
      </div>
    </main>
  );
}
