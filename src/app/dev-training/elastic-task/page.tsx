"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ChevronRight, 
  ChevronLeft,
  Search, 
  RefreshCw, 
  Plus,
  CheckCircle,
  Clock,
  Pause,
  Loader2,
  AlertCircle,
  Trash2,
  XCircle,
  X,
  AlertTriangle,
} from "lucide-react";

type TaskStatus = "pending" | "running" | "paused" | "preparing" | "completed";

interface TaskItem {
  id: number;
  name: string;
  status: TaskStatus;
  maxReplicas: number;
  actualReplicas: number;
  region: string;
  spec: string;
  discount: string;
  createTime: string;
  creator: string;
}

const statusConfig: Record<TaskStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "待调度", color: "text-gray-700", icon: <Clock className="w-4 h-4 text-gray-500" /> },
  running: { label: "运行中", color: "text-green-600", icon: <CheckCircle className="w-4 h-4 text-green-500" /> },
  paused: { label: "暂停中", color: "text-yellow-600", icon: <Pause className="w-4 h-4 text-yellow-500" /> },
  preparing: { label: "准备中", color: "text-gray-700", icon: <Loader2 className="w-4 h-4 text-blue-500 animate-spin" /> },
  completed: { label: "已完成", color: "text-purple-600", icon: <AlertCircle className="w-4 h-4 text-purple-500" /> },
};

const mockData: TaskItem[] = [
  { id: 1, name: "nodetestllm125", status: "pending", maxReplicas: 1, actualReplicas: 0, region: "bjwdt", spec: "1卡 4090-24G-基础版", discount: "-", createTime: "2025-03-13 17:41:36", creator: "周海锐" },
  { id: 2, name: "test-huigui-2028", status: "running", maxReplicas: 2, actualReplicas: 2, region: "lycc", spec: "4核 CPU-基础版", discount: "8折", createTime: "2024-12-26 11:23:45", creator: "宗举" },
  { id: 3, name: "sayzadwx-copy", status: "running", maxReplicas: 1, actualReplicas: 1, region: "lycc", spec: "4核 CPU-基础版", discount: "1折", createTime: "2024-11-20 09:15:22", creator: "宗举" },
  { id: 4, name: "gpu-train-001", status: "preparing", maxReplicas: 4, actualReplicas: 2, region: "zzzc2", spec: "1卡 4090-24G-基础版", discount: "2折", createTime: "2025-01-08 14:30:00", creator: "张伟" },
  { id: 5, name: "batch-process-v2", status: "paused", maxReplicas: 8, actualReplicas: 0, region: "bjwdt", spec: "4核 CPU-基础版", discount: "3折", createTime: "2025-02-15 10:00:00", creator: "李娜" },
  { id: 6, name: "model-infer-03", status: "running", maxReplicas: 2, actualReplicas: 1, region: "lycc", spec: "1卡 4090-24G-基础版", discount: "5折", createTime: "2025-03-01 08:45:30", creator: "王芳" },
  { id: 7, name: "data-preprocess", status: "completed", maxReplicas: 3, actualReplicas: 3, region: "zzzc2", spec: "4核 CPU-基础版", discount: "-", createTime: "2025-02-28 16:20:10", creator: "赵强" },
  { id: 8, name: "eval-pipeline", status: "running", maxReplicas: 1, actualReplicas: 1, region: "bjwdt", spec: "1卡 4090-24G-基础版", discount: "4折", createTime: "2025-03-10 11:00:00", creator: "陈静" },
  { id: 9, name: "finetune-gpt", status: "paused", maxReplicas: 4, actualReplicas: 0, region: "lycc", spec: "1卡 4090-24G-基础版", discount: "1折", createTime: "2025-03-05 09:30:45", creator: "周海锐" },
  { id: 10, name: "rl-training", status: "running", maxReplicas: 6, actualReplicas: 3, region: "zzzc2", spec: "1卡 4090-24G-基础版", discount: "6折", createTime: "2025-03-12 13:15:00", creator: "宗举" },
];

