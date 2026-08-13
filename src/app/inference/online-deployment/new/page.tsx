"use client";

import { useState } from "react";
import { ChevronRight, Plus, X, Trash2, Info, ExternalLink, ChevronDown, ChevronUp, Box, Search, FileText } from "lucide-react";
import Link from "next/link";

// 容器配置类型
interface ContainerConfig {
  id: number;
  imageName: string;
  command: string;
  modelId: string;
  modelVersion: string;
  modelEnvVarName: string;
  volumeType: string;
  volumeName: string;
  mountPath: string;
  envVars: { key: string; value: string }[];
  healthCheck: {
    enabled: boolean;
    path: string;
    port: string;
    initialDelay: string;
    period: string;
  };
  logCollection: {
    enabled: boolean;
    path: string;
  };
  lifecycle: {
    preStop: string;
    postStart: string;
  };
  // 高级配置展开状态
  envExpanded: boolean;
  healthExpanded: boolean;
  logExpanded: boolean;
  lifecycleExpanded: boolean;
}

// 镜像类型
interface ImageItem {
  id: string;
  name: string;
  versions: {
    address: string;
    description: string;
  }[];
}

// 镜像标签类型
type ImageTabType = "official" | "resourceGroup" | "project" | "my" | "custom";

// 模型选项
const modelOptions = [
  { value: "", label: "选择模型" },
  { value: "llama-2", label: "LLaMA-2" },
  { value: "chatglm", label: "ChatGLM" },
  { value: "qwen", label: "Qwen" },
  { value: "baichuan", label: "Baichuan" },
  { value: "yi", label: "Yi" },
];

// 版本选项映射
const versionOptionsMap: Record<string, { value: string; label: string }[]> = {
  "llama-2": [
    { value: "", label: "选择版本" },
    { value: "7b", label: "7B" },
    { value: "13b", label: "13B" },
    { value: "70b", label: "70B" },
  ],
  "chatglm": [
    { value: "", label: "选择版本" },
    { value: "glm-4", label: "GLM-4" },
    { value: "glm-3-turbo", label: "GLM-3-Turbo" },
  ],
  "qwen": [
    { value: "", label: "选择版本" },
    { value: "7b", label: "Qwen-7B" },
    { value: "14b", label: "Qwen-14B" },
    { value: "72b", label: "Qwen-72B" },
  ],
  "baichuan": [
    { value: "", label: "选择版本" },
    { value: "7b", label: "Baichuan-7B" },
    { value: "13b", label: "Baichuan-13B" },
  ],
  "yi": [
    { value: "", label: "选择版本" },
    { value: "6b", label: "Yi-6B" },
    { value: "34b", label: "Yi-34B" },
  ],
};

// 数据卷类型选项
const volumeTypeOptions = [
  { value: "", label: "请选择" },
  { value: "pvc", label: "PVC" },
  { value: "configmap", label: "ConfigMap" },
  { value: "secret", label: "Secret" },
];

// 数据卷名称选项
const volumeNameOptions = [
  { value: "", label: "请选择" },
  { value: "data-volume", label: "data-volume" },
  { value: "config-volume", label: "config-volume" },
  { value: "log-volume", label: "log-volume" },
];

// 镜像数据
const imageTabs = [
  { key: "official", label: "官方镜像" },
  { key: "resourceGroup", label: "资源组镜像" },
  { key: "project", label: "项目镜像" },
  { key: "my", label: "我的镜像" },
  { key: "custom", label: "自定义镜像" },
];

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

