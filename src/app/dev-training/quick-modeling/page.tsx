"use client";

import { useState } from "react";
import {
  ChevronRight,
  FilePlus2,
  Search,
  UploadCloud,
  X,
} from "lucide-react";

const sourceOptions = ["全部", "自定义算法", "平台预置算法"];

const frameworks = [
  "全部",
  "TensorFlow",
  "TensorFlow1",
  "PyTorch",
  "Sklearn",
  "XGBoost",
  "FastText",
  "Caffe",
  "Bert",
  "Onnx",
  "Darknet",
  "CenterNet",
  "TensorRT",
  "HuggingFace Transformers",
  "脚本-模型",
  "MXNet",
  "Xlearn",
];

const algorithmCategories = [
  "全部",
  "二分类",
  "多分类",
  "文本分类",
  "聚类",
  "回归",
  "离线检测",
  "自然语言分析",
  "推荐",
  "图像分类",
  "问答",
  "排序",
  "语义分割",
  "实例分割",
];

const algorithms = [
  {
    name: "YOLO11: pose",
    framework: "PyTorch",
    category: "图像检测",
    tags: ["训练", "平台预置算法"],
  },
  {
    name: "YOLO11: segment",
    framework: "PyTorch",
    category: "图像检测",
    tags: ["训练", "平台预置算法"],
  },
  {
    name: "YOLO11: classify",
    framework: "PyTorch",
    category: "图像分类",
    tags: ["训练", "平台预置算法"],
  },
  {
    name: "YOLO11: det",
    framework: "PyTorch",
    category: "图像检测",
    tags: ["训练", "平台预置算法"],
  },
  {
    name: "ALBert",
    framework: "PyTorch",
    category: "自然语言分析/文本分类",
    tags: ["平台预置算法"],
  },
  {
    name: "TinyBert",
    framework: "PyTorch",
    category: "自然语言分析/文本分类",
    tags: ["平台预置算法"],
  },
  {
    name: "XGBoost 2.0: Multi Classification",
    framework: "XGBoost",
    category: "多分类",
    tags: ["训练", "平台预置算法"],
  },
];

const trainingTasks = [
  { name: "0706", algorithm: "Sklearn GaussianMixture", submitter: "赵鑫瑞", submittedAt: "2026-07-06 10:59:39", params: '{ "internal_class": ...', actions: ["查看训练数据集", "查看报告"] },
  { name: "验证码-ICP...", algorithm: "YOLO11: det", submitter: "李相廷", submittedAt: "2026-04-03 18:07:27", params: '{ "epochs": 500,...', actions: ["查看模型", "查看训练数据集"] },
  { name: "验证码-ICP...", algorithm: "YOLO11: det", submitter: "李相廷", submittedAt: "2026-04-03 17:58:42", params: '{ "epochs": 500,...', actions: ["查看训练数据集", "查看报告"] },
  { name: "验证码-ICP...", algorithm: "YOLO11: det", submitter: "李相廷", submittedAt: "2026-04-03 17:48:33", params: '{ "epochs": 500,...', actions: ["查看模型", "查看训练数据集"] },
  { name: "验证码-ICP...", algorithm: "YOLO11: det", submitter: "李相廷", submittedAt: "2026-04-03 17:34:23", params: '{ "epochs": 500,...', actions: ["查看训练数据集", "查看报告"] },
  { name: "test-guoan", algorithm: "XGBoost 2.0: Multi Classification", submitter: "马胜雨", submittedAt: "2026-03-16 18:32:21", params: '{ "eval_metric": ...', actions: ["查看模型", "查看训练数据集"] },
  { name: "test", algorithm: "YOLO11: pose", submitter: "张悦", submittedAt: "2026-01-28 17:05:10", params: '{ "epochs": 10,...', actions: ["查看训练数据集", "查看报告"] },
];

type TrainingTask = (typeof trainingTasks)[number];

const overallMetrics = [
  { label: "准确率 Accuracy", value: "94.82%", change: "+2.31%" },
  { label: "精确率 Precision", value: "93.76%", change: "+1.84%" },
  { label: "召回率 Recall", value: "92.58%", change: "+1.26%" },
  { label: "F1 Score", value: "93.17%", change: "+1.53%" },
  { label: "AUC", value: "0.9684", change: "+0.021" },
  { label: "验证集损失 Loss", value: "0.1286", change: "-0.034" },
];

const detailedMetrics = [
  { category: "类别 0", samples: 1250, precision: "95.12%", recall: "94.36%", f1: "94.74%", support: 1250 },
  { category: "类别 1", samples: 986, precision: "92.45%", recall: "91.78%", f1: "92.11%", support: 986 },
  { category: "类别 2", samples: 764, precision: "93.71%", recall: "91.59%", f1: "92.64%", support: 764 },
  { category: "宏平均 Macro avg", samples: 3000, precision: "93.76%", recall: "92.58%", f1: "93.17%", support: 3000 },
  { category: "加权平均 Weighted avg", samples: 3000, precision: "94.08%", recall: "93.42%", f1: "93.74%", support: 3000 },
];

function FilterRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="w-12 shrink-0 pt-1 text-right text-xs font-medium text-gray-700">
        {label}:
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {children}
      </div>
    </div>
  );
}

function FilterChip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className={`h-7 rounded border px-3 text-xs transition-colors ${
        active
          ? "border-blue-500 bg-blue-50 text-blue-600"
          : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:text-blue-600"
      }`}
    >
      {label}
    </button>
  );
}

function TrainingReportModal({ task, onClose }: { task: TrainingTask; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-6">
      <section className="flex max-h-[calc(100vh-48px)] w-full max-w-[1080px] flex-col overflow-hidden bg-white shadow-2xl">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-[#f4f5f6] px-6">
          <div className="flex min-w-0 items-center gap-3">
            <h2 className="shrink-0 text-base font-semibold text-gray-800">模型训练评估报告</h2>
            <span className="truncate text-xs text-gray-500">{task.name} · {task.algorithm}</span>
          </div>
          <button type="button" aria-label="关闭训练报告" onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-auto px-6 py-5">
          <div className="mb-5 grid grid-cols-2 gap-3 text-xs text-gray-600 md:grid-cols-4">
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">提交者</span><p className="mt-1 text-gray-700">{task.submitter}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">提交时间</span><p className="mt-1 text-gray-700">{task.submittedAt}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">评估数据集</span><p className="mt-1 text-gray-700">验证集</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">评估状态</span><p className="mt-1 text-emerald-600">已完成</p></div>
          </div>

          <section>
            <h3 className="mb-3 border-l-2 border-blue-500 pl-2 text-sm font-medium text-gray-800">整体指标</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
              {overallMetrics.map((metric) => (
                <div key={metric.label} className="border border-gray-200 bg-white px-3 py-3 shadow-sm">
                  <p className="truncate text-xs text-gray-500" title={metric.label}>{metric.label}</p>
                  <p className="mt-2 text-xl font-semibold text-gray-800">{metric.value}</p>
                  <p className={`mt-1 text-xs ${metric.change.startsWith("-") ? "text-emerald-600" : "text-blue-600"}`}>较上次 {metric.change}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h3 className="mb-3 border-l-2 border-blue-500 pl-2 text-sm font-medium text-gray-800">详细指标</h3>
            <div className="overflow-x-auto border border-gray-200">
              <table className="w-full min-w-[760px] border-collapse text-xs text-gray-600">
                <thead className="bg-[#f5f6fa] text-left text-gray-700">
                  <tr>
                    <th className="px-3 py-3 font-medium">指标维度</th>
                    <th className="px-3 py-3 font-medium">样本数</th>
                    <th className="px-3 py-3 font-medium">Precision</th>
                    <th className="px-3 py-3 font-medium">Recall</th>
                    <th className="px-3 py-3 font-medium">F1 Score</th>
                    <th className="px-3 py-3 font-medium">Support</th>
                  </tr>
                </thead>
                <tbody>
                  {detailedMetrics.map((metric, index) => (
                    <tr key={metric.category} className={`border-t border-gray-100 ${index > 2 ? "bg-gray-50" : "bg-white"}`}>
                      <td className="px-3 py-3 font-medium text-gray-700">{metric.category}</td>
                      <td className="px-3 py-3">{metric.samples}</td>
                      <td className="px-3 py-3">{metric.precision}</td>
                      <td className="px-3 py-3">{metric.recall}</td>
                      <td className="px-3 py-3">{metric.f1}</td>
                      <td className="px-3 py-3">{metric.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-5 border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-700">
            评估摘要：模型在验证集上的整体表现稳定，F1 Score 为 93.17%，当前结果可作为模型发布前的参考依据。
          </div>
        </div>
      </section>
    </div>
  );
}

function TrainingListModal({ onClose, onReport }: { onClose: () => void; onReport: (task: TrainingTask) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-6">
      <section className="flex h-[540px] w-full max-w-[1000px] flex-col overflow-hidden bg-white shadow-2xl">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-[#f4f5f6] px-6">
          <h2 className="text-base font-semibold text-gray-800">全部任务</h2>
          <button type="button" aria-label="关闭训练列表" onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-auto px-6 py-6">
          <table className="w-full min-w-[920px] table-fixed border-collapse text-xs text-gray-600">
            <thead className="sticky top-0 z-10 bg-[#f5f6fa] text-left text-gray-700">
              <tr>
                <th className="w-[10%] px-2 py-3 font-medium">任务名</th>
                <th className="w-[18%] px-2 py-3 font-medium">算法名称</th>
                <th className="w-[11%] px-2 py-3 font-medium">提交者</th>
                <th className="w-[18%] px-2 py-3 font-medium">提交时间 ↕</th>
                <th className="w-[22%] px-2 py-3 font-medium">训练参数</th>
                <th className="w-[21%] px-2 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {trainingTasks.map((task, index) => (
                <tr key={`${task.name}-${task.submittedAt}`} className={`border-b border-gray-100 ${index % 2 === 1 ? "bg-[#fafbfc]" : "bg-white"}`}>
                  <td className="truncate px-2 py-3 text-blue-700" title={task.name}>{task.name}</td>
                  <td className="px-2 py-3 text-gray-700">{task.algorithm}</td>
                  <td className="px-2 py-3">{task.submitter}</td>
                  <td className="px-2 py-3 whitespace-nowrap">{task.submittedAt}</td>
                  <td className="truncate px-2 py-3" title={task.params}>{task.params}</td>
                  <td className="px-2 py-3">
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {task.actions.map((action) => (
                        <button
                          key={action}
                          type="button"
                          onClick={() => action === "查看报告" && onReport(task)}
                          className="whitespace-nowrap text-blue-700 hover:underline"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="flex h-14 shrink-0 items-center justify-end gap-4 border-t border-gray-200 bg-[#f7f8fb] px-6 text-xs text-gray-600">
          <span>共 63 条</span>
          <select aria-label="每页条数" defaultValue="20" className="h-8 border border-gray-200 bg-white px-2 outline-none">
            <option value="20">20条/页</option>
          </select>
          <button type="button" className="px-2 text-gray-400">‹</button>
          <button type="button" className="h-8 w-8 bg-blue-600 font-medium text-white">1</button>
          {[2, 3, 4].map((page) => <button key={page} type="button" className="h-8 w-8 hover:bg-gray-200">{page}</button>)}
          <button type="button" className="px-2 text-gray-600">›</button>
          <span>前往</span>
          <input aria-label="跳转页码" defaultValue="1" className="h-8 w-10 border border-gray-200 bg-white text-center outline-none" />
          <span>页</span>
        </footer>
      </section>
    </div>
  );
}

export default function QuickModelingPage() {
  const [showTrainingList, setShowTrainingList] = useState(false);
  const [reportTask, setReportTask] = useState<TrainingTask | null>(null);

  return (
    <main className="ml-[248px] flex h-screen flex-col overflow-hidden bg-[#f4f7fa] pt-14">
      <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
        <div className="flex items-center text-sm text-gray-500">
          <span>开发训练</span>
          <ChevronRight className="mx-1 h-4 w-4" />
          <span className="font-medium text-gray-900">快速建模</span>
        </div>
        <a href="#" className="text-sm text-blue-600 hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-1.5 sm:p-2">
        <section className="relative min-h-full overflow-hidden border border-[#d7e3ee] bg-white shadow-sm">
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-2/5 opacity-60 [background:linear-gradient(145deg,transparent_38%,#e7f1fa_39%,transparent_41%,transparent_53%,#e7f1fa_54%,transparent_56%)]" />

          <div className="relative border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h1 className="text-sm font-medium text-gray-800">算法筛选</h1>
                <div className="relative w-[250px]">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                  <input
                    aria-label="搜索算法"
                    readOnly
                    placeholder="请输入算法名称"
                    className="h-7 w-full border border-gray-200 bg-white pl-8 pr-2 text-xs text-gray-700 outline-none placeholder:text-gray-400"
                  />
                </div>
                <button type="button" className="h-7 border border-gray-200 bg-gray-50 px-4 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600">
                  搜索
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowTrainingList(true)}
                className="h-7 shrink-0 border border-blue-500 bg-white px-4 text-xs text-blue-600 transition-colors hover:bg-blue-50"
              >
                查看训练列表
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <FilterRow label="来源">
                {sourceOptions.map((option, index) => (
                  <FilterChip key={option} label={option} active={index === 0} />
                ))}
              </FilterRow>
              <FilterRow label="算法框架">
                {frameworks.map((framework, index) => (
                  <FilterChip key={framework} label={framework} active={index === 0} />
                ))}
              </FilterRow>
              <FilterRow label="算法类别">
                {algorithmCategories.map((category, index) => (
                  <FilterChip key={category} label={category} active={index === 0} />
                ))}
              </FilterRow>
            </div>
          </div>

          <div className="relative grid grid-cols-1 gap-2 p-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <button
              type="button"
              className="flex min-h-[112px] flex-col items-center justify-center border border-gray-200 bg-white text-gray-500 transition-shadow hover:shadow-md"
            >
              <UploadCloud className="mb-2 h-7 w-7 stroke-1 text-gray-500" />
              <span className="text-xs">上传自定义算法</span>
            </button>

            {algorithms.map((algorithm) => (
              <article
                key={algorithm.name}
                className="flex min-h-[112px] flex-col justify-between border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md"
              >
                <div>
                  <h2 className="truncate text-sm font-semibold text-gray-800" title={algorithm.name}>
                    {algorithm.name}
                  </h2>
                  <p className="mt-3 truncate text-xs text-gray-600">
                    {algorithm.framework}，{algorithm.category}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {algorithm.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 bg-blue-50 px-1.5 py-0.5 text-[11px] text-blue-600">
                      {tag === "训练" && <FilePlus2 className="h-3 w-3" />}
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {showTrainingList && (
        <TrainingListModal
          onClose={() => setShowTrainingList(false)}
          onReport={setReportTask}
        />
      )}
      {reportTask && <TrainingReportModal task={reportTask} onClose={() => setReportTask(null)} />}
    </main>
  );
}
