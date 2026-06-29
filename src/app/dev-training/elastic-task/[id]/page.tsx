"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Search, Calendar } from "lucide-react";

type TabType = "detail" | "logs" | "config";
type InstanceStatus = "running" | "stopped" | "starting" | "error";

interface Instance {
  id: number;
  name: string;
  ip: string;
  status: InstanceStatus;
  createdTime: string;
  startTime: string;
  endTime: string;
  duration: string;
}

interface TaskDetail {
  name: string;
  status: string;
  maxReplicas: number;
  minReplicas: number;
  queue: string;
  image: string;
  runtime: string;
  creator: string;
  createTime: string;
  region: string;
  description: string;
  priceDiscount: string;
}

// 模拟任务详情数据
const mockTaskDetail: TaskDetail = {
  name: "nodetestllm125-copy",
  status: "stopped",
  maxReplicas: 1,
  minReplicas: 1,
  queue: "4090-24G-基础版",
  image: "harbor.qihoo.net/intelligent-egineering-hbox2/qlm:24.08-1",
  runtime: "0s",
  creator: "张兴",
  createTime: "2026-04-13 16:00:33",
  region: "bjwdt",
  description: "-",
  priceDiscount: "1折",
};

const mockInstances: Instance[] = [
  {
    id: 1,
    name: "h-zhangxing5-nodetestllm125-copy-hbox2-0",
    ip: "-",
    status: "stopped",
    createdTime: "2026-04-13 16:00:35",
    startTime: "-",
    endTime: "2026-04-13 16:02:19",
    duration: "0s",
  },
];

const statusLabels: Record<InstanceStatus, { label: string; color: string }> = {
  running: { label: "运行中", color: "text-green-600" },
  stopped: { label: "停止", color: "text-gray-600" },
  starting: { label: "启动中", color: "text-blue-600" },
  error: { label: "异常", color: "text-red-600" },
};

