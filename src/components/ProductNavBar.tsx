'use client';

import {
  Boxes,
  Clock3,
  Cloud,
  CloudDownload,
  FileCode2,
  Grid2X2,
  Network,
  PlaySquare,
  Server,
  Star,
} from 'lucide-react';
import { useState } from 'react';

const products = [
  { name: '容器', icon: Server },
  { name: '观测', icon: Cloud },
  { name: '直播', icon: PlaySquare },
  { name: 'API', icon: FileCode2 },
  { name: '对象', icon: CloudDownload },
  { name: '资产', icon: Boxes },
  { name: 'VPC', icon: Network, active: true },
];

const shortcuts = [
  { key: 'all', label: '全部', icon: Grid2X2 },
  { key: 'recent', label: '最近', icon: Clock3 },
  { key: 'favorite', label: '收藏', icon: Star },
];

export default function ProductNavBar() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <aside className="fixed bottom-0 left-0 top-[50px] z-40 w-[50px] overflow-y-auto bg-[#2e8cff] text-white">
      <div>
        {shortcuts.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.key;
          return (
            <button
              className={`flex h-[50px] w-full flex-col items-center justify-center gap-1 text-[10px] leading-[1.3] text-[#E5EAF3] transition hover:bg-[#0066FF] hover:text-white ${
                active ? 'bg-[#0066FF] text-white' : ''
              }`}
              key={item.key}
              onClick={() => setActiveTab(item.key)}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="pt-1">
        {products.map((product) => {
          const Icon = product.icon;
          return (
            <button
              className={`flex h-10 w-full flex-col items-center justify-center gap-0.5 text-[10px] leading-[1.3] text-[#E5EAF3] transition hover:bg-[#0066FF] hover:text-white ${
                product.active ? 'bg-[#0066FF] text-white' : ''
              }`}
              key={product.name}
            >
              <Icon className="h-[18px] w-[18px]" />
              {product.name}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
