"use client";

import { useState } from "react";
import { ChevronRight, FilePlus2, Search, UploadCloud, X } from "lucide-react";

type DataType = "结构化数据" | "图像任务";
type TaskType =
  | "二分类"
  | "多分类"
  | "聚类"
  | "回归"
  | "图像分类"
  | "目标检测"
  | "语义分割"
  | "姿态估计";

type MetricCard = { label: string; value: string; change?: string };
type DetailedRow = { dimension: string; values: string[] };
type ReportConfig = {
  columns: string[];
  metrics: MetricCard[];
  rows: DetailedRow[];
  summary: string;
};

type TrainingTask = {
  name: string;
  algorithm: string;
  dataType: DataType;
  taskType: TaskType;
  submitter: string;
  submittedAt: string;
  params: string;
  actions: string[];
};

const sourceOptions = ["全部", "自定义算法", "平台预置算法"];
const frameworks = ["全部", "TensorFlow", "TensorFlow1", "PyTorch", "Sklearn", "XGBoost", "FastText", "Caffe", "Bert", "Onnx", "Darknet", "CenterNet", "TensorRT", "HuggingFace Transformers", "脚本-模型", "MXNet", "Xlearn"];
const algorithmCategories = ["全部", "二分类", "多分类", "文本分类", "聚类", "回归", "离线检测", "自然语言分析", "推荐", "图像分类", "问答", "排序", "语义分割", "实例分割"];

const algorithms = [
  { name: "YOLO11: pose", framework: "PyTorch", category: "姿态估计", tags: ["训练", "平台预置算法"] },
  { name: "YOLO11: segment", framework: "PyTorch", category: "语义分割", tags: ["训练", "平台预置算法"] },
  { name: "YOLO11: classify", framework: "PyTorch", category: "图像分类", tags: ["训练", "平台预置算法"] },
  { name: "YOLO11: det", framework: "PyTorch", category: "目标检测", tags: ["训练", "平台预置算法"] },
  { name: "ALBert", framework: "PyTorch", category: "自然语言分析/文本分类", tags: ["平台预置算法"] },
  { name: "TinyBert", framework: "PyTorch", category: "自然语言分析/文本分类", tags: ["平台预置算法"] },
  { name: "XGBoost 2.0: Multi Classification", framework: "XGBoost", category: "多分类", tags: ["训练", "平台预置算法"] },
];

