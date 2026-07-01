"use client";

import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  X,
  Plus,
  Trash2,
  Search,
  FileText,
  Info,
  ArrowLeft,
  Check,
  Upload,
  Key,
} from "lucide-react";
import Link from "next/link";

// 镜像类型
interface ImageItem {
  id: string;
  name: string;
  versions: {
    address: string;
    description: string;
  }[];
}

type ImageTabType = "official" | "project" | "my" | "custom";
type TrainingMode = "regular" | "autoresearch";

// 镜像标签页
const imageTabs = [
  { key: "official", label: "官方镜像" },
  { key: "project", label: "项目镜像" },
  { key: "my", label: "我的镜像" },
  { key: "custom", label: "自定义镜像" },
];

// 官方镜像数据
const officialImages: ImageItem[] = [
  { id: "llm-pd", name: "llm-pd(pd分离专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/llm-pd:vllm", description: "vllm p/d分离版本" },
    { address: "harbor.qihoo.net/intelligent-egi/llm-pd:sglang", description: "sgLang p/d分离版本" },
  ]},
  { id: "deeprl", name: "deeprl(强化专用,base verl)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/deeprl:latest", description: "强化学习基础镜像" },
  ]},
  { id: "vllm-base", name: "vllm-base(高效模式分布式专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/vllm-base:latest", description: "vLLM分布式推理" },
  ]},
  { id: "hbox-ray", name: "hbox-ray", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/hbox-ray:latest", description: "Ray分布式框架" },
  ]},
  { id: "qlm", name: "QLM", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/qlm:latest", description: "QLM量化推理" },
  ]},
  { id: "notebook", name: "notebook(交互式建模专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/notebook:latest", description: "Jupyter交互式环境" },
  ]},
  { id: "notebook-npu", name: "notebook-npu(昇腾专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/notebook-npu:latest", description: "昇腾NPU交互式环境" },
  ]},
  { id: "gaia", name: "gaia(推理专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/gaia:latest", description: "Gaia推理引擎" },
  ]},
  { id: "gaia-inference-gpu", name: "gaia-inference-gpu(推理专用)", versions: [
    { address: "harbor.qihoo.net/intelligent-egi/gaia-inference-gpu:latest", description: "Gaia GPU推理" },
  ]},
];

