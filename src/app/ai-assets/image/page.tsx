'use client';

import { ChevronLeft, ChevronRight, Info, RefreshCw, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

const images = [
  { name: 'syz-test1', scope: '资源组内公开', desc: '', creator: '史勇喆', time: '2026-4-14 10:26:06', deletable: false },
  { name: 'tritonserver25.03', scope: '资源组内公开', desc: '', creator: '王超', time: '2025-12-15 10:00:31', deletable: true },
  { name: 'can-8.3.rc1-910b-ubuntu22.04-p', scope: '资源组内公开', desc: 'can-8.3.rc1-910b-ubuntu22.04-py3.11-arm', creator: '王泽', time: '2025-12-10 16:59:34', deletable: true },
  { name: 'llamafactory-0.9.4', scope: '资源组内公开', desc: 'llamacpp和量化工具镜像，适用于cuda>=12.4', creator: '王超', time: '2025-12-8 18:08:02', deletable: true },
  { name: 'huawei-910b-vllm', scope: '资源组内公开', desc: '', creator: '王超', time: '2025-12-8 18:05:35', deletable: true },
  { name: 'gllm', scope: '资源组内公开', desc: '', creator: '李志丽', time: '2025-8-14 16:20:30', deletable: true },
  { name: 'testljj-04', scope: '资源组内公开', desc: '', creator: '李晶晶', time: '2025-8-8 11:07:05', deletable: true },
  { name: 'qwen-train-base', scope: '资源组内公开', desc: '训练基础镜像', creator: '尹朴', time: '2025-8-1 09:31:22', deletable: true },
  { name: 'vllm-openai', scope: '资源组内公开', desc: 'vLLM 推理镜像', creator: '王超', time: '2025-7-28 15:44:19', deletable: true },
  { name: 'torch-cuda12', scope: '资源组内公开', desc: 'PyTorch CUDA 12 环境', creator: '史勇喆', time: '2025-7-20 18:22:40', deletable: true },
];

export default function ImagePage() {
  const [showTip, setShowTip] = useState(true);
  const [activeOwner, setActiveOwner] = useState<'all' | 'mine'>('all');
  const [scope, setScope] = useState('资源组内公开');
  const [keyword, setKeyword] = useState('');

  const filteredImages = useMemo(
    () =>
      images.filter((image) => {
        const matchesScope = !scope || image.scope === scope;
        const normalizedKeyword = keyword.trim().toLowerCase();
        const matchesKeyword =
          !normalizedKeyword ||
          image.name.toLowerCase().includes(normalizedKeyword) ||
          image.desc.toLowerCase().includes(normalizedKeyword);
        const matchesOwner = activeOwner === 'all' || image.creator === 'zhangxing5';

        return matchesScope && matchesKeyword && matchesOwner;
      }),
    [activeOwner, keyword, scope],
  );

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span>AI资产</span>
          <ChevronRight className="w-4 h-4 mx-1 text-[#8c9aae]" />
          <span className="font-medium">镜像</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="flex h-full flex-col overflow-hidden">
          {showTip && (
            <div className="mb-2 flex min-h-8 shrink-0 items-center gap-3 border border-[#8fc6ff] bg-[#eaf4ff] px-5 py-1.5 text-sm leading-5 text-[#344054] shadow-sm">
              <Info className="h-5 w-5 shrink-0 rounded-full bg-[#1677ff] p-0.5 text-white" />
              <span className="flex-1">
                集中管理用户的镜像通过平台注册的镜像，镜像地址不同限于容器，外部平台也可以进行注册。同时，平台支持镜像在线调试、推送和同步镜像等功能。
              </span>
              <button className="text-[#526173] hover:text-[#0066ff]" onClick={() => setShowTip(false)} type="button">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="min-h-0 flex-1 overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="border-b border-[#dfe7f1] bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)]">
            <div className="h-12 px-5 flex items-end gap-12">
              <button className="h-12 border-b-2 border-[#0066ff] px-1 text-sm font-medium text-[#0066ff]">
                镜像管理
              </button>
              <button className="h-12 px-1 text-sm text-[#1f2937] hover:text-[#0066ff]">
                官方镜像
              </button>
              <button className="h-12 px-1 text-sm text-[#1f2937] hover:text-[#0066ff]">
                镜像预热
              </button>
            </div>
          </div>

          <div className="h-[78px] border-b border-[#edf1f7] bg-white px-8 flex items-center justify-between">
            <button className="h-10 rounded bg-[#0066ff] px-5 text-sm text-white hover:bg-[#0052cc]">
              创建目录
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 overflow-hidden rounded border border-[#d8e0e8] bg-[#edf1f6] p-0.5">
                <button
                  className={`h-9 min-w-32 rounded px-6 text-sm font-medium ${
                    activeOwner === 'all' ? 'bg-white text-[#0066ff]' : 'text-[#1f2937]'
                  }`}
                  onClick={() => setActiveOwner('all')}
                  type="button"
                >
                  全部
                </button>
                <button
                  className={`h-9 min-w-32 rounded px-6 text-sm ${
                    activeOwner === 'mine' ? 'bg-white text-[#0066ff]' : 'text-[#1f2937]'
                  }`}
                  onClick={() => setActiveOwner('mine')}
                  type="button"
                >
                  我创建的
                </button>
              </div>

              <select
                className="h-10 w-52 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#526173] outline-none focus:border-[#0066ff]"
                onChange={(event) => setScope(event.target.value)}
                value={scope}
              >
                <option value="资源组内公开">资源组内公开</option>
                <option value="">全部可见范围</option>
              </select>

              <div className="relative">
                <input
                  className="h-10 w-60 rounded border border-[#d8e0e8] bg-white px-4 pr-10 text-sm text-[#202020] outline-none transition placeholder:text-[#8c9aae] focus:border-[#0066ff]"
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="请输入镜像名称"
                  type="text"
                  value={keyword}
                />
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c9aae]" />
              </div>

              <button
                aria-label="刷新"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#d8e0e8] bg-white text-[#526173] hover:border-[#0066ff] hover:text-[#0066ff]"
                type="button"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="h-[calc(100%-236px)] overflow-auto">
            <table className="w-full min-w-[1180px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[240px] px-5 py-4 text-left text-sm font-medium text-[#526173]">镜像名称</th>
                  <th className="w-[150px] px-5 py-4 text-left text-sm font-medium text-[#526173]">公开范围</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">描述</th>
                  <th className="w-[150px] px-5 py-4 text-left text-sm font-medium text-[#526173]">创建人</th>
                  <th className="w-[200px] px-5 py-4 text-left text-sm font-medium text-[#526173]">创建时间</th>
                  <th className="w-[160px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredImages.map((image) => (
                  <tr key={image.name} className="border-b border-[#e6edf5] hover:bg-[#f8fbff]">
                    <td className="px-5 py-4 text-sm">
                      <button className="text-[#0066ff] hover:underline" type="button">
                        {image.name}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{image.scope}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{image.desc}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{image.creator}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{image.time}</td>
                    <td className="px-5 py-4 text-sm">
                      {image.deletable && (
                        <button className="text-[#0066ff] hover:underline" type="button">
                          删除
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-[54px] border-t border-[#dfe7f1] bg-[#f5f7fb] px-5 flex items-center justify-end gap-4 text-sm text-[#526173]">
            <span>共 10 条</span>
            <select className="h-9 rounded border border-[#d8e0e8] bg-white px-3 outline-none focus:border-[#0066ff]">
              <option>20条/页</option>
              <option>50条/页</option>
            </select>
            <button className="flex h-8 w-8 items-center justify-center rounded text-[#b8c0cc]" type="button">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="h-8 min-w-8 rounded bg-[#0066ff] px-3 text-white" type="button">
              1
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded bg-white text-[#526173]" type="button">
              <ChevronRight className="h-4 w-4" />
            </button>
            <span>前往</span>
            <input className="h-8 w-14 rounded border border-[#d8e0e8] bg-white text-center outline-none focus:border-[#0066ff]" defaultValue="1" />
            <span>页</span>
          </div>
        </div>
        </div>
      </section>
    </main>
  );
}