export default function ElasticTaskPage() {
  const router = useRouter();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState("1");
  
  // 批量选择状态
  const [selectedTaskIds, setSelectedTaskIds] = useState<number[]>([]);
  
  // 删除弹窗状态
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  // 停止任务弹窗状态
  const [showStopModal, setShowStopModal] = useState(false);
  const [stopTaskId, setStopTaskId] = useState<number | null>(null);
  const [stopTaskName, setStopTaskName] = useState("");
  
  // 删除任务弹窗状态
  const [showDeleteTaskModal, setShowDeleteTaskModal] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState<number | null>(null);
  const [deleteTaskName, setDeleteTaskName] = useState("");
  
  // 修改副本数弹窗状态
  const [showScaleModal, setShowScaleModal] = useState(false);
  const [scaleTaskId, setScaleTaskId] = useState<number | null>(null);
  const [scaleTaskName, setScaleTaskName] = useState("");
  const [replicas, setReplicas] = useState("1");
  const [showReplicaTip, setShowReplicaTip] = useState(true);
  
  // 模拟总数据量
  const totalCount = 100;
  const totalPages = Math.ceil(totalCount / pageSize);

  const filteredData = mockData.filter(item => 
    item.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
    item.creator.includes(searchKeyword) ||
    item.region.includes(searchKeyword)
  );

  // 全选/取消全选
  const handleSelectAll = () => {
    if (selectedTaskIds.length === filteredData.length) {
      setSelectedTaskIds([]);
    } else {
      setSelectedTaskIds(filteredData.map(task => task.id));
    }
  };

  // 单个选择
  const handleSelectTask = (taskId: number) => {
    if (selectedTaskIds.includes(taskId)) {
      setSelectedTaskIds(selectedTaskIds.filter(id => id !== taskId));
    } else {
      setSelectedTaskIds([...selectedTaskIds, taskId]);
    }
  };

  // 批量删除 - 打开弹窗
  const handleBatchDelete = () => {
    if (selectedTaskIds.length === 0) {
      return;
    }
    setShowDeleteModal(true);
  };

  // 确认删除
  const handleConfirmDelete = () => {
    alert(`已删除 ${selectedTaskIds.length} 个任务`);
    setSelectedTaskIds([]);
    setShowDeleteModal(false);
  };

  // 取消删除
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
  };

  // 操作按钮
  const handleCopy = (id: number, name: string) => {
    console.log("复制任务:", id, name);
  };

  const handleScale = (id: number, name: string) => {
    setScaleTaskId(id);
    setScaleTaskName(name);
    setShowScaleModal(true);
  };

  const handleStop = (id: number, name: string) => {
    setStopTaskId(id);
    setStopTaskName(name);
    setShowStopModal(true);
  };

  const handleDelete = (id: number, name: string) => {
    setDeleteTaskId(id);
    setDeleteTaskName(name);
    setShowDeleteTaskModal(true);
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
          <span className="hover:text-blue-600 cursor-pointer">开发训练</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">可抢占任务</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        {/* 白色容器 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          {/* 操作与搜索区 */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <button onClick={() => router.push('/dev-training/elastic-task/new')} className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" />
                新建
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded border border-gray-200 hover:bg-gray-200 transition-colors">
                查看旧版服务
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入关键词"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="h-8 w-56 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 任务列表 */}
          <div className="border border-gray-200 rounded overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-3 text-left w-10">
                      <input
                        type="checkbox"
                        checked={selectedTaskIds.length === filteredData.length && filteredData.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                      />
                    </th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700 w-12">序号</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">任务名称</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">任务状态</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">最大副本</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">实际副本</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">机房</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">资源规格</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">价格折扣</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建时间</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建人</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-200">
                        <td className="px-3 py-3">
                          <input
                            type="checkbox"
                            checked={selectedTaskIds.includes(item.id)}
                            onChange={() => handleSelectTask(item.id)}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                          />
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-500">{index + 1}</td>
                        <td className="px-3 py-3">
                          <button
                            onClick={() => router.push(`/dev-training/elastic-task/${item.id}`)}
                            className="text-sm text-blue-600 font-medium hover:underline"
                          >
                            {item.name}
                          </button>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1.5">
                            {statusConfig[item.status].icon}
                            <span className={`text-sm ${statusConfig[item.status].color}`}>
                              {statusConfig[item.status].label}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.maxReplicas}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.actualReplicas}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.region}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.spec}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.discount}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{item.createTime}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{item.creator}</td>
                        <td className="px-3 py-3 text-sm">
                          <div className="flex items-center gap-2 whitespace-nowrap">
                            <button onClick={() => handleCopy(item.id, item.name)} className="text-blue-600 hover:underline">复制</button>
                            <button onClick={() => handleScale(item.id, item.name)} className="text-blue-600 hover:underline">修改副本</button>
                            <button onClick={() => handleStop(item.id, item.name)} className="text-blue-600 hover:underline">停止</button>
                            <button onClick={() => handleDelete(item.id, item.name)} className="text-blue-600 hover:underline">删除</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={12} className="px-3 py-8 text-center text-gray-500 text-sm">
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
              
              <div className="flex items-center gap-2">
                <select 
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="h-7 px-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400"
                >
                  <option value={10}>10条/页</option>
                  <option value={20}>20条/页</option>
                  <option value={50}>50条/页</option>
                  <option value={100}>100条/页</option>
                </select>
              </div>
              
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

      {/* 批量删除弹窗 */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[420px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">批量删除任务</h3>
              <button onClick={handleCancelDelete} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    确定要删除选中的 <span className="font-medium text-gray-900">{selectedTaskIds.length}</span> 个任务吗？
                  </p>
                  <p className="text-sm text-orange-600">
                    删除后将无法恢复，请谨慎操作
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm text-white bg-red-500 rounded hover:bg-red-600 transition-colors"
              >
                确定删除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 停止任务确认弹窗 */}
      {showStopModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[520px] shadow-xl">
            {/* 标题栏 */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">停止任务</h3>
              <button
                onClick={() => setShowStopModal(false)}
                className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* 内容区域 */}
            <div className="px-5 py-4">
              <p className="text-sm text-gray-700">确定要停止任务 <span className="font-medium">{stopTaskName}</span> 吗？</p>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowStopModal(false)}
                className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert(`已停止任务 "${stopTaskName}"`);
                  setShowStopModal(false);
                }}
                className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 删除任务确认弹窗 */}
      {showDeleteTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[520px] shadow-xl">
            {/* 标题栏 */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">删除任务</h3>
              <button
                onClick={() => setShowDeleteTaskModal(false)}
                className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* 内容区域 */}
            <div className="px-5 py-4">
              <p className="text-sm text-gray-700">确定要删除任务 <span className="font-medium">{deleteTaskName}</span> 吗？</p>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowDeleteTaskModal(false)}
                className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert(`已删除任务 "${deleteTaskName}"`);
                  setShowDeleteTaskModal(false);
                }}
                className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 修改副本数弹窗 */}
      {showScaleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[520px] shadow-xl">
            {/* 标题栏 */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">修改副本数设置</h3>
              <button
                onClick={() => setShowScaleModal(false)}
                className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* 内容区域 */}
            <div className="px-5 py-4">
              <div className="flex items-center">
                <label className="text-sm text-gray-700 flex-shrink-0">
                  <span className="text-red-500">*</span>最大副本数量:
                </label>
                <input
                  type="number"
                  value={replicas}
                  onChange={(e) => setReplicas(e.target.value)}
                  min={1}
                  max={128}
                  className="ml-2 w-24 h-9 px-3 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-400"
                />
                {showReplicaTip && (
                  <div className="ml-2 flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-200 rounded whitespace-nowrap">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span className="text-sm text-gray-700">输入范围: 1-128</span>
                    <button
                      onClick={() => setShowReplicaTip(false)}
                      className="ml-1 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowScaleModal(false)}
                className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert(`已修改任务 "${scaleTaskName}" 的副本数为 ${replicas}`);
                  setShowScaleModal(false);
                }}
                className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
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