export default function NewDeploymentPage() {
  // 服务配置
  const [serviceName, setServiceName] = useState("");
  const [serviceVersion, setServiceVersion] = useState("v1.0");
  const [serviceDesc, setServiceDesc] = useState("");
  const [enableLoadBalance, setEnableLoadBalance] = useState(false);
  const [deployMode, setDeployMode] = useState<"standard" | "pd">("standard");
  const [enableDistributed, setEnableDistributed] = useState(false);
  const [enableLLMRouter, setEnableLLMRouter] = useState(false);
  const [inferenceEngine, setInferenceEngine] = useState("");
  
  // 监控配置
  const [monitorProtocol, setMonitorProtocol] = useState("");
  const [monitorPath, setMonitorPath] = useState("");
  const [monitorPort, setMonitorPort] = useState("");
  
  // 资源配置
  const [resourceType, setResourceType] = useState<"cpu" | "gpu">("gpu");
  const [resourcePool, setResourcePool] = useState("ai");
  
  // 发布方式
  const [rollingCount, setRollingCount] = useState("2");
  const [maxUnavailable, setMaxUnavailable] = useState("1");
  
  // 添加镜像弹窗状态
  const [showImageModal, setShowImageModal] = useState(false);
  const [currentContainerId, setCurrentContainerId] = useState<number | null>(null);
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
  
  // 资源配置表单
  const [replicas, setReplicas] = useState(1);
  const [selectedCluster, setSelectedCluster] = useState("lycc");
  const [selectedCardType, setSelectedCardType] = useState("V100");
  const [selectedSpec, setSelectedSpec] = useState("V100-32G-基础版");
  const [gpuType, setGpuType] = useState<"physical" | "vgpu">("physical");
  const [selectedSpecRow, setSelectedSpecRow] = useState(0);
  const [networkType, setNetworkType] = useState<"classic" | "vpc">("classic");
  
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
  
  // 容器列表
  const [containers, setContainers] = useState<ContainerConfig[]>([
    {
      id: 1,
      imageName: "",
      command: "",
      modelId: "",
      modelVersion: "",
      modelEnvVarName: "",
      volumeType: "",
      volumeName: "",
      mountPath: "",
      envVars: [{ key: "", value: "" }],
      healthCheck: {
        enabled: false,
        path: "",
        port: "",
        initialDelay: "",
        period: "",
      },
      logCollection: {
        enabled: false,
        path: "",
      },
      lifecycle: {
        preStop: "",
        postStart: "",
      },
      envExpanded: false,
      healthExpanded: false,
      logExpanded: false,
      lifecycleExpanded: false,
    },
  ]);

  // 添加容器
  const addContainer = () => {
    setContainers([
      ...containers,
      {
        id: Date.now(),
        imageName: "",
        command: "",
        modelId: "",
        modelVersion: "",
        modelEnvVarName: "",
        volumeType: "",
        volumeName: "",
        mountPath: "",
        envVars: [{ key: "", value: "" }],
        healthCheck: {
          enabled: false,
          path: "",
          port: "",
          initialDelay: "",
          period: "",
        },
        logCollection: {
          enabled: false,
          path: "",
        },
        lifecycle: {
          preStop: "",
          postStart: "",
        },
        envExpanded: false,
        healthExpanded: false,
        logExpanded: false,
        lifecycleExpanded: false,
      },
    ]);
  };

  // 删除容器
  const removeContainer = (id: number) => {
    if (containers.length > 1) {
      setContainers(containers.filter((c) => c.id !== id));
    }
  };

  // 更新容器配置
  const updateContainer = (id: number, field: keyof ContainerConfig, value: string | { key: string; value: string }[] | boolean) => {
    setContainers(
      containers.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  // 添加环境变量
  const addEnvVar = (containerId: number) => {
    setContainers(
      containers.map((c) =>
        c.id === containerId
          ? { ...c, envVars: [...c.envVars, { key: "", value: "" }] }
          : c
      )
    );
  };

  // 更新环境变量
  const updateEnvVar = (containerId: number, index: number, field: "key" | "value", value: string) => {
    setContainers(
      containers.map((c) =>
        c.id === containerId
          ? {
              ...c,
              envVars: c.envVars.map((env, i) =>
                i === index ? { ...env, [field]: value } : env
              ),
            }
          : c
      )
    );
  };

  // 删除环境变量
  const removeEnvVar = (containerId: number, index: number) => {
    setContainers(
      containers.map((c) =>
        c.id === containerId
          ? { ...c, envVars: c.envVars.filter((_, i) => i !== index) }
          : c
      )
    );
  };

  // 更新日志收集配置
  const updateLogCollection = (containerId: number, field: keyof ContainerConfig["logCollection"], value: string | boolean) => {
    setContainers(
      containers.map((c) =>
        c.id === containerId
          ? { ...c, logCollection: { ...c.logCollection, [field]: value } }
          : c
      )
    );
  };

  // 取消日志收集配置
  const cancelLogCollection = (containerId: number) => {
    setContainers(
      containers.map((c) =>
        c.id === containerId
          ? { ...c, logCollection: { enabled: false, path: "" } }
          : c
      )
    );
  };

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

  // 打开添加镜像弹窗
  const openImageModal = (containerId: number) => {
    setCurrentContainerId(containerId);
    setShowImageModal(true);
    setSelectedImageId("");
    setSelectedImageVersion("");
    setImageSearchText("");
    setActiveImageTab("official");
  };

  // 确认选择镜像
  const confirmImageSelection = () => {
    if (currentContainerId && selectedImageVersion) {
      updateContainer(currentContainerId, "imageName", selectedImageVersion);
      setShowImageModal(false);
      setCurrentContainerId(null);
    }
  };

  // 过滤镜像列表
  const filteredImages = officialImages.filter(img => 
    img.name.toLowerCase().includes(imageSearchText.toLowerCase())
  );

  // 获取选中镜像的版本列表
  const selectedImage = officialImages.find(img => img.id === selectedImageId);

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span>推理部署</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/inference/online-deployment" className="hover:text-blue-600">在线部署</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">新建部署服务</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6">
        {/* 白色容器 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* 服务配置 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-blue-500 rounded"></div>
              <h3 className="text-sm font-medium text-gray-700">服务配置</h3>
            </div>
            
            <div className="space-y-4">
              {/* 服务名称 */}
              <div className="flex items-start">
                <label className="text-sm text-gray-600 w-28 pt-1.5 flex-shrink-0">
                  <span className="text-red-500">*</span>服务名称:
                </label>
                <div className="flex-1">
                  <input
                    type="text"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    placeholder="名称长度不得超过128，允许小写字母、短横线、小数点、数字"
                    className="w-full h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>
              
              {/* 服务版本号 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0">服务版本号:</label>
                <input
                  type="text"
                  value={serviceVersion}
                  onChange={(e) => setServiceVersion(e.target.value)}
                  className="w-48 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-gray-50"
                />
              </div>
              
              {/* 服务描述 */}
              <div className="flex items-start">
                <label className="text-sm text-gray-600 w-28 pt-1.5 flex-shrink-0">服务描述:</label>
                <textarea
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  placeholder="请输入内容"
                  rows={3}
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 resize-none"
                />
              </div>
              
              {/* 启用负载均衡 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0 flex items-center gap-1">
                  启用负载均衡:
                  <Info className="w-3.5 h-3.5 text-gray-400 cursor-help" />
                </label>
                <button
                  onClick={() => setEnableLoadBalance(!enableLoadBalance)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    enableLoadBalance ? "bg-blue-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                      enableLoadBalance ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              
              {/* 部署方式 */}
              <div className="flex items-start">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0 pt-1.5">部署方式:</label>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="flex rounded overflow-hidden border border-gray-200">
                      <button
                        onClick={() => setDeployMode("standard")}
                        className={`px-4 py-1.5 text-sm ${
                          deployMode === "standard"
                            ? "bg-blue-500 text-white"
                            : "bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        标准模式
                      </button>
                      <button
                        onClick={() => setDeployMode("pd")}
                        className={`px-4 py-1.5 text-sm ${
                          deployMode === "pd"
                            ? "bg-blue-500 text-white"
                            : "bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        PD模式
                      </button>
                    </div>
                    <Info className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                    <span className="text-xs text-gray-400">
                      当前(智能调度、弹性伸缩、启用分布式)已在vLLM推理引擎中率先支持，其他模型逐步适配中
                    </span>
                  </div>
                </div>
              </div>
              
              {/* 分布式推理 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0">分布式推理:</label>
                <button
                  onClick={() => setEnableDistributed(!enableDistributed)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    enableDistributed ? "bg-blue-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                      enableDistributed ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              
              {/* LLM智能路由 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0">LLM智能路由:</label>
                <button
                  onClick={() => setEnableLLMRouter(!enableLLMRouter)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    enableLLMRouter ? "bg-blue-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                      enableLLMRouter ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              
              {/* 推理引擎 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28 flex-shrink-0">推理引擎:</label>
                <select
                  value={inferenceEngine}
                  onChange={(e) => setInferenceEngine(e.target.value)}
                  className="w-48 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                >
                  <option value="">请选择推理引擎</option>
                  <option value="vllm">vLLM</option>
                  <option value="tensorrt">TensorRT</option>
                  <option value="onnx">ONNX Runtime</option>
                  <option value="torchserve">TorchServe</option>
                </select>
              </div>
            </div>
          </div>

          {/* 容器配置 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-blue-500 rounded"></div>
              <h3 className="text-sm font-medium text-gray-700">容器配置</h3>
            </div>

            {/* 容器配置卡片列表 */}
            {containers.map((container, containerIndex) => (
              <div key={container.id} className="bg-gray-50 rounded-lg border border-gray-200 p-5 mb-4 last:mb-0">
                {/* 部署配置选择 - 在卡片内部 */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                  <span className="text-sm text-gray-600">部署配置:</span>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded cursor-pointer hover:border-blue-400">
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                    <Box className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">容器{containerIndex + 1}</span>
                  </div>
                  {containers.length > 1 && (
                    <button
                      onClick={() => removeContainer(container.id)}
                      className="ml-auto text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              
              {/* 基础配置 */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">基础配置</h4>
                <div className="border-t border-dashed border-gray-300 mb-4"></div>
                
                <div className="space-y-4">
                  {/* 镜像选择 */}
                  <div className="flex items-center">
                    <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                      <span className="text-red-500">*</span>镜像选择:
                    </label>
                    {container.imageName ? (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-700">{container.imageName}</span>
                        <button
                          onClick={() => openImageModal(container.id)}
                          className="text-blue-600 text-sm hover:underline"
                        >
                          更换
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => openImageModal(container.id)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded hover:bg-blue-100 transition-colors flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        添加镜像
                      </button>
                    )}
                  </div>
                  
                  {/* 启动命令 */}
                  <div className="flex items-start">
                    <label className="text-sm text-gray-700 w-24 flex-shrink-0 pt-1.5">启动命令:</label>
                    <textarea
                      value={container.command}
                      onChange={(e) => updateContainer(container.id, "command", e.target.value)}
                      placeholder="请输入启动命令"
                      rows={2}
                      className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 resize-none bg-white"
                    />
                  </div>
                  
                  {/* 选择模型 */}
                  <div className="flex items-start">
                    <label className="text-sm text-gray-700 w-24 flex-shrink-0 pt-1.5">选择模型:</label>
                    <div className="flex items-center gap-2 flex-1">
                      <select
                        value={container.modelId}
                        onChange={(e) => {
                          updateContainer(container.id, "modelId", e.target.value);
                          updateContainer(container.id, "modelVersion", "");
                        }}
                        className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-36 bg-white"
                      >
                        {modelOptions.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                      <select
                        value={container.modelVersion}
                        onChange={(e) => updateContainer(container.id, "modelVersion", e.target.value)}
                        className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-36 bg-white"
                        disabled={!container.modelId}
                      >
                        {container.modelId && versionOptionsMap[container.modelId] ? (
                          versionOptionsMap[container.modelId].map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))
                        ) : (
                          <option value="">选择版本</option>
                        )}
                        </select>
                        <input
                          type="text"
                          value={container.modelEnvVarName}
                          onChange={(e) => updateContainer(container.id, "modelEnvVarName", e.target.value)}
                          placeholder="请输入环境变量名"
                          className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 flex-1"
                        />
                        <Info className="w-4 h-4 text-blue-500 flex-shrink-0 cursor-help" />
                        <Link href="/ai-assets/model" className="flex items-center gap-0.5 text-blue-600 text-sm hover:underline whitespace-nowrap">
                          模型管理
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                    
                    {/* 数据卷 */}
                    <div className="flex items-start">
                      <label className="text-sm text-gray-700 w-24 flex-shrink-0 pt-1.5 flex items-center gap-1">
                        数据卷
                        <Info className="w-3.5 h-3.5 text-blue-500 cursor-help" />
                      </label>
                      <div className="flex items-center gap-2 flex-1">
                        <select
                          value={container.volumeType}
                          onChange={(e) => updateContainer(container.id, "volumeType", e.target.value)}
                          className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-36 bg-white"
                        >
                          {volumeTypeOptions.map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        <select
                          value={container.volumeName}
                          onChange={(e) => updateContainer(container.id, "volumeName", e.target.value)}
                          className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-36 bg-white"
                        >
                          {volumeNameOptions.map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={container.mountPath}
                          onChange={(e) => updateContainer(container.id, "mountPath", e.target.value)}
                          placeholder="请输入挂载点, 至少输入一级目录"
                          className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 flex-1"
                        />
                        <Info className="w-4 h-4 text-blue-500 flex-shrink-0 cursor-help" />
                        <Link href="/ai-assets/storage" className="flex items-center gap-0.5 text-blue-600 text-sm hover:underline whitespace-nowrap">
                          存储管理
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 高级配置 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">高级配置</h4>
                  <div className="border-t border-dashed border-gray-300 mb-4"></div>
                  
                  <div className="space-y-2">
                    {/* 环境变量 */}
                    <div className="border border-gray-200 rounded bg-gray-50">
                      <button
                        onClick={() => updateContainer(container.id, "envExpanded", !container.envExpanded)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-100"
                      >
                        <span className="text-sm text-gray-700">环境变量</span>
                        {container.envExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                      {container.envExpanded && (
                        <div className="px-4 pb-3 border-t border-gray-200 bg-white">
                          <div className="pt-3 space-y-2">
                            {container.envVars.map((env, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={env.key}
                                  onChange={(e) => updateEnvVar(container.id, index, "key", e.target.value)}
                                  placeholder="变量名"
                                  className="flex-1 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                                />
                                <input
                                  type="text"
                                  value={env.value}
                                  onChange={(e) => updateEnvVar(container.id, index, "value", e.target.value)}
                                  placeholder="变量值"
                                  className="flex-1 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                                />
                                {container.envVars.length > 1 && (
                                  <button
                                    onClick={() => removeEnvVar(container.id, index)}
                                    className="text-gray-400 hover:text-red-500"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              onClick={() => addEnvVar(container.id)}
                              className="text-blue-600 text-sm hover:underline"
                            >
                              + 添加环境变量
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 健康检查 */}
                    <div className="border border-gray-200 rounded bg-gray-50">
                      <button
                        onClick={() => updateContainer(container.id, "healthExpanded", !container.healthExpanded)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-100"
                      >
                        <span className="text-sm text-gray-700">健康检查</span>
                        {container.healthExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                      {container.healthExpanded && (
                        <div className="px-4 pb-3 border-t border-gray-200 bg-white">
                          <div className="pt-3 text-sm text-gray-500">
                            健康检查配置项...
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 日志收集 */}
                    <div className="border border-gray-200 rounded bg-gray-50">
                      <button
                        onClick={() => updateContainer(container.id, "logExpanded", !container.logExpanded)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-100"
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm text-gray-700">日志收集</span>
                          {container.logCollection.enabled && (
                            <span className="text-xs text-blue-600 bg-blue-50 border border-blue-100 rounded px-2 py-0.5">已配置</span>
                          )}
                        </span>
                        <span className="flex items-center gap-3">
                          {container.logCollection.path && (
                            <span className="max-w-[240px] truncate text-xs text-gray-500">{container.logCollection.path}</span>
                          )}
                          {container.logExpanded ? (
                            <ChevronUp className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                          )}
                        </span>
                      </button>
                      {container.logExpanded && (
                        <div className="px-4 pb-3 border-t border-gray-200 bg-white">
                          <div className="pt-3 space-y-3">
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                              <input
                                type="checkbox"
                                checked={container.logCollection.enabled}
                                onChange={(e) => updateLogCollection(container.id, "enabled", e.target.checked)}
                                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              启用日志收集
                            </label>
                            <div className="flex items-center gap-2">
                              <label className="text-sm text-gray-600 w-20 flex-shrink-0">日志路径</label>
                              <input
                                type="text"
                                value={container.logCollection.path}
                                onChange={(e) => updateLogCollection(container.id, "path", e.target.value)}
                                placeholder="请输入日志路径, 如 /data/logs/app.log"
                                className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 flex-1"
                              />
                              <button
                                type="button"
                                onClick={() => cancelLogCollection(container.id)}
                                disabled={!container.logCollection.enabled && !container.logCollection.path}
                                className="h-8 px-3 text-sm border border-gray-200 rounded text-gray-600 hover:text-red-600 hover:border-red-200 disabled:text-gray-300 disabled:hover:text-gray-300 disabled:hover:border-gray-200 disabled:cursor-not-allowed"
                              >
                                取消配置
                              </button>
                            </div>
                            <p className="text-xs text-gray-500">取消配置会关闭日志收集并清空已填写的日志路径。</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 生命周期 */}
                    <div className="border border-gray-200 rounded bg-gray-50">
                      <button
                        onClick={() => updateContainer(container.id, "lifecycleExpanded", !container.lifecycleExpanded)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-100"
                      >
                        <span className="text-sm text-gray-700">生命周期</span>
                        {container.lifecycleExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                      {container.lifecycleExpanded && (
                        <div className="px-4 pb-3 border-t border-gray-200 bg-white">
                          <div className="pt-3 text-sm text-gray-500">
                            生命周期配置项...
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* 新建容器按钮 - 在容器配置区域外层 */}
            <button
              onClick={addContainer}
              className="w-full h-10 bg-blue-50 text-blue-600 text-sm rounded hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4" />
              新建容器
            </button>
          </div>

          {/* 监控配置 */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-blue-500 rounded"></div>
              <h3 className="text-sm font-medium text-gray-700">监控配置</h3>
            </div>
            <div className="flex items-start gap-4">
              <label className="text-sm text-gray-600 w-28 pt-1.5">监控指标获取地址:</label>
              <div className="flex items-center gap-2 flex-1">
                <select
                  value={monitorProtocol}
                  onChange={(e) => setMonitorProtocol(e.target.value)}
                  className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-32"
                >
                  <option value="">请输入</option>
                  <option value="http">http</option>
                  <option value="https">https</option>
                </select>
                <input
                  type="text"
                  value={monitorPath}
                  onChange={(e) => setMonitorPath(e.target.value)}
                  placeholder="请输入监控指标地址,如/brpc_metrics"
                  className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 flex-1"
                />
                <input
                  type="text"
                  value={monitorPort}
                  onChange={(e) => setMonitorPort(e.target.value)}
                  placeholder="请输入端口"
                  className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-32"
                />
              </div>
            </div>
          </div>

          {/* 资源配置 */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-blue-500 rounded"></div>
              <h3 className="text-sm font-medium text-gray-700">资源配置</h3>
            </div>
            <div className="space-y-4">
              {/* 类型 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28">类型:</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="resourceType"
                      checked={resourceType === "cpu"}
                      onChange={() => setResourceType("cpu")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">cpu</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="resourceType"
                      checked={resourceType === "gpu"}
                      onChange={() => setResourceType("gpu")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">gpu</span>
                  </label>
                </div>
              </div>
              
              {/* 资源类型 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28">资源类型:</label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="resourcePool"
                    checked={resourcePool === "ai"}
                    onChange={() => setResourcePool("ai")}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">AI算力池</span>
                </label>
              </div>
              
              {/* 可用独占资源包 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28">可用独占资源包:</label>
                <span className="text-sm text-gray-400">暂无资源包</span>
              </div>
              
              {/* 资源选择 */}
              <div className="flex items-center">
                <label className="text-sm text-gray-600 w-28">资源选择:</label>
                <button
                  onClick={() => setShowResourceDrawer(true)}
                  className="px-4 py-1.5 bg-blue-50 text-blue-600 text-sm rounded hover:bg-blue-100 transition-colors"
                >
                  添加资源
                </button>
              </div>
            </div>
          </div>

          {/* 发布方式 */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-blue-500 rounded"></div>
              <h3 className="text-sm font-medium text-gray-700">发布方式</h3>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">滚动数量:</label>
                <input
                  type="number"
                  value={rollingCount}
                  onChange={(e) => setRollingCount(e.target.value)}
                  className="w-20 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">最大不可用:</label>
                <input
                  type="number"
                  value={maxUnavailable}
                  onChange={(e) => setMaxUnavailable(e.target.value)}
                  className="w-20 h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="mt-8 flex items-center justify-end gap-3">
            <Link href="/inference/online-deployment">
              <button className="px-6 py-2 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-50 transition-colors">
                取消
              </button>
            </Link>
            <button className="px-6 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">
              部署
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
              {/* 副本数 */}
              <div className="flex items-center mb-4">
                <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                  <span className="text-red-500">*</span>副本数:
                </label>
                <div className="flex items-center border border-gray-200 rounded">
                  <button
                    onClick={() => replicas > 1 && setReplicas(replicas - 1)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={replicas}
                    onChange={(e) => setReplicas(parseInt(e.target.value) || 1)}
                    className="w-12 text-center text-sm border-x border-gray-200 py-1 focus:outline-none"
                  />
                  <button
                    onClick={() => setReplicas(replicas + 1)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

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
                      name="gpuType"
                      checked={gpuType === "physical"}
                      onChange={() => setGpuType("physical")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">物理GPU</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="gpuType"
                      checked={gpuType === "vgpu"}
                      onChange={() => setGpuType("vgpu")}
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

              {/* 网络配置 */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-4 bg-blue-500 rounded"></div>
                  <h4 className="text-sm font-medium text-gray-700">网络配置</h4>
                </div>
                
                <div className="flex items-center mb-3">
                  <label className="text-sm text-gray-700 w-24 flex-shrink-0">
                    <span className="text-red-500">*</span>网络类型:
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="networkType"
                        checked={networkType === "classic"}
                        onChange={() => setNetworkType("classic")}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">经典网络</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="networkType"
                        checked={networkType === "vpc"}
                        onChange={() => setNetworkType("vpc")}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">VPC</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center px-3 py-2 bg-orange-50 rounded">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-700">已部署服务切换VPC会导致VIP地址发生变化</span>
                  </div>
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
