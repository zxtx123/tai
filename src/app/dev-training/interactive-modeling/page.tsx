"use client";

import { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus,
  RefreshCw,
  MoreHorizontal,
  Circle,
  Loader2,
  CheckCircle,
  XCircle,
} from "lucide-react";

// 任务状态类型
type TaskStatus = "waiting" | "running" | "stopped" | "error";

// 任务列表数据
const taskList = [
  {
    id: 1,
    name: "test1774264665128634025554",
    status: "waiting" as TaskStatus,
    resourceSpec: "1卡V100-32G-基础版",
    priority: "P3",
    createTime: "2026-03-23 19:17:45",
    creator: "许开鑫",
  },
  {
    id: 2,
    name: "test1774264614100209221441",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:54",
    creator: "许开鑫",
  },
  {
    id: 3,
    name: "test1774264612598010578166",
    status: "running" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:53",
    creator: "许开鑫",
  },
  {
    id: 4,
    name: "test1774264611096747156328",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:51",
    creator: "许开鑫",
  },
  {
    id: 5,
    name: "test1774264609594329588924",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:50",
    creator: "许开鑫",
  },
  {
    id: 6,
    name: "test1774264608091691040853",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:48",
    creator: "许开鑫",
  },
  {
    id: 7,
    name: "test1774264606589370998930",
    status: "running" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:47",
    creator: "许开鑫",
  },
  {
    id: 8,
    name: "test1774264605087205650859",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:45",
    creator: "许开鑫",
  },
  {
    id: 9,
    name: "test1774264603585052210350",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-23 19:16:44",
    creator: "许开鑫",
  },
  {
    id: 10,
    name: "test1773831230811532630615",
    status: "stopped" as TaskStatus,
    resourceSpec: "1卡V100-32G-基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:51",
    creator: "许开鑫",
  },
  {
    id: 11,
    name: "test1773831193414174714610",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:14",
    creator: "许开鑫",
  },
  {
    id: 12,
    name: "test1773831191912074525322",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:12",
    creator: "许开鑫",
  },
  {
    id: 13,
    name: "test1773831190409298646705",
    status: "error" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:11",
    creator: "许开鑫",
  },
  {
    id: 14,
    name: "test1773831188907007091345",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:09",
    creator: "许开鑫",
  },
  {
    id: 15,
    name: "test1773831187404695371300",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:08",
    creator: "许开鑫",
  },
  {
    id: 16,
    name: "test1773831185902873790315",
    status: "waiting" as TaskStatus,
    resourceSpec: "4核 CPU基础版",
    priority: "P3",
    createTime: "2026-03-18 18:53:06",
    creator: "许开鑫",
  },
];

// 状态选项
const statusOptions = [
  { value: "", label: "请选择状态" },
  { value: "waiting", label: "等待中" },
  { value: "running", label: "运行中" },
  { value: "stopped", label: "已停止" },
  { value: "error", label: "异常" },
];

// 机房选项
const dataCenterOptions = [
  { value: "", label: "请选择机房" },
  { value: "pub-zzdt", label: "pub-zzdt" },
  { value: "lycc", label: "lycc" },
  { value: "bjwdt", label: "bjwdt" },
];

// 创建人选项
const creatorOptions = [
  { value: "", label: "请选择创建人" },
  { value: "许开鑫", label: "许开鑫" },
  { value: "张三", label: "张三" },
  { value: "李四", label: "李四" },
];

// 渲染状态
const renderStatus = (status: TaskStatus) => {
  switch (status) {
    case "running":
      return (
        <div className="flex items-center gap-1.5">
          <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
          <span className="text-sm text-gray-700">运行中</span>
        </div>
      );
    case "waiting":
      return (
        <div className="flex items-center gap-1.5">
          <Circle className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-700">等待中</span>
        </div>
      );
    case "stopped":
      return (
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">已停止</span>
        </div>
      );
    case "error":
      return (
        <div className="flex items-center gap-1.5">
          <XCircle className="w-4 h-4 text-red-500" />
          <span className="text-sm text-red-500">异常</span>
        </div>
      );
    default:
      return null;
  }
};

export default function InteractiveModelingPage() {
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedDataCenter, setSelectedDataCenter] = useState("");
  const [selectedCreator, setSelectedCreator] = useState("");
  const [searchText, setSearchText] = useState("");
  
  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState("1");
  
  // 模拟总数据量
  const totalCount = 3225;
  const totalPages = Math.ceil(totalCount / pageSize);

  // 筛选任务
  const filteredTasks = taskList.filter((task) => {
    const matchStatus = !selectedStatus || task.status === selectedStatus;
    const matchCreator = !selectedCreator || task.creator === selectedCreator;
    const matchSearch = !searchText || task.name.toLowerCase().includes(searchText.toLowerCase());
    return matchStatus && matchCreator && matchSearch;
  });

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
          <span className="text-gray-900 font-medium">交互式建模</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        {/* 白色容器 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1 flex flex-col overflow-hidden">
          {/* 操作与搜索区 */}
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" />
                新增
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <select 
                value={selectedDataCenter}
                onChange={(e) => setSelectedDataCenter(e.target.value)}
                className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
              >
                {dataCenterOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <select 
                value={selectedCreator}
                onChange={(e) => setSelectedCreator(e.target.value)}
                className="h-8 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
              >
                {creatorOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入关键词"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-8 w-44 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 任务列表 - flex-1 撑满剩余空间 */}
          <div className="border border-gray-200 rounded overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700 w-12">序号</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">任务名</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">资源规格</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">优先级</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建时间</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建人</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task, index) => (
                      <tr key={task.id} className="hover:bg-gray-50 border-b border-gray-200">
                        <td className="px-3 py-3 text-sm text-gray-500">{index + 1}</td>
                        <td className="px-3 py-3 text-sm text-blue-600 font-medium">{task.name}</td>
                        <td className="px-3 py-3">{renderStatus(task.status)}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.resourceSpec}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.priority}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{task.createTime}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{task.creator}</td>
                        <td className="px-3 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:underline text-sm">编辑</button>
                            <button className="text-blue-600 hover:underline text-sm">停止</button>
                            <button className="text-blue-600 hover:underline text-sm">连接</button>
                            <button className="text-gray-400 hover:text-gray-600 text-sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="px-3 py-8 text-center text-gray-500 text-sm">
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
    </main>
  );
}