const trainingTasks: TrainingTask[] = [
  { name: "客户流失预测", algorithm: "XGBoost Binary Classifier", dataType: "结构化数据", taskType: "二分类", submitter: "赵鑫瑞", submittedAt: "2026-07-06 10:59:39", params: '{ "max_depth": 8, ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "商品标签识别", algorithm: "XGBoost Multi Classification", dataType: "结构化数据", taskType: "多分类", submitter: "马胜雨", submittedAt: "2026-06-18 14:08:27", params: '{ "num_class": 3, ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "用户分群分析", algorithm: "Sklearn GaussianMixture", dataType: "结构化数据", taskType: "聚类", submitter: "张悦", submittedAt: "2026-05-21 11:26:44", params: '{ "n_components": 5, ...', actions: ["查看训练数据集", "查看报告"] },
  { name: "商品销量预测", algorithm: "XGBoost Regressor", dataType: "结构化数据", taskType: "回归", submitter: "陈宇", submittedAt: "2026-05-09 09:35:18", params: '{ "objective": "reg:squarederror", ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "商品主图分类", algorithm: "YOLO11: classify", dataType: "图像任务", taskType: "图像分类", submitter: "李相廷", submittedAt: "2026-04-03 18:07:27", params: '{ "epochs": 500, ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "验证码目标检测", algorithm: "YOLO11: det", dataType: "图像任务", taskType: "目标检测", submitter: "李相廷", submittedAt: "2026-04-03 17:58:42", params: '{ "epochs": 500, ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "道路场景分割", algorithm: "YOLO11: segment", dataType: "图像任务", taskType: "语义分割", submitter: "王敏", submittedAt: "2026-03-16 18:32:21", params: '{ "imgsz": 640, ...', actions: ["查看模型", "查看训练数据集", "查看报告"] },
  { name: "人体关键点识别", algorithm: "YOLO11: pose", dataType: "图像任务", taskType: "姿态估计", submitter: "张悦", submittedAt: "2026-01-28 17:05:10", params: '{ "epochs": 100, ...', actions: ["查看训练数据集", "查看报告"] },
];

const reportConfigs: Record<TaskType, ReportConfig> = {
  二分类: {
    metrics: [{ label: "准确率 Accuracy", value: "94.82%", change: "+2.31%" }, { label: "精确率 Precision", value: "93.76%", change: "+1.84%" }, { label: "召回率 Recall", value: "92.58%", change: "+1.26%" }, { label: "F1 Score", value: "93.17%", change: "+1.53%" }, { label: "AUC", value: "0.9684", change: "+0.021" }, { label: "Log Loss", value: "0.1286", change: "-0.034" }],
    columns: ["类别", "样本数", "Precision", "Recall", "F1 Score", "Support"],
    rows: [{ dimension: "负类（未流失）", values: ["1,850", "95.12%", "94.36%", "94.74%", "1,850"] }, { dimension: "正类（流失）", values: ["1,150", "92.45%", "91.78%", "92.11%", "1,150"] }, { dimension: "宏平均", values: ["3,000", "93.76%", "93.07%", "93.43%", "3,000"] }],
    summary: "二分类模型在验证集上的区分能力良好，AUC 为 0.9684，正类召回率达到 91.78%。",
  },
  多分类: {
    metrics: [{ label: "准确率 Accuracy", value: "91.64%", change: "+1.78%" }, { label: "Macro Precision", value: "90.83%", change: "+1.52%" }, { label: "Macro Recall", value: "89.97%", change: "+1.31%" }, { label: "Macro F1", value: "90.40%", change: "+1.41%" }, { label: "Weighted F1", value: "91.48%", change: "+1.63%" }, { label: "Log Loss", value: "0.2471", change: "-0.052" }],
    columns: ["类别", "样本数", "Precision", "Recall", "F1 Score", "Support"],
    rows: [{ dimension: "类别 A", values: ["1,240", "92.30%", "91.08%", "91.69%", "1,240"] }, { dimension: "类别 B", values: ["986", "89.67%", "88.84%", "89.25%", "986"] }, { dimension: "类别 C", values: ["774", "90.51%", "89.98%", "90.24%", "774"] }, { dimension: "加权平均", values: ["3,000", "91.32%", "91.64%", "91.48%", "3,000"] }],
    summary: "多分类模型各类别预测较均衡，Weighted F1 为 91.48%，可继续关注类别 B 的召回率。",
  },
  聚类: {
    metrics: [{ label: "轮廓系数 Silhouette", value: "0.624", change: "+0.046" }, { label: "Calinski-Harabasz", value: "1,842.6", change: "+126.4" }, { label: "Davies-Bouldin", value: "0.583", change: "-0.071" }, { label: "簇内平方和 WCSS", value: "2,486.9", change: "-163.2" }, { label: "聚类数量", value: "5", change: "0" }, { label: "样本覆盖率", value: "100%", change: "0" }],
    columns: ["簇", "样本数", "占比", "簇内距离", "中心距离", "轮廓系数"],
    rows: [{ dimension: "簇 0", values: ["812", "27.1%", "0.382", "1.974", "0.651"] }, { dimension: "簇 1", values: ["694", "23.1%", "0.416", "2.103", "0.618"] }, { dimension: "簇 2", values: ["586", "19.5%", "0.397", "1.865", "0.633"] }, { dimension: "其他簇", values: ["908", "30.3%", "0.441", "2.218", "0.594"] }],
    summary: "聚类结果具有较好的簇间分离度和簇内紧凑度，Davies-Bouldin 指数较低，适合用于用户分群分析。",
  },
  回归: {
    metrics: [{ label: "MAE", value: "12.46", change: "-1.18" }, { label: "MSE", value: "286.31", change: "-34.72" }, { label: "RMSE", value: "16.92", change: "-1.05" }, { label: "R²", value: "0.914", change: "+0.018" }, { label: "MAPE", value: "8.27%", change: "-0.93%" }, { label: "解释方差", value: "0.916", change: "+0.017" }],
    columns: ["数据集", "样本数", "MAE", "MSE", "RMSE", "R²"],
    rows: [{ dimension: "训练集", values: ["12,000", "10.83", "217.52", "14.75", "0.938"] }, { dimension: "验证集", values: ["3,000", "12.46", "286.31", "16.92", "0.914"] }, { dimension: "测试集", values: ["3,000", "12.89", "298.74", "17.28", "0.908"] }],
    summary: "回归模型在验证集与测试集上误差稳定，R² 超过 0.90，适用于销量趋势预测。",
  },
  图像分类: {
    metrics: [{ label: "Top-1 Accuracy", value: "96.28%", change: "+1.42%" }, { label: "Top-5 Accuracy", value: "99.42%", change: "+0.38%" }, { label: "Precision", value: "95.83%", change: "+1.17%" }, { label: "Recall", value: "95.46%", change: "+1.08%" }, { label: "F1 Score", value: "95.64%", change: "+1.12%" }, { label: "混淆矩阵准确率", value: "96.28%", change: "+1.42%" }],
    columns: ["类别", "图片数", "Precision", "Recall", "F1 Score", "Top-1 Acc"],
    rows: [{ dimension: "服饰", values: ["1,050", "96.12%", "95.43%", "95.77%", "96.10%"] }, { dimension: "数码", values: ["942", "95.34%", "96.18%", "95.76%", "96.02%"] }, { dimension: "家居", values: ["1,008", "96.05%", "94.77%", "95.41%", "96.71%"] }],
    summary: "图像分类模型 Top-1 Accuracy 为 96.28%，主要类别间混淆较少，适合用于商品主图自动分类。",
  },
  目标检测: {
    metrics: [{ label: "mAP@0.5", value: "92.64%", change: "+2.08%" }, { label: "mAP@0.5:0.95", value: "76.38%", change: "+1.76%" }, { label: "Precision", value: "93.21%", change: "+1.42%" }, { label: "Recall", value: "90.87%", change: "+1.35%" }, { label: "F1 Score", value: "92.03%", change: "+1.38%" }, { label: "检测速度", value: "8.6 ms/img", change: "-0.7 ms" }],
    columns: ["类别", "标注数", "Precision", "Recall", "AP@0.5", "AP@0.5:0.95"],
    rows: [{ dimension: "验证码", values: ["2,470", "93.21%", "90.87%", "92.64%", "76.38%"] }, { dimension: "字符区域", values: ["1,884", "91.96%", "89.44%", "90.83%", "73.62%"] }],
    summary: "目标检测模型在验证集上 mAP@0.5 达到 92.64%，推理速度满足实时验证码定位场景。",
  },
  语义分割: {
    metrics: [{ label: "mIoU", value: "78.46%", change: "+2.34%" }, { label: "Pixel Accuracy", value: "93.18%", change: "+1.05%" }, { label: "Mean Accuracy", value: "85.72%", change: "+1.89%" }, { label: "FWIoU", value: "88.63%", change: "+1.62%" }, { label: "Dice", value: "86.94%", change: "+2.11%" }, { label: "验证集 Loss", value: "0.214", change: "-0.041" }],
    columns: ["类别", "像素数", "IoU", "Dice", "Pixel Acc", "类别准确率"],
    rows: [{ dimension: "道路", values: ["4.2M", "85.71%", "92.31%", "96.42%", "91.27%"] }, { dimension: "车辆", values: ["1.1M", "76.48%", "86.68%", "93.20%", "85.06%"] }, { dimension: "行人", values: ["0.6M", "70.32%", "82.56%", "89.74%", "80.84%"] }],
    summary: "语义分割模型的 mIoU 为 78.46%，道路区域表现稳定，行人小目标仍可通过数据增强继续优化。",
  },
  姿态估计: {
    metrics: [{ label: "AP@0.5", value: "90.18%", change: "+1.85%" }, { label: "AP@0.75", value: "78.92%", change: "+2.09%" }, { label: "mAP", value: "74.36%", change: "+1.67%" }, { label: "关键点召回率", value: "88.73%", change: "+1.31%" }, { label: "PCK@0.2", value: "92.84%", change: "+1.56%" }, { label: "检测速度", value: "12.4 ms/img", change: "-0.4 ms" }],
    columns: ["关键点/类别", "标注数", "AP@0.5", "AP@0.75", "PCK@0.2", "召回率"],
    rows: [{ dimension: "上肢关键点", values: ["4,120", "91.26%", "80.41%", "93.75%", "89.62%"] }, { dimension: "下肢关键点", values: ["4,120", "89.08%", "77.56%", "92.13%", "87.84%"] }, { dimension: "躯干关键点", values: ["1,648", "92.74%", "81.92%", "94.66%", "90.41%"] }],
    summary: "姿态估计模型关键点召回率达到 88.73%，PCK@0.2 为 92.84%，可满足人体姿态分析场景。",
  },
};

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex items-start gap-4"><span className="w-12 shrink-0 pt-1 text-right text-xs font-medium text-gray-700">{label}:</span><div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">{children}</div></div>;
}

function FilterChip({ label, active = false }: { label: string; active?: boolean }) {
  return <button type="button" className={`h-7 rounded border px-3 text-xs transition-colors ${active ? "border-blue-500 bg-blue-50 text-blue-600" : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:text-blue-600"}`}>{label}</button>;
}

function TrainingReportModal({ task, onClose }: { task: TrainingTask; onClose: () => void }) {
  const report = reportConfigs[task.taskType];
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-6">
      <section className="flex max-h-[calc(100vh-48px)] w-full max-w-[1080px] flex-col overflow-hidden bg-white shadow-2xl">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-[#f4f5f6] px-6">
          <div className="flex min-w-0 items-center gap-3"><h2 className="shrink-0 text-base font-semibold text-gray-800">模型训练评估报告</h2><span className="truncate text-xs text-gray-500">{task.name} · {task.algorithm}</span></div>
          <button type="button" aria-label="关闭训练报告" onClick={onClose} className="text-gray-400 hover:text-gray-700"><X className="h-5 w-5" /></button>
        </header>
        <div className="min-h-0 flex-1 overflow-auto px-6 py-5">
          <div className="mb-5 grid grid-cols-2 gap-3 text-xs text-gray-600 md:grid-cols-3 lg:grid-cols-6">
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">数据类型</span><p className="mt-1 text-gray-700">{task.dataType}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">任务类型</span><p className="mt-1 text-blue-600">{task.taskType}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">提交者</span><p className="mt-1 text-gray-700">{task.submitter}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">提交时间</span><p className="mt-1 text-gray-700">{task.submittedAt}</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">评估数据集</span><p className="mt-1 text-gray-700">验证集</p></div>
            <div className="border border-gray-100 bg-gray-50 px-3 py-2"><span className="text-gray-400">评估状态</span><p className="mt-1 text-emerald-600">已完成</p></div>
          </div>
          <section><h3 className="mb-3 border-l-2 border-blue-500 pl-2 text-sm font-medium text-gray-800">整体指标</h3><div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{report.metrics.map((metric) => <div key={metric.label} className="border border-gray-200 bg-white px-3 py-3 shadow-sm"><p className="truncate text-xs text-gray-500" title={metric.label}>{metric.label}</p><p className="mt-2 text-xl font-semibold text-gray-800">{metric.value}</p>{metric.change && <p className={`mt-1 text-xs ${metric.change.startsWith("-") ? "text-emerald-600" : "text-blue-600"}`}>较上次 {metric.change}</p>}</div>)}</div></section>
          <section className="mt-6"><h3 className="mb-3 border-l-2 border-blue-500 pl-2 text-sm font-medium text-gray-800">详细指标</h3><div className="overflow-x-auto border border-gray-200"><table className="w-full min-w-[760px] border-collapse text-xs text-gray-600"><thead className="bg-[#f5f6fa] text-left text-gray-700"><tr>{report.columns.map((column) => <th key={column} className="px-3 py-3 font-medium">{column}</th>)}</tr></thead><tbody>{report.rows.map((row, index) => <tr key={row.dimension} className={`border-t border-gray-100 ${index === report.rows.length - 1 ? "bg-gray-50" : "bg-white"}`}><td className="px-3 py-3 font-medium text-gray-700">{row.dimension}</td>{row.values.map((value, valueIndex) => <td key={`${row.dimension}-${valueIndex}`} className="px-3 py-3">{value}</td>)}</tr>)}</tbody></table></div></section>
          <div className="mt-5 border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-700">评估摘要：{report.summary}</div>
        </div>
      </section>
    </div>
  );
}

function TrainingListModal({ onClose, onReport }: { onClose: () => void; onReport: (task: TrainingTask) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-6">
      <section className="flex h-[540px] w-full max-w-[1060px] flex-col overflow-hidden bg-white shadow-2xl">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-[#f4f5f6] px-6"><h2 className="text-base font-semibold text-gray-800">全部任务</h2><button type="button" aria-label="关闭训练列表" onClick={onClose} className="text-gray-400 hover:text-gray-700"><X className="h-5 w-5" /></button></header>
        <div className="min-h-0 flex-1 overflow-auto px-6 py-6"><table className="w-full min-w-[960px] table-fixed border-collapse text-xs text-gray-600"><thead className="sticky top-0 z-10 bg-[#f5f6fa] text-left text-gray-700"><tr><th className="w-[12%] px-2 py-3 font-medium">任务名</th><th className="w-[17%] px-2 py-3 font-medium">算法名称</th><th className="w-[9%] px-2 py-3 font-medium">数据类型</th><th className="w-[10%] px-2 py-3 font-medium">任务类型</th><th className="w-[11%] px-2 py-3 font-medium">提交者</th><th className="w-[17%] px-2 py-3 font-medium">提交时间 ↕</th><th className="w-[24%] px-2 py-3 font-medium">操作</th></tr></thead><tbody>{trainingTasks.map((task, index) => <tr key={`${task.name}-${task.submittedAt}`} className={`border-b border-gray-100 ${index % 2 === 1 ? "bg-[#fafbfc]" : "bg-white"}`}><td className="truncate px-2 py-3 text-blue-700" title={task.name}>{task.name}</td><td className="truncate px-2 py-3 text-gray-700" title={task.algorithm}>{task.algorithm}</td><td className="px-2 py-3">{task.dataType}</td><td className="px-2 py-3"><span className="bg-blue-50 px-1.5 py-0.5 text-blue-600">{task.taskType}</span></td><td className="px-2 py-3">{task.submitter}</td><td className="px-2 py-3 whitespace-nowrap">{task.submittedAt}</td><td className="px-2 py-3"><div className="flex flex-wrap gap-x-3 gap-y-1">{task.actions.map((action) => <button key={action} type="button" onClick={() => action === "查看报告" && onReport(task)} className="whitespace-nowrap text-blue-700 hover:underline">{action}</button>)}</div></td></tr>)}</tbody></table></div>
        <footer className="flex h-14 shrink-0 items-center justify-end gap-4 border-t border-gray-200 bg-[#f7f8fb] px-6 text-xs text-gray-600"><span>共 63 条</span><select aria-label="每页条数" defaultValue="20" className="h-8 border border-gray-200 bg-white px-2 outline-none"><option value="20">20条/页</option></select><button type="button" className="px-2 text-gray-400">‹</button><button type="button" className="h-8 w-8 bg-blue-600 font-medium text-white">1</button>{[2, 3, 4].map((page) => <button key={page} type="button" className="h-8 w-8 hover:bg-gray-200">{page}</button>)}<button type="button" className="px-2 text-gray-600">›</button><span>前往</span><input aria-label="跳转页码" defaultValue="1" className="h-8 w-10 border border-gray-200 bg-white text-center outline-none" /><span>页</span></footer>
      </section>
    </div>
  );
}

export default function QuickModelingPage() {
  const [showTrainingList, setShowTrainingList] = useState(false);
  const [reportTask, setReportTask] = useState<TrainingTask | null>(null);
  return (
    <main className="ml-[248px] flex h-screen flex-col overflow-hidden bg-[#f4f7fa] pt-14">
      <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6"><div className="flex items-center text-sm text-gray-500"><span>开发训练</span><ChevronRight className="mx-1 h-4 w-4" /><span className="font-medium text-gray-900">快速建模</span></div><a href="#" className="text-sm text-blue-600 hover:underline">TAI 帮助文档</a></div>
      <div className="min-h-0 flex-1 overflow-auto p-1.5 sm:p-2"><section className="relative min-h-full overflow-hidden border border-[#d7e3ee] bg-white shadow-sm"><div className="pointer-events-none absolute right-0 top-0 h-40 w-2/5 opacity-60 [background:linear-gradient(145deg,transparent_38%,#e7f1fa_39%,transparent_41%,transparent_53%,#e7f1fa_54%,transparent_56%)]" />
        <div className="relative border-b border-gray-200 px-6 py-4"><div className="flex items-center justify-between gap-4"><div className="flex items-center gap-3"><h1 className="text-sm font-medium text-gray-800">算法筛选</h1><div className="relative w-[250px]"><Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" /><input aria-label="搜索算法" readOnly placeholder="请输入算法名称" className="h-7 w-full border border-gray-200 bg-white pl-8 pr-2 text-xs text-gray-700 outline-none placeholder:text-gray-400" /></div><button type="button" className="h-7 border border-gray-200 bg-gray-50 px-4 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600">搜索</button></div><button type="button" onClick={() => setShowTrainingList(true)} className="h-7 shrink-0 border border-blue-500 bg-white px-4 text-xs text-blue-600 transition-colors hover:bg-blue-50">查看训练列表</button></div>
          <div className="mt-3 space-y-2"><FilterRow label="来源">{sourceOptions.map((option, index) => <FilterChip key={option} label={option} active={index === 0} />)}</FilterRow><FilterRow label="算法框架">{frameworks.map((framework, index) => <FilterChip key={framework} label={framework} active={index === 0} />)}</FilterRow><FilterRow label="算法类别">{algorithmCategories.map((category, index) => <FilterChip key={category} label={category} active={index === 0} />)}</FilterRow></div>
        </div>
        <div className="relative grid grid-cols-1 gap-2 p-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"><button type="button" className="flex min-h-[112px] flex-col items-center justify-center border border-gray-200 bg-white text-gray-500 transition-shadow hover:shadow-md"><UploadCloud className="mb-2 h-7 w-7 stroke-1 text-gray-500" /><span className="text-xs">上传自定义算法</span></button>{algorithms.map((algorithm) => <article key={algorithm.name} className="flex min-h-[112px] flex-col justify-between border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md"><div><h2 className="truncate text-sm font-semibold text-gray-800" title={algorithm.name}>{algorithm.name}</h2><p className="mt-3 truncate text-xs text-gray-600">{algorithm.framework}，{algorithm.category}</p></div><div className="mt-3 flex items-center gap-2">{algorithm.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1 bg-blue-50 px-1.5 py-0.5 text-[11px] text-blue-600">{tag === "训练" && <FilePlus2 className="h-3 w-3" />}{tag}</span>)}</div></article>)}</div>
      </section></div>
      {showTrainingList && <TrainingListModal onClose={() => setShowTrainingList(false)} onReport={setReportTask} />}
      {reportTask && <TrainingReportModal task={reportTask} onClose={() => setReportTask(null)} />}
    </main>
  );
}
