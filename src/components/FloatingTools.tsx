'use client';

import { HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

export default function FloatingTools() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <button
        aria-label="帮助"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-lg shadow-slate-900/10 hover:text-blue-600"
      >
        <HelpCircle className="h-5 w-5" />
      </button>
      <button
        aria-label="反馈"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#165DFF] text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
      >
        <MessageCircle className="h-5 w-5" />
      </button>
      <button
        aria-label="AI 助手"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-lg shadow-slate-900/10 hover:text-emerald-600"
      >
        <Sparkles className="h-5 w-5" />
      </button>
    </div>
  );
}