export default function TaskDetailPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params.id as string;
  
  const [activeTab, setActiveTab] = useState<TabType>("detail");
  const [selectedInstance, setSelectedInstance] = useState("");

  const tabs = [
    { key: "detail", label: "任务详情" },
    { key: "logs", label: "任务日志" },
    { key: "config", label: "任务配置" },
  ];

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span className="hover:text-blue-600 cursor-pointer">开发训练</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/dev-training/elastic-task" className="hover:text-blue-600">可抢占任务</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">{mockTaskDetail.name}</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6">
        {/* 标签页 */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabType)}
                className={`px-6 py-3 text-sm transition-colors relative ${
                  activeTab === tab.key
                    ? "text-blue-600 font-medium"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </button>
            ))}
          </div>

          {activeTab === "detail" && (
            <div className="p-6">
              {/* 基础信息 */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">基础信息</h3>
                <div className="border border-gray-200 rounded">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="px-4 py-3 bg-gray-50 text-gray-600 w-32">任务名称</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.name}</td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600 w-32">任务状态</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            停止/异常
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">最大副本数</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.maxReplicas}</td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">资源规则</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.queue}</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">实际副本数</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.minReplicas}</td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">价格折扣</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.priceDiscount}</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">镜像</td>
                        <td className="px-4 py-3 text-gray-900 truncate max-w-md" title={mockTaskDetail.image}>
                          {mockTaskDetail.image}
                        </td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">运行时长</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.runtime}</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">创建者</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.creator}</td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">创建时间</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.createTime}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">机房</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.region}</td>
                        <td className="px-4 py-3 bg-gray-50 text-gray-600">描述</td>
                        <td className="px-4 py-3 text-gray-900">{mockTaskDetail.description}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 实例 */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">实例</h3>
                <div className="border border-gray-200 rounded overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">实例名称</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">IP</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">状态</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">创建时间</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">启动时间</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">结束时间</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">执行时长</th>
                        <th className="px-4 py-2.5 text-left text-gray-600 font-medium">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockInstances.map((instance) => (
                        <tr key={instance.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-2.5 text-gray-900 truncate max-w-xs" title={instance.name}>
                            {instance.name}
                          </td>
                          <td className="px-4 py-2.5 text-gray-500">{instance.ip}</td>
                          <td className={`px-4 py-2.5 ${statusLabels[instance.status].color}`}>
                            {statusLabels[instance.status].label}
                          </td>
                          <td className="px-4 py-2.5 text-gray-700">{instance.createdTime}</td>
                          <td className="px-4 py-2.5 text-gray-500">{instance.startTime}</td>
                          <td className="px-4 py-2.5 text-gray-700">{instance.endTime}</td>
                          <td className="px-4 py-2.5 text-gray-500">{instance.duration}</td>
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <button className="text-blue-600 hover:underline">进入容器</button>
                              <span className="text-gray-300">|</span>
                              <button className="text-blue-600 hover:underline">日志</button>
                              <span className="text-gray-300">|</span>
                              <button className="text-blue-600 hover:underline">重建</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 容器实时监控 */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">容器实时监控</h3>
                <div className="bg-white border border-gray-200 rounded p-4">
                  {/* 查询栏 */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-gray-600">实例名称：</label>
                      <select
                        value={selectedInstance}
                        onChange={(e) => setSelectedInstance(e.target.value)}
                        className="h-8 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                      >
                        <option value="">请选择实例</option>
                        {mockInstances.map((inst) => (
                          <option key={inst.id} value={inst.id}>{inst.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-gray-600">日期：</label>
                      <div className="relative">
                        <input
                          type="text"
                          value="2026-04-13 16:05:13 至 2026-04-13 16:35:13"
                          readOnly
                          className="h-8 pl-8 pr-3 border border-gray-200 rounded text-sm focus:outline-none"
                        />
                        <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                    <button className="px-4 h-8 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                      查询
                    </button>
                  </div>

                  {/* 图表区域 */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="border border-gray-200 rounded p-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">GPU功率(W)</h4>
                      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
                        No data
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded p-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">GPU利用率</h4>
                      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
                        No data
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "logs" && (
            <div className="p-6">
              {/* 控制栏 */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-4">
                  {/* 日志类型选择 */}
                  <div>
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded text-sm text-blue-600">
                      持久化
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>

                  {/* POD名称选择 */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">POD名称:</span>
                    <select className="h-8 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400 bg-white">
                      <option value="h-zhangxing5-nodetestllm125-copy-e-0">h-zhangxing5-nodetestllm125-copy-e-0</option>
                    </select>
                  </div>

                  {/* 时间范围选择 */}
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <input
                      type="text"
                      className="h-8 w-36 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400 bg-white"
                      defaultValue="2026-04-06 16:56:53"
                    />
                    <span className="text-gray-500">至</span>
                    <input
                      type="text"
                      className="h-8 w-36 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400 bg-white"
                      defaultValue="2026-04-13 16:56:53"
                    />
                  </div>

                  {/* 下载按钮 */}
                  <div className="ml-auto">
                    <button className="px-4 py-1.5 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                      下载
                    </button>
                  </div>
                </div>
              </div>

              {/* 日志展示区 */}
              <div className="relative bg-[#1a1a2e] rounded-lg overflow-hidden" style={{ minHeight: "400px" }}>
                {/* 左侧行号 */}
                <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#16162a] border-r border-gray-700 flex flex-col pt-4">
                  <span className="text-gray-500 text-xs text-center">1</span>
                </div>

                {/* 日志内容区 */}
                <div className="ml-12 p-4">
                  <div className="flex items-center justify-center h-96">
                    <span className="text-gray-500 text-sm">暂无日志</span>
                  </div>
                </div>

                {/* 右侧悬浮按钮组 */}
                <div className="absolute right-4 top-4 flex flex-col gap-2">
                  <button className="w-8 h-8 bg-gray-800 bg-opacity-80 rounded flex items-center justify-center hover:bg-opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button className="w-8 h-8 bg-gray-800 bg-opacity-80 rounded flex items-center justify-center hover:bg-opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </button>
                  <button className="w-8 h-8 bg-gray-800 bg-opacity-80 rounded flex items-center justify-center hover:bg-opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "config" && (
            <div className="p-6">
              {/* 任务配置 */}
              <div className="mb-8">
                <h2 className="flex items-center text-base font-bold text-gray-800 mb-3">
                  <span className="w-1 h-4 bg-blue-600 mr-2"></span>
                  任务配置
                </h2>
                <div className="ml-3 space-y-4">
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0">作业名称：</label>
                    <span className="text-sm text-gray-900">{mockTaskDetail.name}</span>
                  </div>
                  <div className="flex items-start">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">备注：</label>
                    <span className="text-sm text-gray-900">{mockTaskDetail.description || '-'}</span>
                  </div>
                </div>
              </div>

              {/* 镜像配置 */}
              <div className="mb-8">
                <h2 className="flex items-center text-base font-bold text-gray-800 mb-3">
                  <span className="w-1 h-4 bg-blue-600 mr-2"></span>
                  镜像配置
                </h2>
                <div className="ml-3 space-y-4">
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-800 flex-shrink-0">选择镜像：</label>
                    <span className="text-sm text-gray-900 truncate max-w-lg" title={mockTaskDetail.image}>
                      {mockTaskDetail.image}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-800 flex-shrink-0">工作路径：</label>
                    <span className="text-sm text-gray-900">/root/my_dir</span>
                  </div>
                  <div className="flex items-start">
                    <label className="w-24 text-sm text-gray-800 flex-shrink-0 pt-1.5">启动指令：</label>
                    <span className="text-sm text-gray-900">-</span>
                  </div>
                </div>
              </div>

              {/* 输入配置 */}
              <div className="mb-8">
                <h2 className="flex items-center text-base font-bold text-gray-800 mb-3">
                  <span className="w-1 h-4 bg-blue-600 mr-2"></span>
                  输入配置
                </h2>
                <div className="ml-3">
                  <span className="text-sm text-gray-500">暂无数据源配置</span>
                </div>
              </div>

              {/* 资源配置 */}
              <div className="mb-8">
                <h2 className="flex items-center text-base font-bold text-gray-800 mb-3">
                  <span className="w-1 h-4 bg-blue-600 mr-2"></span>
                  资源配置
                </h2>
                <div className="ml-3 space-y-4">
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0">任务类型：</label>
                    <span className="text-sm text-gray-900">训练任务</span>
                  </div>
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0">最大副本数：</label>
                    <span className="text-sm text-gray-900">{mockTaskDetail.maxReplicas}</span>
                  </div>
                  <div className="flex items-start">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">价格折扣：</label>
                    <span className="text-sm text-gray-900">{mockTaskDetail.priceDiscount}</span>
                  </div>
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0">资源类型：</label>
                    <span className="text-sm text-gray-900">AI算力池</span>
                  </div>
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0">显卡类型：</label>
                    <span className="text-sm text-gray-900">gpu</span>
                  </div>
                  <div className="flex items-start">
                    <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">资源选择：</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded">
                        <span className="text-sm text-gray-700">lycc / V100-32G-基础版 / 物理GPU</span>
                        <span className="text-sm text-gray-500">×</span>
                        <span className="text-sm text-gray-900">1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
