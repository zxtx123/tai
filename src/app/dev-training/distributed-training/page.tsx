"use client";

import { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus,
  RefreshCw,
  CheckCircle,
  XCircle,
  Search,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

// 任务状态类型
type TaskStatus = "success" | "failed" | "running";

// 任务列表数据
const taskList = [
  {
    id: 1,
    name: "guoci-1774264360558",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:16:26",
    priority: "P3",
  },
  {
    id: 2,
    name: "autotest1774264518608",
    status: "failed" as TaskStatus,
    resourceSpec: "1卡 K40-12G-基础版",
    cardHours: "0",
    duration: "0s",
    creator: "许开鑫",
    createTime: "2026-03-23 19:15:20",
    priority: "P3",
  },
  {
    id: 3,
    name: "autotest1774264467217",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "3m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:14:28",
    priority: "P3",
  },
  {
    id: 4,
    name: "autotest1774264431585",
    status: "success" as TaskStatus,
    resourceSpec: "1卡 K40-12G-基础版",
    cardHours: "0.1",
    duration: "3m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:13:52",
    priority: "P3",
  },
  {
    id: 5,
    name: "autotest1774264362859",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 6,
    name: "autotest1774264362816",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 7,
    name: "autotest1774264362203",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 8,
    name: "autotest1774264362766",
    status: "failed" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "0s",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 9,
    name: "autotest1774264362663",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 10,
    name: "autotest1774264362277",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:44",
    priority: "P3",
  },
  {
    id: 11,
    name: "autotest1774264362731",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:43",
    priority: "P3",
  },
  {
    id: 12,
    name: "autotest1774264362270",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-23 19:12:43",
    priority: "P3",
  },
  {
    id: 13,
    name: "guoci-1773830931541",
    status: "success" as TaskStatus,
    resourceSpec: "4核 CPU-基础版",
    cardHours: "0",
    duration: "1m",
    creator: "许开鑫",
    createTime: "2026-03-18 18:52:47",
    priority: "P3",
  },
  {
    id: 14,
    name: "test-1772820931541",
    status: "success" as TaskStatus,
    resourceSpec: "1卡 V100-32G-基础版",
    cardHours: "2.5",
    duration: "2h30m",
    creator: "张三",
    createTime: "2026-02-15 10:30:00",
    priority: "P2",
  },
  {
    id: 15,
    name: "train-1772820931552",
    status: "success" as TaskStatus,
    resourceSpec: "4卡 A100-40G-基础版",
    cardHours: "10.5",
    duration: "2h37m",
    creator: "李四",
    createTime: "2026-01-20 14:20:00",
    priority: "P1",
  },
];

// 渲染状态
const renderStatus = (status: TaskStatus) => {
  switch (status) {
    case "success":
      return (
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-sm text-gray-700">运行成功</span>
        </div>
      );
    case "failed":
      return (
        <div className="flex items-center gap-1.5">
          <XCircle className="w-4 h-4 text-red-400" />
          <span className="text-sm text-red-500">运行失败</span>
        </div>
      );
    case "running":
      return (
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-blue-500" />
          <span className="text-sm text-gray-700">运行中</span>
        </div>
      );
    default:
      return null;
  }
};

export default function DistributedTrainingPage() {
  const [searchText, setSearchText] = useState("");
  
  // 高级查询条件
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [createTimeStart, setCreateTimeStart] = useState("");
  const [createTimeEnd, setCreateTimeEnd] = useState("");
  const [cardHoursMin, setCardHoursMin] = useState("");
  const [cardHoursMax, setCardHoursMax] = useState("");
  const [durationMin, setDurationMin] = useState("");
  const [durationMax, setDurationMax] = useState("");
  
  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState("1");
  
  // 批量选择状态
  const [selectedTaskIds, setSelectedTaskIds] = useState<number[]>([]);
  
  // 删除弹窗状态
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  // 模拟总数据量
  const totalCount = 9139;
  const totalPages = Math.ceil(totalCount / pageSize);

  // 全选/取消全选
  const handleSelectAll = () => {
    if (selectedTaskIds.length === filteredTasks.length) {
      setSelectedTaskIds([]);
    } else {
      setSelectedTaskIds(filteredTasks.map(task => task.id));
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
    // 这里可以调用API删除
    alert(`已删除 ${selectedTaskIds.length} 个作业`);
    setSelectedTaskIds([]);
    setShowDeleteModal(false);
  };

  // 取消删除
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
  };

  // 解析运行时长为小时数
  const parseDurationToHours = (duration: string): number => {
    let hours = 0;
    const hMatch = duration.match(/(\d+)h/);
    const mMatch = duration.match(/(\d+)m/);
    const sMatch = duration.match(/(\d+)s/);
    
    if (hMatch) hours += parseInt(hMatch[1]);
    if (mMatch) hours += parseInt(mMatch[1]) / 60;
    if (sMatch) hours += parseInt(sMatch[1]) / 3600;
    
    return hours;
  };

  // 筛选任务
  const filteredTasks = taskList.filter((task) => {
    // 关键词搜索
    if (searchText && !task.name.toLowerCase().includes(searchText.toLowerCase())) {
      return false;
    }
    
    // 创建时间筛选
    if (createTimeStart && task.createTime < createTimeStart) {
      return false;
    }
    if (createTimeEnd && task.createTime > createTimeEnd + " 23:59:59") {
      return false;
    }
    
    // 卡时筛选
    const cardHours = parseFloat(task.cardHours);
    if (cardHoursMin && cardHours < parseFloat(cardHoursMin)) {
      return false;
    }
    if (cardHoursMax && cardHours > parseFloat(cardHoursMax)) {
      return false;
    }
    
    // 运行时长筛选
    const durationHours = parseDurationToHours(task.duration);
    if (durationMin && durationHours < parseFloat(durationMin)) {
      return false;
    }
    if (durationMax && durationHours > parseFloat(durationMax)) {
      return false;
    }
    
    return true;
  });

  // 重置查询条件
  const resetFilters = () => {
    setSearchText("");
    setCreateTimeStart("");
    setCreateTimeEnd("");
    setCardHoursMin("");
    setCardHoursMax("");
    setDurationMin("");
    setDurationMax("");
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
          <span>开发训练</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">分布式训练</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        {/* 白色容器 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          {/* 操作与搜索区 */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <Link href="/dev-training/distributed-training/new" className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" />
                创建作业
              </Link>
              <button
                onClick={handleBatchDelete}
                disabled={selectedTaskIds.length === 0}
                className={`px-4 py-2 text-sm rounded transition-colors flex items-center gap-1 ${
                  selectedTaskIds.length > 0
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Trash2 className="w-4 h-4" />
                删除{selectedTaskIds.length > 0 && `(${selectedTaskIds.length})`}
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入关键词"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-8 w-56 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
              <button
                onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded border transition-colors ${
                  showAdvancedSearch
                    ? "border-blue-400 text-blue-600 bg-blue-50"
                    : "border-gray-200 text-gray-600 hover:border-blue-400"
                }`}
              >
                <Search className="w-4 h-4" />
                高级查询
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 高级查询条件 */}
          {showAdvancedSearch && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4 flex-shrink-0">
              <div className="flex items-center gap-6 flex-wrap">
                {/* 创建时间 */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600 whitespace-nowrap">创建时间:</label>
                  <input
                    type="date"
                    value={createTimeStart}
                    onChange={(e) => setCreateTimeStart(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="date"
                    value={createTimeEnd}
                    onChange={(e) => setCreateTimeEnd(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                  />
                </div>

                {/* 卡时 */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600 whitespace-nowrap">卡时(h):</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="最小"
                    value={cardHoursMin}
                    onChange={(e) => setCardHoursMin(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-20"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="最大"
                    value={cardHoursMax}
                    onChange={(e) => setCardHoursMax(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-20"
                  />
                </div>

                {/* 运行时长 */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600 whitespace-nowrap">运行时长(h):</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="最小"
                    value={durationMin}
                    onChange={(e) => setDurationMin(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-20"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="最大"
                    value={durationMax}
                    onChange={(e) => setDurationMax(e.target.value)}
                    className="h-8 px-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400 w-20"
                  />
                </div>

                {/* 按钮组 */}
                <div className="flex items-center gap-3 ml-auto">
                  <button
                    onClick={resetFilters}
                    className="px-4 py-1.5 text-sm text-gray-600 border border-gray-200 rounded hover:bg-gray-100 transition-colors"
                  >
                    重置
                  </button>
                  <button
                    onClick={() => setCurrentPage(1)}
                    className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    查询
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 任务列表 - flex-1 撑满剩余空间 */}
          <div className="border border-gray-200 rounded overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-3 text-left w-10">
                      <input
                        type="checkbox"
                        checked={selectedTaskIds.length === filteredTasks.length && filteredTasks.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                      />
                    </th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700 w-12">序号</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">任务名</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">资源规格</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">卡时(h)</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">运行时长</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建人</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建时间</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">优先级</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task, index) => (
                      <tr key={task.id} className="hover:bg-gray-50 border-b border-gray-200">
                        <td className="px-3 py-3">
                          <input
                            type="checkbox"
                            checked={selectedTaskIds.includes(task.id)}
                            onChange={() => handleSelectTask(task.id)}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                          />
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-500">{index + 1}</td>
                        <td className="px-3 py-3 text-sm text-blue-600 font-medium">{task.name}</td>
                        <td className="px-3 py-3">{renderStatus(task.status)}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.resourceSpec}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.cardHours}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.duration}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.creator}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{task.createTime}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.priority}</td>
                        <td className="px-3 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:underline text-sm">编辑</button>
                            <button className="text-blue-600 hover:underline text-sm">复制</button>
                            <button className="text-blue-600 hover:underline text-sm">删除</button>
                            <button className="text-blue-600 hover:underline text-sm">停止</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={11} className="px-3 py-8 text-center text-gray-500 text-sm">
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
              <h3 className="text-base font-medium text-gray-900">批量删除作业</h3>
              <button onClick={handleCancelDelete} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    确定要删除选中的 <span className="font-medium text-gray-900">{selectedTaskIds.length}</span> 个作业吗？
                  </p>
                  <p className="text-sm text-orange-600">
                    删除后，作业数据将无法恢复，请谨慎操作。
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
