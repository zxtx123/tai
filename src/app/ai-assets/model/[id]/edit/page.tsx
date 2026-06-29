"use client";

import { useState, useEffect } from "react";
import { ChevronRight, Database, Cloud, HardDrive, Globe, Upload, Server } from "lucide-react";
import Link from "next/link";

// 模型来源选项
const modelSources = [
  { id: "cephfs", label: "CephFs", icon: Database, color: "bg-blue-500", textColor: "text-blue-500" },
  { id: "polefs", label: "PoleFs", icon: HardDrive, color: "bg-gray-400", textColor: "text-gray-600" },
  { id: "s3", label: "S3", icon: Cloud, color: "bg-red-500", textColor: "text-gray-700" },
  { id: "hdfs", label: "HDFS", icon: Server, color: "bg-yellow-500", textColor: "text-gray-700" },
  { id: "huggingface", label: "HuggingFace", icon: Globe, color: "bg-yellow-400", textColor: "text-gray-700" },
  { id: "modelscope", label: "ModelScope", icon: Globe, color: "bg-sky-400", textColor: "text-gray-700" },
  { id: "local", label: "本地上传", icon: Upload, color: "bg-blue-500", textColor: "text-gray-700" },
];

// 公开范围选项
const scopeOptions = [
  { value: "public", label: "完全公开", desc: "所有用户都能看见和使用该模型" },
  { value: "resourceGroup", label: "资源组内", desc: "资源组内任何人都能看见和使用该模型，但只有您本人可以编辑" },
  { value: "project", label: "项目内", desc: "项目组内任何人都能看见和使用该模型，但只有您本人可以编辑" },
  { value: "private", label: "个人私有", desc: "仅自己可见和使用" },
];

// 模型一级分类
const primaryCategories = [
  "多模态",
  "自然语言处理",
  "语音",
  "计算机视觉",
  "科学计算",
];

// 模型二级分类
const secondaryCategories: Record<string, string[]> = {
  "多模态": [
    "图像描述",
    "文本生成图片",
    "文本生成视频",
    "视频描述",
    "视觉定位",
    "视觉问答",
    "视觉蕴含",
    "多模态表征",
    "图文检索",
    "生成模型调优",
    "多模态对话",
    "多模态相似度",
    "统一多模态",
  ],
  "自然语言处理": [
    "文本分类",
    "情感分析",
    "命名实体识别",
    "文本摘要",
    "机器翻译",
    "问答系统",
    "文本生成",
    "语义相似度",
    "知识图谱",
    "文本纠错",
  ],
  "语音": [
    "语音识别",
    "语音合成",
    "语音增强",
    "声纹识别",
    "语音情感分析",
    "语音分离",
    "关键词检测",
  ],
  "计算机视觉": [
    "图像分类",
    "目标检测",
    "图像分割",
    "人脸识别",
    "姿态估计",
    "图像增强",
    "OCR文字识别",
    "图像生成",
    "视频理解",
  ],
  "科学计算": [
    "分子预测",
    "蛋白质结构预测",
    "药物筛选",
    "材料设计",
    "气象预测",
    "流体力学",
  ],
};

// 模拟获取模型详情
const getModelDetail = (id: string) => {
  return {
    id,
    modelName: "Qianfan-OCR",
    modelDesc: "基于百度千帆平台的OCR识别模型，支持多语言文字识别",
    primaryCategory: "多模态",
    secondaryCategory: "图像描述",
    scope: "resourceGroup",
    selectedProject: "",
    source: "cephfs",
    dataDisk: "disk1",
    modelPath: "/data/models/qianfan-ocr",
    s3ModelAddress: "",
    s3Credential: "",
    hdfsModelAddress: "",
    repoModelId: "",
    localFileName: "",
    hfModelAddress: "",
    hfSubset: "",
    hfUsage: "",
  };
};

