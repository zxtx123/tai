'use client';

import { ChevronLeft, ChevronRight, ChevronsUpDown, RefreshCw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

const monitorNodes = [
  { id: 1, model: 'V100-32G-基础版', host: 'hpcvolta4.ai.lycc.qihoo.net', room: 'lycc', gpu: '4 / 4', gpuPct: 100, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67 },
  { id: 2, model: 'V100-32G-基础版', host: 'hpcvolta3.ai.lycc.qihoo.net', room: 'lycc', gpu: '4 / 4', gpuPct: 100, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67 },
  { id: 3, model: 'V100-32G-基础版', host: 'hpcvolta2.ai.lycc.qihoo.net', room: 'lycc', gpu: '4 / 4', gpuPct: 100, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67 },
  { id: 4, model: 'V100-32G-基础版', host: 'hpcvolta1.ai.lycc.qihoo.net', room: 'lycc', gpu: '4 / 4', gpuPct: 100, cpu: '31 / 38', cpuPct: 82, memory: '162 / 241', memoryPct: 67 },
  { id: 5, model: '4090D-48G-基础版', host: 'hpcrtxd4002.aitc.zzzc2.qihoo.net', room: 'zzzc2', gpu: '3 / 8', gpuPct: 38, cpu: '48 / 126', cpuPct: 38, memory: '350 / 999', memoryPct: 35 },
  { id: 6, model: '4090-24G-基础版', host: 'hpcrtx4008.aitc.bjwdt.qihoo.net', room: 'bjwdt', gpu: '3 / 8', gpuPct: 38, cpu: '39 / 94', cpuPct: 41, memory: '356 / 1,001', memoryPct: 36 },
];

function UsageBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="h-1.5 w-24 rounded-full bg-[#e7ebf2]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}

export default function ComputeMonitorPage() {
  const [keyword, setKeyword] = useState('');
  const filteredNodes = useMemo(
    () => monitorNodes.filter((node) => !keyword || node.host.toLowerCase().includes(keyword.trim().toLowerCase())),
    [keyword],
  );

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span className="font-medium">算力监控</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="flex h-full flex-col overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="shrink-0 bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)] px-8 py-5">
            <div className="mb-6 text-lg text-[#111827]">
              <span className="text-[#0066ff]">| </span>
              全部资源共计35台。 GPU自有0台， 托管35台。 CPU master自有0台， worker自有35台
            </div>
            <div className="grid grid-cols-5 gap-6">
              {[
                ['K8s版本号', 'v1.26.15'],
                ['集群数/集群worker节点数', '6 / 35'],
                ['集群CPU核占用量/总共', '1,283 / 2,122'],
                ['集群内存占用量/总共(GB)', '9,399 / 15,265'],
                ['集群显卡占用量/总共', '136 / 191'],
              ].map(([label, value]) => (
                <div className="border-l border-[#dfe7f1] pl-5 first:border-l-0 first:pl-0" key={label}>
                  <div className="text-sm text-[#6b778c]">{label}</div>
                  <div className="mt-1 text-xl font-bold text-[#5f7085]">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-b border-[#edf1f7] bg-white px-8 py-5">
            <div className="grid grid-cols-5 gap-x-8 gap-y-5">
              <label className="flex items-center gap-3 text-sm text-[#1f2937]">
                主机名:
                <input
                  className="h-10 min-w-0 flex-1 rounded border border-[#d8e0e8] px-4 text-sm outline-none placeholder:text-[#8c9aae] focus:border-[#0066ff]"
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="请输入"
                  value={keyword}
                />
              </label>
              {['状态:', '空闲选项:', '适配业务:', '机型:', '机房:', '独占项目:', '所属部门:'].map((label) => (
                <label className="flex items-center gap-3 text-sm text-[#1f2937]" key={label}>
                  {label}
                  <select className="h-10 min-w-0 flex-1 rounded border border-[#d8e0e8] px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]">
                    <option>请选择</option>
                  </select>
                </label>
              ))}
              <div className="col-span-2 flex items-center justify-end gap-3">
                <button className="h-10 rounded bg-[#0066ff] px-6 text-sm text-white hover:bg-[#0052cc] flex items-center gap-2" type="button">
                  <Search className="h-4 w-4" />
                  查询
                </button>
                <button className="h-10 rounded border border-[#d8e0e8] bg-white px-5 text-sm text-[#526173] hover:border-[#0066ff] hover:text-[#0066ff] flex items-center gap-2" type="button">
                  <RefreshCw className="h-4 w-4" />
                  重置
                </button>
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-auto">
            <table className="w-full min-w-[1360px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[70px] px-5 py-4 text-left text-sm font-medium text-[#526173]">序号</th>
                  <th className="w-[190px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">型号<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[110px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">状态<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[260px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">主机名<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[220px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">显卡(已用/总共)<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[220px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">CPU(已用/总共)<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[240px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">内存(GB)(已用/总共)<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[120px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">机房<ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" /></span>
                  </th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredNodes.map((node) => (
                  <tr className="border-b border-[#e6edf5] hover:bg-[#f8fbff]" key={node.id}>
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.id}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.model}</td>
                    <td className="px-5 py-4">
                      <button className="relative h-7 w-12 rounded-full bg-[#0066ff]" type="button">
                        <span className="absolute left-[25px] top-0.5 h-6 w-6 rounded-full bg-white shadow" />
                      </button>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.host}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#c23ad7]" value={node.gpuPct} />
                        <span className="whitespace-nowrap">{node.gpu}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#0066ff]" value={node.cpuPct} />
                        <span className="whitespace-nowrap">{node.cpu}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <div className="flex items-center gap-1.5">
                        <UsageBar color="bg-[#4fbf32]" value={node.memoryPct} />
                        <span className="whitespace-nowrap">{node.memory}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{node.room}</td>
                    <td className="px-5 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button className="text-[#0066ff] hover:underline" type="button">详情</button>
                        <button className="text-[#0066ff] hover:underline" type="button">监控</button>
                      </div>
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
            </select>
            <button className="flex h-8 w-8 items-center justify-center rounded text-[#b8c0cc]" type="button">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="h-8 min-w-8 rounded bg-[#0066ff] px-3 text-white" type="button">1</button>
            <button className="h-8 min-w-8 rounded bg-white px-3 text-[#344054] hover:text-[#0066ff]" type="button">2</button>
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
