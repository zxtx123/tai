'use client';

import Image from 'next/image';
import { Bell, ChevronDown, Grid2X2, Search, Sparkles, WalletCards } from 'lucide-react';

export default function TopNavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-[100] flex h-[50px] items-center justify-between bg-white px-5 shadow-[0_2px_6px_rgba(49,49,71,0.18)]">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-7 w-[177px] items-center">
          <Image
            alt="360 智汇云"
            className="h-7 w-auto"
            height={28}
            priority
            src="/logo.svg"
            width={177}
          />
        </div>

        <button className="flex h-8 items-center gap-2 rounded border border-[#D8E0E8] bg-white px-3 text-sm text-[#202020] transition hover:bg-[#F8F9FA]">
          <Grid2X2 className="h-4 w-4 text-[#666666]" />
          工作台总览
        </button>

        <button className="hidden h-8 items-center gap-2 rounded border border-[#D8E0E8] bg-[#F8F9FA] px-3 text-sm text-[#202020] transition hover:bg-white xl:flex">
          智能工程部 · 内部测试
          <ChevronDown className="h-4 w-4 text-[#8C9AAE]" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden w-64 md:block">
          <input
            aria-label="搜索资源"
            className="h-8 w-full rounded border border-[#D8E0E8] bg-white pl-3 pr-9 text-sm text-[#202020] outline-none transition placeholder:text-[#8C9AAE] focus:border-[#0066FF]"
            placeholder="搜索任务、模型、服务"
            type="text"
          />
          <Search className="absolute right-3 top-2 h-4 w-4 text-[#8C9AAE]" />
        </div>

        <button className="flex h-8 items-center gap-1 rounded px-2 text-sm text-[#202020] transition hover:bg-[#F8F9FA]">
          <Sparkles className="h-4 w-4 text-[#0066FF]" />
          AI
        </button>
        <button className="hidden h-8 items-center gap-1 rounded px-2 text-sm text-[#202020] transition hover:bg-[#F8F9FA] lg:flex">
          <WalletCards className="h-4 w-4 text-[#202020]" />
          费用
        </button>
        <button
          aria-label="消息"
          className="relative flex h-8 w-8 items-center justify-center rounded text-[#202020] transition hover:bg-[#F8F9FA]"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#FF4D4F]" />
        </button>
        <button className="flex h-8 items-center gap-2 border-l border-[#E6E6E6] pl-3 pr-2 text-sm text-[#202020] transition hover:bg-[#F8F9FA]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF6FF] text-xs font-medium text-[#0066FF]">
            ZX
          </span>
          <span className="hidden sm:inline">zhangxing5</span>
          <ChevronDown className="h-4 w-4 text-[#8C9AAE]" />
        </button>
      </div>
    </header>
  );
}
