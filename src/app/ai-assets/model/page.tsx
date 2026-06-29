"use client";

import { useState } from "react";
import { Info, X, Search, Plus, ChevronRight, ChevronLeft, AlertTriangle } from "lucide-react";
import Link from "next/link";

// 模型一级分类
const primaryCategories = [
  "全部",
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

// 模型列表数据
const modelList = [
  {
    id: 1,
    name: "Qianfan-OCR",
    type: "视觉多模态理解",
    category: "多模态",
    subCategory: "图像描述",
    scope: "资源组内公开",
    creator: "张三",
    updateTime: "2025-10-17 19:47:45",
    description: "基于百度千帆平台的OCR识别模型，支持多语言文字识别",
  },
  {
    id: 2,
    name: "LTX-2.3",
    type: "图片生成视频",
    category: "多模态",
    subCategory: "文本生成视频",
    scope: "资源组内公开",
    creator: "张三",
    updateTime: "2025-10-17 19:47:45",
    description: "文本到视频生成模型，支持高质量视频生成",
  },
  {
    id: 3,
    name: "BERT-NER",
    type: "命名实体识别",
    category: "自然语言处理",
    subCategory: "命名实体识别",
    scope: "资源组内公开",
    creator: "李四",
    updateTime: "2025-10-16 14:30:22",
    description: "基于BERT的命名实体识别模型，支持中英文",
  },
  {
    id: 4,
    name: "Whisper-ASR",
    type: "语音识别",
    category: "语音",
    subCategory: "语音识别",
    scope: "私有",
    creator: "王五",
    updateTime: "2025-10-15 10:20:30",
    description: "OpenAI Whisper语音识别模型，多语言支持",
  },
  {
    id: 5,
    name: "YOLOv8-Detect",
    type: "目标检测",
    category: "计算机视觉",
    subCategory: "目标检测",
    scope: "资源组内公开",
    creator: "张三",
    updateTime: "2025-10-14 16:45:00",
    description: "YOLOv8目标检测模型，高精度实时检测",
  },
];

export default function ModelPage() {
  const [selectedPrimary, setSelectedPrimary] = useState("全部");
  const [selectedSecondary, setSelectedSecondary] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const [showTip, setShowTip] = useState(true);
  
  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [jumpPage, setJumpPage] = useState("1");
  
  // 删除弹窗状态
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteModel, setDeleteModel] = useState<typeof modelList[0] | null>(null);
  const [models, setModels] = useState(modelList);
  
  // 模拟总数据量
  const totalCount = 72;
  const totalPages = Math.ceil(totalCount / pageSize);

  // 根据选中的分类筛选模型
  const filteredModels = models.filter((model) => {
    const matchPrimary = selectedPrimary === "全部" || model.category === selectedPrimary;
    const matchSecondary = !selectedSecondary || model.subCategory === selectedSecondary;
    const matchSearch = !searchText || model.name.toLowerCase().includes(searchText.toLowerCase());
    return matchPrimary && matchSecondary && matchSearch;
  });
  
  // 打开删除弹窗
  const handleOpenDeleteModal = (model: typeof modelList[0]) => {
    setDeleteModel(model);
    setShowDeleteModal(true);
  };
  
  // 确认删除
  const handleConfirmDelete = () => {
    if (deleteModel) {
      setModels(models.filter(m => m.id !== deleteModel.id));
    }
    setShowDeleteModal(false);
    setDeleteModel(null);
  };
  
  // 取消删除
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteModel(null);
  };
  
  // 生成分页按钮
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 6; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 5; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }
    
    return pages;
  };
  
  // 跳转到指定页
  const handleJumpPage = () => {
    const page = parseInt(jumpPage);
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span>AI资产</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">模型</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        {/* 功能说明栏 */}
        {showTip && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4 flex items-start gap-3 flex-shrink-0">
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 flex-1">
              集中管理用户通过平台导入、训练等产生的模型，以便后续对模型进行微调、评估、压缩及部署
            </p>
            <button onClick={() => setShowTip(false)} className="text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 白色容器 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          {/* 操作与搜索区 */}
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <Link href="/ai-assets/model/new">
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" />
                新增模型
              </button>
            </Link>
            
            <div className="flex items-center gap-3">
              <select className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400">
                <option>全部</option>
                <option>公开</option>
                <option>私有</option>
              </select>
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入模型名称"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-8 w-56 pl-3 pr-16 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  {searchText && (
                    <button onClick={() => setSearchText("")} className="p-1 text-gray-400 hover:text-gray-600">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  <button className="p-1 text-gray-400 hover:text-blue-500">
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 模型类型选择区域 */}
          <div className="mb-6 flex-shrink-0 flex items-start gap-4">
            <div className="text-sm font-medium text-gray-700 w-20 flex-shrink-0 pt-0.5">模型类型</div>
            <div className="flex-1">
              {/* 一级分类 */}
              <div className="flex flex-wrap gap-4 mb-4">
                {primaryCategories.map((category) => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="primaryCategory"
                      checked={selectedPrimary === category}
                      onChange={() => {
                        setSelectedPrimary(category);
                        setSelectedSecondary(null);
                      }}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>

              {/* 二级分类 - 仅当非"全部"时显示 */}
              {selectedPrimary !== "全部" && (
                <div className="flex flex-wrap gap-2">
                  {secondaryCategories[selectedPrimary]?.map((subCategory) => (
                    <button
                      key={subCategory}
                      onClick={() => setSelectedSecondary(selectedSecondary === subCategory ? null : subCategory)}
                      className={`px-3 py-1.5 text-sm rounded border transition-colors ${
                        selectedSecondary === subCategory
                          ? "bg-blue-50 border-blue-500 text-blue-600"
                          : "bg-white border-gray-200 text-gray-700 hover:border-blue-300"
                      }`}
                    >
                      {subCategory}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 模型列表 - flex-1 撑满剩余空间 */}
          <div className="border border-gray-200 rounded overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">模型名称</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">模型类型</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">公开范围</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">创建人</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">更新时间</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">描述</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredModels.length > 0 ? (
                    filteredModels.map((model) => (
                      <tr key={model.id} className="hover:bg-gray-50 border-b border-gray-200">
                        <td className="px-4 py-3 text-sm">
                          <Link href={`/ai-assets/model/${model.id}`} className="text-blue-600 font-medium hover:underline">
                            {model.name}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">{model.type}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{model.scope}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{model.creator}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{model.updateTime}</td>
                        <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{model.description}</td>
                        <td className="px-4 py-3 text-sm">
                          <Link href={`/ai-assets/model/${model.id}/edit`} className="text-blue-600 hover:underline mr-3">编辑</Link>
                          <button 
                            onClick={() => handleOpenDeleteModal(model)}
                            className="text-blue-600 hover:underline"
                          >删除</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-gray-500 text-sm">
                        暂无数据
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* 分页 - 固定在底部 */}
            <div className="bg-gray-50 px-4 py-3 flex items-center justify-end gap-6 border-t border-gray-200 flex-shrink-0">
              <span className="text-sm text-gray-500">共{totalCount}条</span>
              
              <div className="flex items-center gap-1">
                {/* 上一页 */}
                <button
                  onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-7 h-7 flex items-center justify-center rounded text-sm ${
                    currentPage === 1
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {/* 页码 */}
                {getPageNumbers().map((page, index) => (
                  page === "..." ? (
                    <span key={`ellipsis-${index}`} className="w-7 h-7 flex items-center justify-center text-sm text-gray-500">...</span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page as number)}
                      className={`w-7 h-7 flex items-center justify-center rounded text-sm ${
                        currentPage === page
                          ? "bg-blue-600 text-white"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}
                
                {/* 下一页 */}
                <button
                  onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-7 h-7 flex items-center justify-center rounded text-sm ${
                    currentPage === totalPages
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              {/* 跳转 */}
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <span>前往</span>
                <input
                  type="text"
                  value={jumpPage}
                  onChange={(e) => setJumpPage(e.target.value.replace(/\D/g, ""))}
                  onKeyDown={(e) => e.key === "Enter" && handleJumpPage()}
                  className="w-10 h-6 text-center border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-400"
                />
                <span>页</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 删除模型弹窗 */}
      {showDeleteModal && deleteModel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[420px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">删除模型</h3>
              <button onClick={handleCancelDelete} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    确定要删除模型 <span className="font-medium text-gray-900">{deleteModel.name}</span> 吗？
                  </p>
                  <p className="text-sm text-orange-600">
                    删除该模型后，该模型下所有版本将一同删除。
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
              <button 
                onClick={handleCancelDelete}
                className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >取消</button>
              <button 
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm text-white bg-red-500 rounded hover:bg-red-600 transition-colors"
              >删除</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