export default function NewDistributedTrainingPage() {
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [trainingMode, setTrainingMode] = useState<TrainingMode>("regular");
  const [taskName, setTaskName] = useState("");
  const [showInputAdvanced, setShowInputAdvanced] = useState(false);
  const [yamlConfig, setYamlConfig] = useState(`# 训练任务配置
training:
  epochs: 10
  batch_size: 32
  learning_rate: 0.001
  optimizer: adam
  scheduler: cosine

# 资源配置
resources:
  gpu_per_node: 1
  num_nodes: 1

# 数据配置
data:
  train_data_path: /data/train
  val_data_path: /data/val
  num_workers: 4`);
  const [remark, setRemark] = useState("");
  const [tag, setTag] = useState("");
  const [imageName, setImageName] = useState("");
  const [workPath, setWorkPath] = useState("/root/my_dir");
  const [command, setCommand] = useState("");
  const [envVars, setEnvVars] = useState<{ key: string; value: string }[]>([]);
  const [bigDataAccount, setBigDataAccount] = useState("");
  const [retryOnFailure, setRetryOnFailure] = useState(false);
  const [expectedDays, setExpectedDays] = useState(0);
  const [expectedHours, setExpectedHours] = useState(0);
  const [expectedMinutes, setExpectedMinutes] = useState(0);
  const [dataSources, setDataSources] = useState<{ source: string; subSource: string; mount: string }[]>([
    { source: "Polefs", subSource: "", mount: "" },
  ]);
  const [taskType, setTaskType] = useState<"pytorch" | "ray">("pytorch");
  const [autoModel, setAutoModel] = useState("");
  const [autoApiKey, setAutoApiKey] = useState("");
  const [researchGoal, setResearchGoal] = useState("");
  const [evaluationMetric, setEvaluationMetric] = useState("val_bpb");
  const [trainDataPath, setTrainDataPath] = useState("/data/train");
  const [validationDataPath, setValidationDataPath] = useState("/data/val");
  const [experimentDuration, setExperimentDuration] = useState(5);
  const [maxExperimentRounds, setMaxExperimentRounds] = useState(100);
  const [outputDir, setOutputDir] = useState("/output/autoresearch");
  const [trainScript, setTrainScript] = useState<File | null>(null);
  const [priority, setPriority] = useState("P3");
  const [resourceType, setResourceType] = useState("AI算力池");
  const [gpuType, setGpuType] = useState("gpu");
  const [resources, setResources] = useState<{ name: string; count: number }[]>([]);

  // 添加镜像弹窗状态
  const [showImageModal, setShowImageModal] = useState(false);
  const [activeImageTab, setActiveImageTab] = useState<ImageTabType>("official");
  const [imageSearchText, setImageSearchText] = useState("");
  const [selectedImageId, setSelectedImageId] = useState<string>("");
  const [selectedImageVersion, setSelectedImageVersion] = useState<string>("");

  // 添加资源抽屉状态
  const [showResourceDrawer, setShowResourceDrawer] = useState(false);
  const [resourceConfigs, setResourceConfigs] = useState([
    { id: 1, name: "配置1" }
  ]);
  const [activeConfigId, setActiveConfigId] = useState(1);
  const [selectedCluster, setSelectedCluster] = useState("lycc");
  const [selectedCardType, setSelectedCardType] = useState("V100");
  const [selectedSpec, setSelectedSpec] = useState("V100-32G-基础版");
  const [selectedGpuType, setSelectedGpuType] = useState<"physical" | "vgpu">("physical");
  const [selectedSpecRow, setSelectedSpecRow] = useState(0);

  const changeTrainingMode = (mode: TrainingMode) => {
    setTrainingMode(mode);
  };

  // 集群选项
  const clusterOptions = [
    { value: "lycc", label: "lycc", status: "闲" },
    { value: "zzzc", label: "zzzc", status: "闲" },
    { value: "shcdt", label: "shcdt", status: "闲" },
    { value: "bjzdt", label: "bjzdt", status: "闲" },
    { value: "zzdt", label: "zzdt", status: "闲" },
    { value: "shyc2", label: "shyc2", status: "闲" },
    { value: "zzzc2", label: "zzzc2", status: "闲" },
    { value: "bjwdt", label: "bjwdt", status: "闲" },
  ];

  // 卡型选项
  const cardTypeOptions = [
    { value: "V100", label: "V100", status: "闲" },
    { value: "P40", label: "P40", status: "闲" },
    { value: "A100", label: "A100", status: "闲" },
    { value: "T4", label: "T4", status: "" },
    { value: "AMP", label: "AMP", status: "" },
    { value: "K40M", label: "K40M", status: "" },
  ];

  // 规格详情
  const specDetails = [
    { cpu: 7, memory: 40, gpu: 1, vram: 32, price: 0.90, available: 0 },
    { cpu: 14, memory: 80, gpu: 2, vram: 64, price: 1.80, available: 0 },
    { cpu: 21, memory: 120, gpu: 3, vram: 96, price: 2.70, available: 0 },
    { cpu: 28, memory: 160, gpu: 4, vram: 128, price: 3.60, available: 0 },
  ];

  // 优先级选项
  const priorities = [
    { value: "P0", label: "P0", desc: "可抢占低优先级任务，计费*1.3" },
    { value: "P1", label: "P1", desc: "可抢占低优先级任务，计费*1.2" },
    { value: "P2", label: "P2", desc: "可抢占低优先级任务，计费*1.1" },
    { value: "P3", label: "P3", desc: "既不可抢占也不可被抢占，计费*1" },
    { value: "P4", label: "P4", desc: "可被抢占，计费*0.95" },
    { value: "P5", label: "P5", desc: "可被抢占，计费*0.9" },
  ];

  // 添加资源配置
  const addResourceConfig = () => {
    const newId = Math.max(...resourceConfigs.map(c => c.id)) + 1;
    setResourceConfigs([
      ...resourceConfigs,
      { id: newId, name: `配置${newId}` }
    ]);
    setActiveConfigId(newId);
  };

  // 删除资源配置
  const removeResourceConfig = (id: number) => {
    if (resourceConfigs.length > 1) {
      const newConfigs = resourceConfigs.filter(c => c.id !== id);
      setResourceConfigs(newConfigs);
      if (activeConfigId === id) {
        setActiveConfigId(newConfigs[0].id);
      }
    }
  };

  // 过滤镜像列表
  const filteredImages = officialImages.filter(img => 
    img.name.toLowerCase().includes(imageSearchText.toLowerCase())
  );

  // 获取选中镜像的版本列表
  const selectedImage = officialImages.find(img => img.id === selectedImageId);

  // 打开添加镜像弹窗
  const openImageModal = () => {
    setShowImageModal(true);
    setSelectedImageId("");
    setSelectedImageVersion("");
    setImageSearchText("");
    setActiveImageTab("official");
  };

  // 确认选择镜像
  const confirmImageSelection = () => {
    if (selectedImageVersion) {
      setImageName(selectedImageVersion);
      setShowImageModal(false);
    }
  };

  const addEnvVar = () => {
    setEnvVars([...envVars, { key: "", value: "" }]);
  };

  const removeEnvVar = (index: number) => {
    setEnvVars(envVars.filter((_, i) => i !== index));
  };

  const updateEnvVar = (index: number, field: "key" | "value", val: string) => {
    const updated = [...envVars];
    updated[index][field] = val;
    setEnvVars(updated);
  };

  const addDataSource = () => {
    setDataSources([...dataSources, { source: "Polefs", subSource: "", mount: "" }]);
  };

  const removeDataSource = (index: number) => {
    if (dataSources.length > 1) {
      setDataSources(dataSources.filter((_, i) => i !== index));
    }
  };

  const updateDataSource = (index: number, field: "source" | "subSource" | "mount", val: string) => {
    const updated = [...dataSources];
    updated[index][field] = val;
    setDataSources(updated);
  };

  const addResource = () => {
    setResources([...resources, { name: "", count: 1 }]);
  };

  const removeResource = (index: number) => {
    setResources(resources.filter((_, i) => i !== index));
  };

  const updateResource = (index: number, field: "name" | "count", val: string | number) => {
    const updated = [...resources];
    updated[index][field] = val as never;
    setResources(updated);
  };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span className="hover:text-blue-600 cursor-pointer">开发训练</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/dev-training/distributed-training" className="hover:text-blue-600">分布式训练</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">创建作业</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* 任务配置 */}
          <div className="mb-8">
            <h2 className="flex items-center text-base font-bold text-gray-800 mb-2">
              <span className="w-1 h-4 bg-blue-600 mr-2"></span>
              任务配置
              <span className="text-sm font-normal text-gray-400 ml-2">在此您可提交Hbox2.0训练任务，详细说明请查看<a href="#" className="text-blue-600 hover:underline">配置说明</a>。</span>
            </h2>
            <div className="ml-3 space-y-4">
              {/* 训练方式 */}
              <div>
                <div className="flex items-center">
                  <label className="w-24 text-sm text-gray-700 flex-shrink-0">
                    <span className="text-red-500">*</span>训练方式：
                  </label>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="trainingMode"
                        value="regular"
                        checked={trainingMode === "regular"}
                        onChange={() => changeTrainingMode("regular")}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">常规训练</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="trainingMode"
                        value="autoresearch"
                        checked={trainingMode === "autoresearch"}
                        onChange={() => changeTrainingMode("autoresearch")}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">自动训练（AutoResearch）</span>
                    </label>
                  </div>
                </div>
                {trainingMode === "autoresearch" && (
                  <div className="ml-24 mt-1">
                    <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded">
                      AutoResearch 使用智能体自动修改训练代码、运行实验并根据指标选择更优方案
                    </span>
                  </div>
                )}
              </div>

              {/* 作业名称 */}
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">
                  <span className="text-red-500">*</span>作业名称：
                </label>
                <input
                  type="text"
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  placeholder="请输入训练名"
                  className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                />
              </div>

              {/* 备注 */}
              <div className="flex items-start">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">备注：</label>
                <div className="flex-1 relative">
                  <textarea
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    placeholder="请输入内容"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 rounded text-sm resize-none focus:outline-none focus:border-blue-400"
                  />
                  <div className="absolute bottom-1 right-1 w-4 h-4 cursor-se-resize text-gray-300 hover:text-gray-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 22H12M22 22V12M22 22L12 12M12 22V12" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* 标签 */}
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">标签：</label>
                <select
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm text-gray-400 focus:outline-none focus:border-blue-400"
                >
                  <option value="">请选择标签</option>
                  <option value="train">训练</option>
                  <option value="test">测试</option>
                  <option value="debug">调试</option>
                </select>
              </div>
            </div>
          </div>

          {/* 镜像配置 */}
          <div className="mb-8">
            <h2 className="flex items-center text-base font-bold text-gray-800 mb-2">
              <span className="w-1 h-4 bg-blue-600 mr-2"></span>
              镜像配置
              <span className="text-sm font-normal text-gray-400 ml-2">配置镜像运行相关参数，系统将从"人工路径"下执行"启动命令"。</span>
            </h2>
            <div className="ml-3 space-y-4">
              {/* 选择镜像 */}
              {trainingMode === "autoresearch" ? (
                <div className="flex items-start">
                  <label className="w-24 text-sm text-gray-800 flex-shrink-0 pt-2">
                    <span className="text-red-500">*</span>选择镜像：
                  </label>
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded p-3">
                    <div className="text-sm text-gray-500 mb-1">autoresearch:latest</div>
                    <div className="text-xs text-gray-400">harbor.qihoo.net/intelligent-egi/autoresearch:latest</div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center">
                  <label className="w-24 text-sm text-gray-800 flex-shrink-0">
                    <span className="text-red-500">*</span>选择镜像：
                  </label>
                  {imageName ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-700">{imageName}</span>
                      <button
                        onClick={openImageModal}
                        className="text-blue-600 text-sm hover:underline"
                      >
                        更换
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={openImageModal}
                      className="px-4 h-9 bg-blue-50 text-blue-600 text-sm rounded border border-blue-200 hover:bg-blue-100 flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      添加镜像
                    </button>
                  )}
                </div>
              )}

              {trainingMode !== "autoresearch" && (
                <>
                  {/* 工作路径 */}
                  <div className="flex items-center">
                    <label className="w-24 text-sm text-gray-800 flex-shrink-0">工作路径：</label>
                    <input
                      type="text"
                      value={workPath}
                      onChange={(e) => setWorkPath(e.target.value)}
                      className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                    />
                  </div>

                  {/* 启动指令 */}
                  <div className="flex items-start">
                    <label className="w-24 text-sm text-gray-800 flex-shrink-0 pt-1.5">
                      <span className="text-red-500">*</span>启动指令：
                    </label>
                    <textarea
                      value={command}
                      onChange={(e) => setCommand(e.target.value)}
                      placeholder=""
                      rows={4}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded text-sm resize-none focus:outline-none focus:border-blue-400"
                    />
                  </div>

                  {/* 高级配置 */}
                  <div className="border-t border-gray-200 pt-4">
                    <button
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="flex items-center gap-2 text-sm text-gray-800 mb-4"
                    >
                      {showAdvanced ? (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      )}
                      高级配置：
                    </button>

                    {showAdvanced && (
                      <div className="ml-6 space-y-4">
                    {/* 大数据账户 */}
                    <div className="flex items-center">
                      <label className="w-24 text-sm text-gray-800 flex-shrink-0">大数据账户：</label>
                      <select
                        value={bigDataAccount}
                        onChange={(e) => setBigDataAccount(e.target.value)}
                        className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm text-gray-400 focus:outline-none focus:border-blue-400"
                      >
                        <option value="">请选择大数据账号</option>
                        <option value="account1">账号1</option>
                        <option value="account2">账号2</option>
                      </select>
                    </div>

                    {/* 失败重试 */}
                    <div className="flex items-center">
                      <label className="w-24 text-sm text-gray-800 flex-shrink-0">失败重试：</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setRetryOnFailure(!retryOnFailure)}
                          className={`relative w-10 h-5 rounded-full transition-colors ${
                            retryOnFailure ? "bg-blue-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                              retryOnFailure ? "translate-x-5" : ""
                            }`}
                          />
                        </button>
                        <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded">
                          提示: 默认三次失败重试。
                        </span>
                      </div>
                    </div>

                    {/* 环境变量 */}
                    <div className="flex items-start">
                      <label className="w-24 text-sm text-gray-800 flex-shrink-0 pt-1.5">环境变量：</label>
                      <div className="flex-1 space-y-2">
                        {envVars.map((env, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={env.key}
                              onChange={(e) => updateEnvVar(index, "key", e.target.value)}
                              placeholder="变量名"
                              className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                            />
                            <input
                              type="text"
                              value={env.value}
                              onChange={(e) => updateEnvVar(index, "value", e.target.value)}
                              placeholder="变量值"
                              className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                            />
                            <button
                              onClick={() => removeEnvVar(index)}
                              className="p-2 text-blue-600 hover:text-blue-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={addEnvVar}
                          className="flex items-center gap-1 text-blue-500 text-sm hover:text-blue-600"
                        >
                          <Plus className="w-4 h-4" />
                          新增环境变量
                        </button>
                      </div>
                    </div>

                    {/* 预期运行时长 */}
                    <div className="flex items-center">
                      <label className="w-24 text-sm text-gray-800 flex-shrink-0">预期运行时长：</label>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                          <button
                            onClick={() => setExpectedDays(Math.max(0, expectedDays - 1))}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={expectedDays}
                            onChange={(e) => setExpectedDays(Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-12 h-8 text-center text-sm border-x border-gray-200 focus:outline-none"
                          />
                          <button
                            onClick={() => setExpectedDays(expectedDays + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm text-gray-500">天</span>
                        <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                          <button
                            onClick={() => setExpectedHours(Math.max(0, expectedHours - 1))}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={expectedHours}
                            onChange={(e) => setExpectedHours(Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-12 h-8 text-center text-sm border-x border-gray-200 focus:outline-none"
                          />
                          <button
                            onClick={() => setExpectedHours(expectedHours + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm text-gray-500">时</span>
                        <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                          <button
                            onClick={() => setExpectedMinutes(Math.max(0, expectedMinutes - 1))}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={expectedMinutes}
                            onChange={(e) => setExpectedMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-12 h-8 text-center text-sm border-x border-gray-200 focus:outline-none"
                          />
                          <button
                            onClick={() => setExpectedMinutes(expectedMinutes + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm text-gray-500">分</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
                  </>
              )}
            </div>
          </div>

          {/* 输入配置 */}
          <div className="mb-8">
            <h2 className="flex items-center text-base font-bold text-gray-800 mb-2">
              <span className="w-1 h-4 bg-blue-600 mr-2"></span>
              输入配置
              <span className="text-sm font-normal text-gray-400 ml-2">选择不同的数据源，配置所需训练代码和数据路径</span>
            </h2>
            <div className="ml-3 space-y-4">
              {/* 数据来源 */}
              <div className="flex items-start">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">
                  <span className="text-red-500">*</span>数据来源：
                </label>
                <div className="flex-1 space-y-2">
                  {dataSources.map((ds, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <select
                        value={ds.source}
                        onChange={(e) => updateDataSource(index, "source", e.target.value)}
                        className="w-28 h-9 px-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                      >
                        <option value="Polefs">Polefs</option>
                        <option value="COS">COS</option>
                        <option value="NAS">NAS</option>
                        <option value="OBS">OBS</option>
                      </select>
                      <select
                        value={ds.subSource}
                        onChange={(e) => updateDataSource(index, "subSource", e.target.value)}
                        className="w-28 h-9 px-2 border border-gray-200 rounded text-sm text-gray-400 focus:outline-none focus:border-blue-400"
                      >
                        <option value="">请选择</option>
                        <option value="source1">数据源1</option>
                        <option value="source2">数据源2</option>
                      </select>
                      <input
                        type="text"
                        value={ds.mount}
                        onChange={(e) => updateDataSource(index, "mount", e.target.value)}
                        placeholder="请输入挂载点,至少输入一级目录,示例/data"
                        className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400 text-right"
                      />
                      {dataSources.length > 1 && (
                        <button
                          onClick={() => removeDataSource(index)}
                          className="p-2 text-blue-600 hover:text-blue-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addDataSource}
                    className="ml-6 flex items-center gap-1 text-blue-500 text-sm hover:text-blue-600"
                  >
                    <Plus className="w-4 h-4" />
                    添加数据源
                  </button>
                </div>
              </div>

              {/* 自动训练额外字段 */}
              {trainingMode === "autoresearch" && (
                <div className="space-y-5">
                  <div className="rounded border border-gray-200 bg-white p-4">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">Agent配置</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            <span className="text-red-500">*</span>Agent模型：
                          </label>
                          <select
                            value={autoModel}
                            onChange={(e) => setAutoModel(e.target.value)}
                            className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm text-gray-500 focus:outline-none focus:border-blue-400"
                          >
                            <option value="">请选择Agent模型</option>
                            <option value="qwen3">qwen3</option>
                            <option value="qwen3.5">qwen3.5</option>
                            <option value="ds_v4">ds_v4</option>
                            <option value="llama3">llama3</option>
                          </select>
                        </div>
                        <div className="ml-28 mt-1">
                          <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded">
                            用于驱动AutoResearch自动修改、运行和评估训练代码，模型源自API市场
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            <span className="text-red-500">*</span>API Key：
                          </label>
                          <div className="flex-1 flex items-center gap-2">
                            <input
                              type="password"
                              value={autoApiKey}
                              onChange={(e) => setAutoApiKey(e.target.value)}
                              placeholder="请输入API Key"
                              className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                            />
                            <Key className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          </div>
                        </div>
                        <div className="ml-28 mt-1">
                          <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded">
                            用于调用Agent模型，请从API市场获取
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded border border-gray-200 bg-white p-4">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">研究任务</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <label className="w-28 text-sm text-gray-700 flex-shrink-0 pt-1.5">
                          <span className="text-red-500">*</span>研究目标：
                        </label>
                        <textarea
                          value={researchGoal}
                          onChange={(e) => setResearchGoal(e.target.value)}
                          placeholder="请输入AutoResearch需要优化的目标、允许尝试的方向和约束条件"
                          rows={4}
                          className="flex-1 px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400 resize-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            <span className="text-red-500">*</span>评估指标：
                          </label>
                          <select
                            value={evaluationMetric}
                            onChange={(e) => setEvaluationMetric(e.target.value)}
                            className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm text-gray-500 focus:outline-none focus:border-blue-400"
                          >
                            <option value="val_bpb">val_bpb</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded border border-gray-200 bg-white p-4">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">代码与数据</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                          <span className="text-red-500">*</span>基线训练代码：
                        </label>
                        <div className="flex-1 flex items-center gap-2">
                          {trainScript ? (
                            <div className="flex items-center gap-2 flex-1">
                              <FileText className="w-4 h-4 text-blue-500 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{trainScript.name}</span>
                              <button
                                onClick={() => setTrainScript(null)}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <label className="flex items-center gap-2 px-4 h-9 bg-blue-50 text-blue-600 text-sm rounded border border-blue-200 hover:bg-blue-100 cursor-pointer">
                              <Upload className="w-4 h-4" />
                              上传 train.py
                              <input
                                type="file"
                                accept=".py"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) setTrainScript(file);
                                }}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            训练数据路径：
                          </label>
                          <input
                            type="text"
                            value={trainDataPath}
                            onChange={(e) => setTrainDataPath(e.target.value)}
                            placeholder="/data/train"
                            className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                          />
                        </div>
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            验证数据路径：
                          </label>
                          <input
                            type="text"
                            value={validationDataPath}
                            onChange={(e) => setValidationDataPath(e.target.value)}
                            placeholder="/data/val"
                            className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded border border-gray-200 bg-white p-4">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">实验预算</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            单轮实验时长：
                          </label>
                          <div className="flex-1 flex items-center gap-2">
                            <input
                              type="number"
                              min={1}
                              value={experimentDuration}
                              onChange={(e) => setExperimentDuration(Number(e.target.value))}
                              className="w-28 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                            />
                            <span className="text-sm text-gray-500">分钟</span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                            最大实验轮数：
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={maxExperimentRounds}
                            onChange={(e) => setMaxExperimentRounds(Number(e.target.value))}
                            className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                          />
                        </div>
                      </div>
                      <div className="flex items-center">
                        <label className="w-28 text-sm text-gray-700 flex-shrink-0">
                          输出目录：
                        </label>
                        <input
                          type="text"
                          value={outputDir}
                          onChange={(e) => setOutputDir(e.target.value)}
                          placeholder="/output/autoresearch"
                          className="flex-1 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 资源配置 */}
          <div className="mb-8">
            <h2 className="flex items-center text-base font-bold text-gray-800 mb-2">
              <span className="w-1 h-4 bg-blue-600 mr-2"></span>
              资源配置
              <span className="text-sm font-normal text-gray-400 ml-2">请在此选项卡中配置您所需的训练资源，如果您需要多机训练，请配置并行控制</span>
            </h2>
            <div className="ml-3 space-y-4">
              {/* 任务类型 - 自动训练模式下隐藏 */}
              {trainingMode !== "autoresearch" && (
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">
                  <span className="text-red-500">*</span>任务类型：
                </label>
                <div className="flex rounded overflow-hidden border border-gray-200">
                  <button
                    onClick={() => setTaskType("pytorch")}
                    className={`px-4 py-1.5 text-sm transition-colors ${
                      taskType === "pytorch"
                        ? "border-2 border-blue-500 text-blue-600 bg-white"
                        : "border border-gray-200 text-gray-600 bg-gray-50"
                    }`}
                  >
                    Pytorch
                  </button>
                  <button
                    onClick={() => setTaskType("ray")}
                    className={`px-4 py-1.5 text-sm transition-colors ${
                      taskType === "ray"
                        ? "border-2 border-blue-500 text-blue-600 bg-white"
                        : "border border-gray-200 text-gray-600 bg-gray-50"
                    }`}
                  >
                    Ray
                  </button>
                </div>
              </div>
              )}

              {/* 优先级配置 */}
              <div className="flex items-start">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">优先级配置：</label>
                <div className="flex-1">
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-40 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                  >
                    {priorities.map((p) => (
                      <option key={p.value} value={p.value}>{p.value}</option>
                    ))}
                  </select>
                  <div className="mt-2 px-3 py-2 bg-green-50 rounded text-xs text-green-700">
                    P0、P1、P2可抢占低优先级任务，P4、P5可被抢占，P3既不可抢占也不可被抢占<br />
                    任务优先级计费策略: P0*1.3, P1*1.2, P2*1.1, P3*1, P4*0.95, P5*0.9
                  </div>
                </div>
              </div>

              {/* 资源类型 */}
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">资源类型：</label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="resourceType"
                      value="AI算力池"
                      checked={resourceType === "AI算力池"}
                      onChange={() => setResourceType("AI算力池")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">AI算力池</span>
                  </label>
                </div>
              </div>

              {/* 显卡类型 */}
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">显卡类型：</label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="gpuType"
                      value="gpu"
                      checked={gpuType === "gpu"}
                      onChange={() => setGpuType("gpu")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">gpu</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="gpuType"
                      value="cpu"
                      checked={gpuType === "cpu"}
                      onChange={() => setGpuType("cpu")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">cpu</span>
                  </label>
                </div>
              </div>

              {/* 可用独占资源包 */}
              <div className="flex items-center">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0">可用独占资源包：</label>
                <span className="text-sm text-gray-400">暂无资源包</span>
              </div>

              {/* 资源选择 */}
              <div className="flex items-start">
                <label className="w-24 text-sm text-gray-700 flex-shrink-0 pt-1.5">资源选择：</label>
                <div className="flex-1">
                  <button
                    onClick={() => setShowResourceDrawer(true)}
                    className="px-4 h-9 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                  >
                    添加资源
                  </button>
                  {resources.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {resources.map((res, index) => (
                        <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded">
                          <span className="text-sm text-gray-700">{res.name}</span>
                          <span className="text-sm text-gray-500">×</span>
                          <input
                            type="number"
                            value={res.count}
                            onChange={(e) => updateResource(index, "count", parseInt(e.target.value) || 1)}
                            min={1}
                            className="w-16 h-8 px-2 border border-gray-200 rounded text-sm text-center focus:outline-none focus:border-blue-400"
                          />
                          <button
                            onClick={() => removeResource(index)}
                            className="ml-auto p-1 text-gray-400 hover:text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex justify-center gap-4 pt-6 border-t border-gray-200">
            <Link
              href="/dev-training/distributed-training"
              className="px-6 py-2 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              取消
            </Link>
            <button className="px-6 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 flex items-center gap-2">
              <Check className="w-4 h-4" />
              创建
            </button>
          </div>
        </div>
      </div>

      {/* 添加镜像弹窗 */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[800px] max-h-[80vh] flex flex-col">
            {/* 标题栏 */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">添加镜像</h3>
              <button
                onClick={() => setShowImageModal(false)}
                className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* 标签栏 */}
            <div className="flex items-center border-b border-gray-200">
              {imageTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveImageTab(tab.key as ImageTabType)}
                  className={`px-4 py-3 text-sm transition-colors relative ${
                    activeImageTab === tab.key
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                  {activeImageTab === tab.key && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
                  )}
                </button>
              ))}
            </div>

            {/* 内容区域 */}
            <div className="flex flex-1 overflow-hidden">
              {/* 左侧镜像列表 */}
              <div className="w-1/2 border-r border-gray-200 flex flex-col">
                {/* 搜索框 */}
                <div className="p-3 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={imageSearchText}
                      onChange={(e) => setImageSearchText(e.target.value)}
                      placeholder="请输入镜像名称"
                      className="w-full h-8 pl-9 pr-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                    />
                  </div>
                </div>
                {/* 镜像列表 */}
                <div className="flex-1 overflow-y-auto">
                  {filteredImages.map((image) => (
                    <div
                      key={image.id}
                      onClick={() => {
                        setSelectedImageId(image.id);
                        setSelectedImageVersion("");
                      }}
                      className={`flex items-center gap-2 px-4 py-2.5 cursor-pointer ${
                        selectedImageId === image.id
                          ? "bg-blue-50 text-blue-600"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm truncate">{image.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 右侧镜像详情 */}
              <div className="w-1/2 flex flex-col">
                {/* 表头 */}
                <div className="flex items-center px-4 py-2 bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                  <span className="flex-1">镜像地址</span>
                  <span className="w-32 text-center">描述</span>
                </div>
                {/* 版本列表 */}
                <div className="flex-1 overflow-y-auto">
                  {selectedImage ? (
                    selectedImage.versions.map((version, index) => (
                      <div
                        key={index}
                        onClick={() => setSelectedImageVersion(version.address)}
                        className={`flex items-center px-4 py-2.5 cursor-pointer border-b border-gray-100 ${
                          selectedImageVersion === version.address
                            ? "bg-blue-50"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          checked={selectedImageVersion === version.address}
                          onChange={() => setSelectedImageVersion(version.address)}
                          className="w-4 h-4 text-blue-600 mr-3"
                        />
                        <span className="flex-1 text-sm text-gray-700 truncate">{version.address}</span>
                        <span className="w-32 text-sm text-gray-500 text-center truncate">{version.description}</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-center h-full text-sm text-gray-400">
                      请先选择左侧镜像
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end gap-3 px-5 py-3 bg-gray-50 border-t border-gray-200">
              <button
                onClick={() => setShowImageModal(false)}
                className="px-4 py-1.5 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={confirmImageSelection}
                disabled={!selectedImageVersion}
                className={`px-4 py-1.5 text-sm rounded transition-colors ${
                  selectedImageVersion
                    ? "bg-blue-500 text-white hover:bg-blue-600"
                    : "bg-blue-200 text-white cursor-not-allowed"
                }`}
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 添加资源抽屉 */}
      {showResourceDrawer && (
        <div className="fixed inset-0 bg-black/50 z-50">
          <div className="absolute right-0 top-0 bottom-0 w-[1000px] bg-white shadow-xl flex flex-col">
            {/* 抽屉头部 */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">添加资源</h3>
              <button
                onClick={() => setShowResourceDrawer(false)}
                className="w-6 h-6 rounded hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* 配置标签栏 */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200">
              {resourceConfigs.map((config) => (
                <div
                  key={config.id}
                  onClick={() => setActiveConfigId(config.id)}
                  className={`flex items-center gap-1 px-3 py-1 rounded cursor-pointer ${
                    activeConfigId === config.id
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <span className="text-sm">{config.name}</span>
                  {resourceConfigs.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeResourceConfig(config.id);
                      }}
                      className="hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addResourceConfig}
                className="w-6 h-6 rounded bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* 内容区域 */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {/* 集群选择 */}
              <div className="flex items-center mb-4">
                <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                  <span className="text-red-500">*</span>集群:
                </label>
                <div className="flex flex-wrap gap-2">
                  {clusterOptions.map((cluster) => (
                    <button
                      key={cluster.value}
                      onClick={() => setSelectedCluster(cluster.value)}
                      className={`px-3 py-1.5 text-sm rounded flex items-center gap-1 ${
                        selectedCluster === cluster.value
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {cluster.label}
                      {cluster.status && (
                        <span className={`text-xs ${selectedCluster === cluster.value ? "text-blue-100" : "text-green-600"}`}>
                          {cluster.status}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 卡型选择 */}
              <div className="flex items-center mb-4">
                <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                  <span className="text-red-500">*</span>卡型:
                </label>
                <div className="flex flex-wrap gap-2">
                  {cardTypeOptions.map((card) => (
                    <button
                      key={card.value}
                      onClick={() => setSelectedCardType(card.value)}
                      className={`px-3 py-1.5 text-sm rounded flex items-center gap-1 ${
                        selectedCardType === card.value
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {card.label}
                      {card.status && (
                        <span className={`text-xs ${selectedCardType === card.value ? "text-blue-100" : "text-green-600"}`}>
                          {card.status}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 规格选择 */}
              <div className="flex items-center mb-4">
                <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                  <span className="text-red-500">*</span>规格:
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedSpec("V100-32G-基础版")}
                    className={`px-3 py-1.5 text-sm rounded ${
                      selectedSpec === "V100-32G-基础版"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    V100-32G-基础版
                  </button>
                  <button
                    onClick={() => setSelectedSpec("V100-32G-高级版")}
                    className={`px-3 py-1.5 text-sm rounded ${
                      selectedSpec === "V100-32G-高级版"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    V100-32G-高级版
                  </button>
                </div>
              </div>

              {/* GPU类型 */}
              <div className="flex items-center mb-4">
                <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                  <span className="text-red-500">*</span>GPU类型:
                </label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="drawerGpuType"
                      checked={selectedGpuType === "physical"}
                      onChange={() => setSelectedGpuType("physical")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">物理GPU</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="drawerGpuType"
                      checked={selectedGpuType === "vgpu"}
                      onChange={() => setSelectedGpuType("vgpu")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">vGPU</span>
                  </label>
                </div>
              </div>

              {/* 规格详情 */}
              <div className="mb-4">
                <label className="text-sm text-gray-700 mb-2 block">
                  <span className="text-red-500">*</span>规格详情:
                </label>
                <div className="border border-gray-200 rounded overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">CPU(核)</th>
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">内存(GiB)</th>
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">GPU/NPU(卡)</th>
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">显存(G)</th>
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">标准价格(元/小时)</th>
                        <th className="px-3 py-2 text-left text-gray-600 font-medium">可用数量</th>
                      </tr>
                    </thead>
                    <tbody>
                      {specDetails.map((spec, index) => (
                        <tr
                          key={index}
                          onClick={() => setSelectedSpecRow(index)}
                          className={`border-b border-gray-100 cursor-pointer ${
                            selectedSpecRow === index ? "bg-blue-50" : "hover:bg-gray-50"
                          }`}
                        >
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={selectedSpecRow === index}
                                onChange={() => setSelectedSpecRow(index)}
                                className="w-4 h-4 text-blue-600"
                              />
                              {spec.cpu}
                            </div>
                          </td>
                          <td className="px-3 py-2.5">{spec.memory}</td>
                          <td className="px-3 py-2.5">{spec.gpu}</td>
                          <td className="px-3 py-2.5">{spec.vram}</td>
                          <td className="px-3 py-2.5">{spec.price.toFixed(2)}</td>
                          <td className="px-3 py-2.5">
                            <span className={spec.available === 0 ? "text-gray-400" : "text-green-600"}>
                              {spec.available}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 提示信息 */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between px-3 py-2 bg-orange-50 rounded">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-700">资源不足, 进入任务队列</span>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600">
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex items-center justify-between px-3 py-2 bg-orange-50 rounded">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-700">公共池资源不足时, 可能会将运行的任务停止, 建议重要任务购买资源包保证稳定运行</span>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600">
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex items-center justify-between px-3 py-2 bg-orange-50 rounded">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-700">说明: amp、hop等混合类型, 按照实际调用的GPU资源进行计费</span>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowResourceDrawer(false)}
                className="px-6 py-2 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowResourceDrawer(false)}
                className="px-6 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
