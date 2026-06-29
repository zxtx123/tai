'use client';

import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, RefreshCw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

const nodes = [
  { id: 0, host: 'hpcvolta4.ai.lycc.qihoo.net', enabled: true, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67, gpu: '4 / 4', gpuPct: 100 },
  { id: 1, host: 'hpcvolta3.ai.lycc.qihoo.net', enabled: true, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67, gpu: '4 / 4', gpuPct: 100 },
  { id: 2, host: 'hpcvolta2.ai.lycc.qihoo.net', enabled: true, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67, gpu: '4 / 4', gpuPct: 100 },
  { id: 3, host: 'hpcvolta1.ai.lycc.qihoo.net', enabled: true, cpu: '28 / 38', cpuPct: 74, memory: '148 / 241', memoryPct: 61, gpu: '3 / 4', gpuPct: 75 },
  { id: 4, host: 'hpcamp7.ai.zzzc2.qihoo.net', enabled: true, cpu: '24 / 32', cpuPct: 75, memory: '128 / 192', memoryPct: 66, gpu: '2 / 4', gpuPct: 50 },
];

const summaryCards = [
  {
    className: 'bg-[#eaf6ff]',
    metrics: [
      { label: 'GPU配额卡数', value: '191' },
      { label: '使用GPU卡数', value: '136', align: 'right' },
    ],
  },
  {
    className: 'bg-[#e7fbf5]',
    metrics: [
      { label: '任务总数', value: '1,551' },
      { label: '运行中任务数', value: '95' },
      { label: '任务成功率', value: '99%', align: 'right' },
    ],
  },
  {
    className: 'bg-[#fff3df]',
    metrics: [
      { label: 'GPU平均利用率', value: '46.56%' },
      { label: '显卡利用率', value: '46.56%' },
      { label: '显卡分配率', value: '0%' },
      { label: '显存利用率', value: '17.61%' },
      { label: '显存占用(GB)', value: '4.76' },
      { label: '空置率', value: '0%', align: 'right' },
    ],
  },
  {
    className: 'bg-[#fae8fb]',
    metrics: [
      { label: '机器故障率', value: '0.00%' },
      { label: '机器自愈率', value: '0.00%' },
      { label: '故障次数', value: '0' },
      { label: '不可用卡时', value: '0', align: 'right' },
    ],
  },
];

function UsageBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center">
      <div className="h-1.5 w-44 rounded-full bg-[#e7ebf2]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}

export default function ComputeOverviewPage() {
  const [keyword, setKeyword] = useState('');
  const [summaryExpanded, setSummaryExpanded] = useState(true);
  const filteredNodes = useMemo(
    () => nodes.filter((node) => !keyword || node.host.toLowerCase().includes(keyword.trim().toLowerCase())),
    [keyword],
  );

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span className="font-medium">算力概览</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="flex h-full flex-col overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="shrink-0 border-b border-[#dfe7f1] bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)] px-5 py-5">
            <button
              aria-expanded={summaryExpanded}
              className="mb-4 flex items-center gap-1 text-base font-medium text-[#111827] hover:text-[#0066ff]"
              onClick={() => setSummaryExpanded((expanded) => !expanded)}
              type="button"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${summaryExpanded ? 'rotate-180' : ''}`}
              />
              算力总览
            </button>
            {summaryExpanded && (
              <div className="grid grid-cols-2 gap-5">
                {summaryCards.map((card, index) => (
                  <div className={`relative flex h-[92px] items-center justify-between overflow-hidden rounded px-4 ${card.className}`} key={index}>
                    {card.metrics.map((metric) => (
                      <div className={`${metric.align === 'right' ? 'text-right' : ''}`} key={metric.label}>
                        <div className="text-sm text-[#111827]">{metric.label}</div>
                        <div className="mt-1 text-2xl font-bold leading-none text-[#0f172a]">{metric.value}</div>
                      </div>
                    ))}
                    <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-24 rounded-full bg-white/25 blur-xl" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0 border-b border-[#dfe7f1]">
            <div className="h-12 px-5 flex items-end gap-12">
              {['节点', 'GPU卡型', '任务', '用户', '监控'].map((tab, index) => (
                <button
                  className={`h-12 border-b-2 px-1 text-sm font-medium ${
                    index === 0 ? 'border-[#0066ff] text-[#0066ff]' : 'border-transparent text-[#1f2937] hover:text-[#0066ff]'
                  }`}
                  key={tab}
                  type="button"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[78px] shrink-0 border-b border-[#edf1f7] bg-white px-8 flex items-center justify-end gap-3">
            <select className="h-10 w-44 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]">
              <option>状态</option>
            </select>
            <select className="h-10 w-60 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]">
              <option>空闲选项</option>
            </select>
            <select className="h-10 w-72 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]">
              <option>规格</option>
            </select>
            <select className="h-10 w-52 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]">
              <option>机房</option>
            </select>
            <div className="relative">
              <input
                className="h-10 w-56 rounded border border-[#d8e0e8] bg-white px-4 pr-10 text-sm text-[#202020] outline-none transition placeholder:text-[#8c9aae] focus:border-[#0066ff]"
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="请输入主机名"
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

          <div className="min-h-0 flex-1 overflow-auto">
            <table className="w-full min-w-[1240px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[80px] px-5 py-4 text-left text-sm font-medium text-[#526173]">序号</th>
                  <th className="w-[300px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      主机名称
                      <ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" />
                    </span>
                  </th>
                  <th className="w-[120px] px-5 py-4 text-left text-sm font-medium text-[#526173]">状态</th>
                  <th className="w-[300px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      CPU(使用量/总量)
                      <ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" />
                    </span>
                  </th>
                  <th className="w-[300px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      内存(使用量/总量)
                      <ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" />
                    </span>
                  </th>
                  <th className="w-[300px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      GPU(使用量/总量)
                      <ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" />
                    </span>
                  </th>
                  <th className="w-[120px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredNodes.map((node) => (
                  <tr key={node.id} className="border-b border-[#e6edf5] hover:bg-[#f8fbff]">
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.id}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.host}</td>
                    <td className="px-5 py-4">
                      <button
                        aria-pressed={node.enabled}
                        className="relative h-7 w-12 rounded-full bg-[#0066ff]"
                        type="button"
                      >
                        <span className="absolute left-[25px] top-0.5 h-6 w-6 rounded-full bg-white shadow" />
                      </button>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#f56565]" value={node.cpuPct} />
                        <span className="whitespace-nowrap">{node.cpu}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#e99b2e]" value={node.memoryPct} />
                        <span className="whitespace-nowrap">{node.memory}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#f56565]" value={node.gpuPct} />
                        <span className="whitespace-nowrap">{node.gpu}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm">
                      <button className="text-[#0066ff] hover:underline" type="button">
                        查看
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-[54px] shrink-0 border-t border-[#dfe7f1] bg-[#f5f7fb] px-5 flex items-center justify-end gap-4 text-sm text-[#526173]">
            <span>共 35 条</span>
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
            <button className="h-8 min-w-8 rounded bg-white px-3 text-[#344054] hover:text-[#0066ff]" type="button">
              2
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded bg-white text-[#526173]" type="button">
              <ChevronRight className="h-4 w-4" />
            </button>
            <span>前往</span>
            <input className="h-8 w-14 rounded border border-[#d8e0e8] bg-white text-center outline-none focus:border-[#0066ff]" defaultValue="1" />
            <span>页</span>
          </div>
        </div>
      </section>
    </main>
  );
}