export default function EditModelPage({ params }: { params: Promise<{ id: string }> }) {
  // 基本信息 - 可编辑
  const [modelName, setModelName] = useState("");
  const [modelDesc, setModelDesc] = useState("");
  const [primaryCategory, setPrimaryCategory] = useState("");
  const [secondaryCategory, setSecondaryCategory] = useState("");
  const [scope, setScope] = useState("resourceGroup");
  const [selectedProject, setSelectedProject] = useState("");

  // 模型信息 - 只读展示
  const [source, setSource] = useState("cephfs");
  const [dataDisk, setDataDisk] = useState("");
  const [modelPath, setModelPath] = useState("");
  const [s3ModelAddress, setS3ModelAddress] = useState("");
  const [s3Credential, setS3Credential] = useState("");
  const [hdfsModelAddress, setHdfsModelAddress] = useState("");
  const [repoModelId, setRepoModelId] = useState("");
  const [localFileName, setLocalFileName] = useState("");
  const [hfModelAddress, setHfModelAddress] = useState("");
  const [hfSubset, setHfSubset] = useState("");
  const [hfUsage, setHfUsage] = useState("");

  // 项目列表
  const projectOptions = [
    "内部测试",
    "AI研发项目",
    "数据分析项目",
    "模型训练项目",
  ];
  
  // 凭证列表
  const credentialOptions = [
    "AWS凭证",
    "阿里云OSS凭证",
    "腾讯云COS凭证",
    "自定义凭证",
  ];
  
  // HuggingFace 模型子集选项
  const hfSubsetOptions = [
    "default",
    "main",
    "master",
    "v1.0",
    "latest",
  ];
  
  // HuggingFace 模型用途选项
  const hfUsageOptions = [
    "文本生成",
    "文本分类",
    "问答系统",
    "图像生成",
    "图像分类",
    "语音识别",
    "语音合成",
    "多模态",
  ];

  // 解析路由参数并加载模型数据
  useEffect(() => {
    params.then(({ id }) => {
      const modelDetail = getModelDetail(id);
      setModelName(modelDetail.modelName);
      setModelDesc(modelDetail.modelDesc);
      setPrimaryCategory(modelDetail.primaryCategory);
      setSecondaryCategory(modelDetail.secondaryCategory);
      setScope(modelDetail.scope);
      setSelectedProject(modelDetail.selectedProject);
      setSource(modelDetail.source);
      setDataDisk(modelDetail.dataDisk);
      setModelPath(modelDetail.modelPath);
      setS3ModelAddress(modelDetail.s3ModelAddress);
      setS3Credential(modelDetail.s3Credential);
      setHdfsModelAddress(modelDetail.hdfsModelAddress);
      setRepoModelId(modelDetail.repoModelId);
      setLocalFileName(modelDetail.localFileName);
      setHfModelAddress(modelDetail.hfModelAddress);
      setHfSubset(modelDetail.hfSubset);
      setHfUsage(modelDetail.hfUsage);
    });
  }, [params]);

  const handleSubmit = () => {
    // 提交逻辑
    console.log({
      modelName,
      modelDesc,
      primaryCategory,
      secondaryCategory,
      scope,
      selectedProject,
    });
  };
  
  // 一级分类变化时清空二级分类
  const handlePrimaryCategoryChange = (category: string) => {
    setPrimaryCategory(category);
    setSecondaryCategory("");
  };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span>AI资产</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/ai-assets/model" className="text-gray-500 hover:text-gray-700">模型</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">编辑</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          {/* 表单内容区域 - 可滚动 */}
          <div className="flex-1 overflow-auto">
            {/* 基本信息 */}
            <div className="mb-8">
              <h3 className="text-base font-medium text-gray-900 mb-4 pb-2 border-b border-gray-200">基本信息</h3>
              
              {/* 模型名称 */}
              <div className="flex items-center mb-4">
                <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                  模型名称 <span className="text-red-500">*</span>
                </label>
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="请输入模型名称"
                    value={modelName}
                    onChange={(e) => setModelName(e.target.value)}
                    maxLength={30}
                    className="w-full h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 pr-16"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    {modelName.length}/30
                  </span>
                </div>
              </div>

              {/* 模型描述 */}
              <div className="flex items-start mb-4">
                <label className="w-32 flex-shrink-0 text-sm text-gray-700 pt-2">模型描述</label>
                <div className="relative flex-1 max-w-md">
                  <textarea
                    placeholder="请输入模型描述"
                    value={modelDesc}
                    onChange={(e) => setModelDesc(e.target.value)}
                    maxLength={200}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 resize-none"
                  />
                  <span className="absolute right-3 bottom-2 text-xs text-gray-400">
                    {modelDesc.length}/200
                  </span>
                </div>
              </div>

              {/* 模型类型 */}
              <div className="flex items-center mb-4">
                <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                  模型类型 <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2 flex-1 max-w-md">
                  <select
                    value={primaryCategory}
                    onChange={(e) => handlePrimaryCategoryChange(e.target.value)}
                    className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="">请选择一级分类</option>
                    {primaryCategories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <select
                    value={secondaryCategory}
                    onChange={(e) => setSecondaryCategory(e.target.value)}
                    className="flex-1 h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                    disabled={!primaryCategory}
                  >
                    <option value="">请选择二级分类</option>
                    {primaryCategory && secondaryCategories[primaryCategory]?.map((subCategory) => (
                      <option key={subCategory} value={subCategory}>{subCategory}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 公开范围 */}
              <div className="flex items-start mb-4">
                <label className="w-32 flex-shrink-0 text-sm text-gray-700 pt-0.5">
                  公开范围 <span className="text-red-500">*</span>
                </label>
                <div>
                  <div className="flex flex-wrap gap-6">
                    {scopeOptions.map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="scope"
                          checked={scope === option.value}
                          onChange={() => setScope(option.value)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {scopeOptions.find(opt => opt.value === scope)?.desc}
                  </p>
                </div>
              </div>

              {/* 可见项目 - 仅当选择"项目内"时显示 */}
              {scope === "project" && (
                <div className="flex items-center mb-4">
                  <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                    请选择可见项目 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="">请选择项目</option>
                    {projectOptions.map((project) => (
                      <option key={project} value={project}>{project}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* 模型信息 - 只读展示 */}
            <div className="mb-8">
              <h3 className="text-base font-medium text-gray-900 mb-4 pb-2 border-b border-gray-200">模型信息</h3>
              <p className="text-xs text-gray-400 mb-4">模型信息不可编辑，如需修改请重新创建模型</p>
              
              {/* 模型来源 - 只读展示 */}
              <div className="flex items-center mb-4">
                <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                  模型来源 <span className="text-red-500">*</span>
                </label>
                <div className="flex-1 flex gap-2">
                  {modelSources.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded border transition-colors ${
                          source === item.id
                            ? "bg-blue-50 border-blue-500"
                            : "bg-white border-gray-200"
                        } cursor-not-allowed opacity-80`}
                      >
                        <div className={`w-6 h-6 rounded flex items-center justify-center ${item.color}`}>
                          <IconComponent className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className={source === item.id ? "text-blue-600" : item.textColor}>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CephFs / PoleFs 来源配置 - 只读 */}
              {(source === "cephfs" || source === "polefs") && (
                <>
                  <div className="flex items-center mb-4">
                    <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                      挂载数据盘 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                      {dataDisk === "disk1" ? "数据盘1" : dataDisk === "disk2" ? "数据盘2" : dataDisk === "disk3" ? "数据盘3" : dataDisk}
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                      模型路径 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                      {modelPath}
                    </div>
                  </div>
                </>
              )}

              {/* S3 来源配置 - 只读 */}
              {source === "s3" && (
                <>
                  <div className="flex items-center mb-4">
                    <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                      模型地址 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                      {s3ModelAddress}
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <label className="w-32 flex-shrink-0 text-sm text-gray-700">添加凭证</label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                      {s3Credential || "未设置"}
                    </div>
                  </div>
                </>
              )}

              {/* HDFS 来源配置 - 只读 */}
              {source === "hdfs" && (
                <div className="flex items-center mb-4">
                  <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                    模型地址 <span className="text-red-500">*</span>
                  </label>
                  <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                    {hdfsModelAddress}
                  </div>
                </div>
              )}

              {/* HuggingFace 来源配置 - 只读 */}
              {source === "huggingface" && (
                <div className="bg-gray-50 p-4 rounded mb-4">
                  <div className="flex items-center mb-3">
                    <label className="w-28 flex-shrink-0 text-sm text-gray-700">
                      模型地址 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-white flex items-center text-gray-600">
                      {hfModelAddress}
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    <label className="w-28 flex-shrink-0 text-sm text-gray-700">模型子集</label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-white flex items-center text-gray-600">
                      {hfSubset || "未设置"}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <label className="w-28 flex-shrink-0 text-sm text-gray-700">模型用途</label>
                    <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-white flex items-center text-gray-600">
                      {hfUsage || "未设置"}
                    </div>
                  </div>
                </div>
              )}

              {/* ModelScope 来源配置 - 只读 */}
              {source === "modelscope" && (
                <div className="flex items-center mb-4">
                  <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                    模型ID <span className="text-red-500">*</span>
                  </label>
                  <div className="flex-1 max-w-md h-9 px-3 text-sm border border-gray-200 rounded bg-gray-50 flex items-center text-gray-600">
                    {repoModelId}
                  </div>
                </div>
              )}

              {/* 本地上传 来源配置 - 只读 */}
              {source === "local" && (
                <>
                  <div className="flex items-center mb-4">
                    <label className="w-32 flex-shrink-0 text-sm text-gray-700">
                      选择文件 <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">
                        {localFileName || "未上传文件"}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 操作按钮 - 固定底部 */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 flex-shrink-0">
            <Link href="/ai-assets/model">
              <button className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                取消
              </button>
            </Link>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 text-sm text-white bg-blue-500 rounded hover:bg-blue-600 transition-colors"
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
