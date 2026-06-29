'use client';

import {
  Activity,
  Boxes,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  Gauge,
  GitBranch,
  Network,
  PanelLeftClose,
  Rocket,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

interface SubMenuItem {
  name: string;
  path: string;
}

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  path: string;
  children?: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  { name: '概览', icon: <Network className="h-4 w-4" />, path: '/' },
  {
    name: 'AI 资产',
    icon: <FolderOpen className="h-4 w-4" />,
    path: '/ai-assets',
    children: [
      { name: '数据集', path: '/ai-assets/dataset' },
      { name: '存储', path: '/ai-assets/storage' },
      { name: '模型', path: '/ai-assets/model' },
      { name: '镜像', path: '/ai-assets/image' },
    ],
  },
  { name: '数据加工', icon: <GitBranch className="h-4 w-4" />, path: '/data-process' },
  {
    name: '开发训练',
    icon: <Boxes className="h-4 w-4" />,
    path: '/dev-training',
    children: [
      { name: '交互式建模', path: '/dev-training/interactive-modeling' },
      { name: '分布式训练', path: '/dev-training/distributed-training' },
      { name: '弹性任务', path: '/dev-training/elastic-task' },
      { name: '可视化建模', path: '/dev-training/visual-modeling' },
      { name: '快速建模', path: '/dev-training/quick-modeling' },
    ],
  },
  { name: '预测评估', icon: <ShieldCheck className="h-4 w-4" />, path: '/prediction' },
  {
    name: '推理部署',
    icon: <Rocket className="h-4 w-4" />,
    path: '/inference',
    children: [{ name: '在线部署', path: '/inference/online-deployment' }],
  },
  { name: '算力概览', icon: <Gauge className="h-4 w-4" />, path: '/compute-overview' },
  { name: '算力监控', icon: <Activity className="h-4 w-4" />, path: '/compute-monitor' },
  {
    name: '项目管理',
    icon: <BriefcaseBusiness className="h-4 w-4" />,
    path: '/project-management',
    children: [
      { name: '用户管理', path: '/project-management/users' },
      { name: '项目配置', path: '/project-management/config' },
      { name: '凭证管理', path: '/project-management/credentials' },
    ],
  },
];

export default function VpcNavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([
    'AI 资产',
    '开发训练',
    '推理部署',
    '项目管理',
  ]);

  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  const toggleExpand = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  return (
    <aside className="fixed bottom-0 left-[50px] top-[50px] z-30 flex w-[200px] flex-col border-r border-[#E6E6E6] bg-white">
      <div className="flex h-[50px] shrink-0 items-center justify-between border-b border-[#E6E6E6] bg-white px-4">
        <h1 className="truncate text-base font-medium leading-[1.5] text-[#202020]">AI 开发 TAI</h1>
        <button
          aria-label="收藏产品"
          className="flex h-8 w-8 items-center justify-center text-[#8C9AAE] transition hover:bg-[#F8F9FA] hover:text-[#0066FF]"
          type="button"
        >
          <Star className="h-5 w-5" />
        </button>
      </div>

      <nav className="zyun-menu-scroll min-h-0 flex-1 overflow-y-auto bg-white py-0">
        {menuItems.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const expanded = expandedMenus.includes(item.name);
          const active = !hasChildren && isActive(item.path);

          return (
            <div key={item.name}>
              <button
                className={`flex h-[50px] w-full items-center gap-3 bg-white px-4 text-left text-base font-normal leading-[1.5] text-[#202020] transition ${
                  active ? '' : 'hover:bg-[#F5F7FA]'
                }`}
                onClick={() => (hasChildren ? toggleExpand(item.name) : router.push(item.path))}
                type="button"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[#3A4A5F]">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                {hasChildren &&
                  (expanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#8C9AAE]" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8C9AAE]" />
                  ))}
              </button>

              {hasChildren && expanded && (
                <div className="bg-white">
                  {item.children!.map((child) => {
                    const childActive = isActive(child.path);

                    return (
                      <button
                        className={`flex h-10 w-full items-center px-4 pl-[52px] text-left text-sm font-normal leading-[1.5] transition ${
                          childActive
                            ? 'bg-[#0066FF] text-white'
                            : 'bg-white text-[#202020] hover:bg-[#F5F7FA]'
                        }`}
                        key={child.name}
                        onClick={() => router.push(child.path)}
                        type="button"
                      >
                        <span className="min-w-0 truncate">{child.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="flex h-[50px] shrink-0 items-center border-t border-[#E6E6E6] bg-white px-4">
        <button
          aria-label="收起菜单"
          className="flex h-8 w-8 items-center justify-center text-[#5F6F85] transition hover:bg-[#F8F9FA] hover:text-[#0066FF]"
          type="button"
        >
          <PanelLeftClose className="h-5 w-5" />
        </button>
      </div>

      <style jsx>{`
        .zyun-menu-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .zyun-menu-scroll::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 2px;
        }

        .zyun-menu-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.4);
        }

        .zyun-menu-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </aside>
  );
}
