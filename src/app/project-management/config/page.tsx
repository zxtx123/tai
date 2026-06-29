'use client';

import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

type TabKey = 'alert' | 'optimize' | 'training';

export default function ProjectConfigPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('alert');
  const [enabled, setEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [allMembers, setAllMembers] = useState(true);
  const [taskCreator, setTaskCreator] = useState(false);
  const [clusterInfo, setClusterInfo] = useState(true);
  const [nodeException, setNodeException] = useState(true);
  const [nodeScheduling, setNodeScheduling] = useState(true);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'alert', label: '监控告警' },
    { key: 'optimize', label: '低效任务优化' },
    { key: 'training', label: '训练配置' },
  ];

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span>项目管理</span>
          <ChevronRight className="w-4 h-4 mx-1 text-[#8c9aae]" />
          <span className="font-medium">项目配置</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="h-full overflow-auto border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="border-b border-[#dfe7f1] bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)]">
            <div className="h-12 px-5 flex items-end gap-12">
              {tabs.map((tab) => (
                <button
                  className={`h-12 border-b-2 px-1 text-sm font-medium ${
                    activeTab === tab.key
                      ? 'border-[#0066ff] text-[#0066ff]'
                      : 'border-transparent text-[#1f2937] hover:text-[#0066ff]'
                  }`}
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  type="button"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="px-8 py-2">
            {activeTab === 'alert' ? (
              <div className="max-w-[760px] text-sm text-[#1f2937]">
                <div className="mb-8 flex items-center gap-6">
                  <span className="w-24 text-right">是否开启：</span>
                  <button
                    aria-pressed={enabled}
                    className={`relative h-6 w-12 rounded-full transition ${
                      enabled ? 'bg-[#0066ff]' : 'bg-[#cfd8e3]'
                    }`}
                    onClick={() => setEnabled(!enabled)}
                    type="button"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                        enabled ? 'left-[26px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>

                <div className="mb-9 flex items-center gap-6">
                  <span className="w-24 text-right">
                    <span className="text-[#ff4d4f]">*</span> 接收方式：
                  </span>
                  <label className="flex items-center gap-2 text-[#0066ff]">
                    <input
                      checked={pushEnabled}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setPushEnabled(event.target.checked)}
                      type="checkbox"
                    />
                    推推
                  </label>
                  <label className="flex items-center gap-2 text-[#4b5563]">
                    <input
                      checked={emailEnabled}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setEmailEnabled(event.target.checked)}
                      type="checkbox"
                    />
                    邮件
                  </label>
                </div>

                <div className="mb-9 flex items-center gap-6 pl-[18px]">
                  <span className="w-24 text-right">
                    <span className="text-[#ff4d4f]">*</span> 接收人：
                  </span>
                  <label className="flex items-center gap-2 text-[#0066ff]">
                    <input
                      checked={allMembers}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setAllMembers(event.target.checked)}
                      type="checkbox"
                    />
                    项目内所有人
                  </label>
                  <label className="flex items-center gap-2 text-[#4b5563]">
                    <input
                      checked={taskCreator}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setTaskCreator(event.target.checked)}
                      type="checkbox"
                    />
                    任务创建者
                  </label>
                </div>

                <div className="mb-9 flex items-center gap-6">
                  <span className="w-24 text-right">
                    <span className="text-[#ff4d4f]">*</span> 告警内容：
                  </span>
                  <label className="flex items-center gap-2 text-[#0066ff]">
                    <input
                      checked={clusterInfo}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setClusterInfo(event.target.checked)}
                      type="checkbox"
                    />
                    集群信息
                  </label>
                  <label className="flex items-center gap-2 text-[#0066ff]">
                    <input
                      checked={nodeException}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setNodeException(event.target.checked)}
                      type="checkbox"
                    />
                    节点异常信息
                  </label>
                  <label className="flex items-center gap-2 text-[#0066ff]">
                    <input
                      checked={nodeScheduling}
                      className="h-4 w-4 accent-[#0066ff]"
                      onChange={(event) => setNodeScheduling(event.target.checked)}
                      type="checkbox"
                    />
                    节点调度信息
                  </label>
                </div>

                <div className="pl-[126px]">
                  <button className="h-10 rounded bg-[#7db1ff] px-6 text-sm text-white hover:bg-[#5c9cff]" type="button">
                    保存
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-10 text-sm text-[#8c9aae]">暂无配置项</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
