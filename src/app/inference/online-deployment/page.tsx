"use client";

import { useState } from "react";
import { 
  Info, 
  X, 
  Search, 
  Plus, 
  ChevronRight, 
  ChevronLeft, 
  RefreshCw,
  MoreHorizontal,
  Loader2,
  CheckCircle,
  Trash2,
  Minus,
} from "lucide-react";
import Link from "next/link";

// 服务状态类型
type ServiceStatus = "running" | "deploying" | "not_enabled";

// 服务列表数据
const serviceList = [
  {
    id: 1,
    name: "autotest-1773830931619",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "pub-zzdt",
    deployTime: "2026-03-18 18:52:50",
    creator: "许开鑫",
  },
  {
    id: 2,
    name: "testljj-dist-copy",
    gatewayAddress: "-",
    version: "v1.0",
    status: "deploying" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "lycc",
    deployTime: "2026-03-18 14:23:23",
    creator: "史勇喆",
  },
  {
    id: 3,
    name: "autotest-1773724950011",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "pub-zzdt",
    deployTime: "2026-03-17 13:26:07",
    creator: "许开鑫",
  },
  {
    id: 4,
    name: "autotest-1773651660386",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "pub-zzdt",
    deployTime: "2026-03-16 17:04:40",
    creator: "许开鑫",
  },
  {
    id: 5,
    name: "testljj-dist",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "lycc",
    deployTime: "2026-03-13 11:19:54",
    creator: "李晶晶",
  },
  {
    id: 6,
    name: "autotest-1773369509102",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "pub-zzdt",
    deployTime: "2026-03-13 10:42:19",
    creator: "许开鑫",
  },
  {
    id: 7,
    name: "soft-roce",
    gatewayAddress: "-",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "bjwdt",
    deployTime: "2026-02-24 15:35:08",
    creator: "王绪旭",
  },
  {
    id: 8,
    name: "fdb-3fs",
    gatewayAddress: "-",
    version: "v1.1",
    status: "running" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "bjwdt",
    deployTime: "2026-02-06 09:28:03",
    creator: "王绪旭",
  },
  {
    id: 9,
    name: "clickhouse-3fs",
    gatewayAddress: "-",
    version: "v1.2",
    status: "running" as ServiceStatus,
    serviceAddress: "未开启负载均衡",
    port: "未配置负载均衡端口",
    dataCenter: "bjwdt",
    deployTime: "2026-02-06 09:27:21",
    creator: "王绪旭",
  },
  {
    id: 10,
    name: "glm4.7-ops-copy-copy",
    gatewayAddress: "10.236.166.39",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "8000 : 8000",
    port: "bjwdt",
    dataCenter: "bjwdt",
    deployTime: "2026-02-03 16:11:45",
    creator: "荆国栋",
  },
  {
    id: 11,
    name: "glm4.7-ops-copy",
    gatewayAddress: "10.236.166.39",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "8000 : 8000",
    port: "bjwdt",
    dataCenter: "bjwdt",
    deployTime: "2026-02-03 16:01:07",
    creator: "荆国栋",
  },
  {
    id: 12,
    name: "glm4.7-ops",
    gatewayAddress: "10.236.166.39",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "8000 : 8000",
    port: "bjwdt",
    dataCenter: "bjwdt",
    deployTime: "2026-02-03 15:55:12",
    creator: "荆国栋",
  },
  {
    id: 13,
    name: "glm47-flash-test-copy",
    gatewayAddress: "10.236.166.39",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "8000 : 8000",
    port: "bjwdt",
    dataCenter: "bjwdt",
    deployTime: "2026-02-03 15:23:39",
    creator: "荆国栋",
  },
  {
    id: 14,
    name: "glm47-flash-test",
    gatewayAddress: "10.236.166.39",
    version: "v1.0",
    status: "not_enabled" as ServiceStatus,
    serviceAddress: "8000 : 8000",
    port: "bjwdt",
    dataCenter: "bjwdt",
    deployTime: "2026-02-03 14:59:37",
    creator: "荆国栋",
  },
];

// 状态选项
const statusOptions = [
  { value: "", label: "请选择状态" },
  { value: "running", label: "运行中" },
  { value: "deploying", label: "部署中" },
  { value: "not_enabled", label: "未开启负载均衡" },
];

// 渲染服务状态
const renderStatus = (status: ServiceStatus) => {
  switch (status) {
    case "running":
      return (
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-sm text-gray-700">运行中</span>
        </div>
      );
    case "deploying":
      return (
        <div className="flex items-center gap-1.5">
          <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
          <span className="text-sm text-gray-700">部署中</span>
        </div>
      );
    case "not_enabled":
    default:
      return (
        <span className="text-sm text-gray-500">未开启负载均衡</span>
      );
  }
};

export default function OnlineDeploymentPage() {
  const [showTip, setShowTip] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [searchAddress, setSearchAddress] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchCreator, setSearchCreator] = useState("");
  
  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState("1");
  
  // 选择状态
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  
  // 定时扩缩弹窗状态
  const [isCronModalOpen, setIsCronModalOpen] = useState(false);
  const [cronEnabled, setCronEnabled] = useState(false);
  const [clusterDropdownId, setClusterDropdownId] = useState<number | null>(null);
  const [cronTasks, setCronTasks] = useState([
    { id: 1, cluster: [] as string[], name: "", replicas: 1, cron: "" },
  ]);

  const addCronTask = () => {
    setCronTasks([...cronTasks, { id: Date.now(), cluster: [] as string[], name: "", replicas: 1, cron: "" }]);
  };

  const removeCronTask = (id: number) => {
    if (cronTasks.length <= 1) return;
    setCronTasks(cronTasks.filter((t) => t.id !== id));
  };

  const updateCronTask = (id: number, field: string, value: string | number | string[]) => {
    setCronTasks(cronTasks.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };
  
  // 模拟总数据量
  const totalCount = 1084;
  const totalPages = Math.ceil(totalCount / pageSize);

  // 筛选服务
  const filteredServices = serviceList.filter((service) => {
    const matchStatus = !selectedStatus || service.status === selectedStatus;
    const matchAddress = !searchAddress || service.gatewayAddress.includes(searchAddress);
    const matchName = !searchName || service.name.toLowerCase().includes(searchName.toLowerCase());
    const matchCreator = !searchCreator || service.creator.includes(searchCreator);
    return matchStatus && matchAddress && matchName && matchCreator;
  });

  // 全选/取消全选
  const handleSelectAll = () => {
    if (selectedIds.length === filteredServices.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredServices.map(s => s.id));
    }
  };

  // 选择单个
  const handleSelectOne = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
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
    <>
    <main className="ml-[248px] pt-14 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-gray-500">
          <span>推理部署</span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">在线部署</span>
        </div>
        <a href="#" className="text-blue-600 text-sm hover:underline">TAI 帮助文档</a>
      </div>

      <div className="p-6 flex-1 flex flex-col overflow-hidden">
        {/* 功能说明栏 */}
        {showTip && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4 flex items-start gap-3 flex-shrink-0">
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 flex-1">
              在线部署服务支持模型的在线推理服务，提供高可用、低延迟的模型调用能力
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
            <div className="flex items-center gap-3">
              <Link href="/inference/online-deployment/new">
                <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1">
                  <Plus className="w-4 h-4" />
                  新建
                </button>
              </Link>
              <button 
                className={`px-4 py-2 text-sm rounded transition-colors ${
                  selectedIds.length > 0 
                    ? "border border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400" 
                    : "border border-gray-200 text-gray-300 cursor-not-allowed"
                }`}
                disabled={selectedIds.length === 0}
              >
                删除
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
              <div className="relative">
                <input
                  type="text"
                  placeholder="输入服务地址"
                  value={searchAddress}
                  onChange={(e) => setSearchAddress(e.target.value)}
                  className="h-8 w-40 px-3 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入服务名称"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="h-8 w-44 px-3 pr-8 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
                {searchName && (
                  <button 
                    onClick={() => setSearchName("")} 
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500">
                  <Search className="w-4 h-4" />
                </button>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入创建人"
                  value={searchCreator}
                  onChange={(e) => setSearchCreator(e.target.value)}
                  className="h-8 w-40 px-3 pr-8 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-400"
                />
                {searchCreator && (
                  <button
                    onClick={() => setSearchCreator("")}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500">
                  <Search className="w-4 h-4" />
                </button>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 服务列表 - flex-1 撑满剩余空间 */}
          <div className="border border-gray-200 rounded overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-3 text-left w-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.length === filteredServices.length && filteredServices.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                    </th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700 w-12">序号</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">服务名称</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">网关地址</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">线上版本</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">服务状态</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">服务地址</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">端口</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">机房</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">部署时间</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">创建人</th>
                    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredServices.length > 0 ? (
                    filteredServices.map((service, index) => (
                      <tr key={service.id} className="hover:bg-gray-50 border-b border-gray-200">
                        <td className="px-3 py-3">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(service.id)}
                            onChange={() => handleSelectOne(service.id)}
                            className="w-4 h-4 rounded border-gray-300"
                          />
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-500">{index + 1}</td>
                        <td className="px-3 py-3 text-sm text-blue-600 font-medium">{service.name}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{service.gatewayAddress}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{service.version}</td>
                        <td className="px-3 py-3">{renderStatus(service.status)}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{service.serviceAddress}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{service.port}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{service.dataCenter}</td>
                        <td className="px-3 py-3 text-sm text-gray-500">{service.deployTime}</td>
                        <td className="px-3 py-3 text-sm text-gray-700">{service.creator}</td>
                        <td className="px-3 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:underline text-sm">编辑</button>
                            <button className="text-blue-600 hover:underline text-sm">复制</button>
                            <button className="text-blue-600 hover:underline text-sm">修改副本</button>
                            <div className="relative group">
                              <button className="text-gray-400 hover:text-gray-600 text-sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-lg py-1 z-10 hidden group-hover:block min-w-[120px]">
                                <button onClick={() => setIsCronModalOpen(true)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 whitespace-nowrap">定时扩缩</button>
                              </div>
                            </div>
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
    </main>

    {/* 定时扩缩弹窗 */}
    {isCronModalOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsCronModalOpen(false)} />
        <div className="relative bg-white rounded-lg shadow-xl w-[680px] max-h-[80vh] flex flex-col">
          {/* 头部 */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">定时扩缩</h3>
            <button onClick={() => setIsCronModalOpen(false)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 内容 */}
          <div className="px-6 py-4 overflow-y-auto flex-1">
            {/* 定时扩缩开关 */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-gray-700">启用定时扩缩</span>
              <button
                onClick={() => setCronEnabled(!cronEnabled)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${cronEnabled ? "bg-blue-500" : "bg-gray-300"}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${cronEnabled ? "translate-x-4" : "translate-x-0.5"}`}
                />
              </button>
            </div>

            {cronEnabled && (
            <div className="bg-gray-50 rounded-lg p-4">
              {/* 标题与添加按钮 */}
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-base font-semibold text-gray-900">定时任务列表</h4>
                <button
                  onClick={addCronTask}
                  className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                >
                  <Plus className="w-4 h-4" />
                  添加任务
                </button>
              </div>

              {/* 说明文本 */}
              <p className="text-sm text-gray-500 mb-1">可配置多个定时任务，系统会根据 cron 表达式在指定时间调整目标副本数</p>
              <p className="text-sm text-gray-600">
                <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5 align-middle" />
                Cron表达式填写说明: 按&ldquo;分钟 小时 日 月 星期&rdquo;顺序填写, 例如&ldquo;0 0 * * *&rdquo;表示每天00:00执行
              </p>

              {/* 任务卡片列表 */}
              <div className="mt-4 space-y-3">
                {cronTasks.map((task, index) => (
                  <div key={task.id} className="bg-white rounded-lg border border-gray-200 p-4">
                    {/* 卡片头部 */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-gray-900">任务{index + 1}</span>
                      <button
                        onClick={() => removeCronTask(task.id)}
                        className={`flex items-center gap-1 text-sm ${cronTasks.length <= 1 ? "text-gray-300 cursor-not-allowed" : "text-red-500 hover:text-red-600"}`}
                        disabled={cronTasks.length <= 1}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        删除
                      </button>
                    </div>

                    {/* 集群 */}
                    <div className="mb-3">
                      <label className="block text-sm text-gray-700 mb-1">
                        <span className="text-red-500">*</span> 集群:
                      </label>
                      <div className="border border-gray-300 rounded bg-white min-h-[36px] p-1.5 flex flex-wrap items-center gap-1.5 cursor-text focus-within:ring-1 focus-within:ring-blue-400 focus-within:border-blue-400" onClick={() => { const input = document.getElementById(`cluster-input-${task.id}`); input?.focus(); }}>
                        {task.cluster.map((clusterValue: string) => {
                          const clusterOptions = [
                            { value: "cluster-gpu-01", label: "GPU集群-01" },
                            { value: "cluster-gpu-02", label: "GPU集群-02" },
                            { value: "cluster-cpu-01", label: "CPU集群-01" },
                            { value: "cluster-ai-01", label: "AI算力集群-01" },
                          ];
                          const opt = clusterOptions.find(o => o.value === clusterValue);
                          return (
                            <span key={clusterValue} className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-sm">
                              {opt?.label || clusterValue}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateCronTask(task.id, "cluster", task.cluster.filter((c: string) => c !== clusterValue));
                                }}
                                className="text-emerald-400 hover:text-emerald-600 leading-none"
                              >
                                ×
                              </button>
                            </span>
                          );
                        })}
                        <input
                          id={`cluster-input-${task.id}`}
                          type="text"
                          placeholder={task.cluster.length === 0 ? "请选择集群" : ""}
                          className="flex-1 min-w-[80px] border-none outline-none text-sm bg-transparent py-0.5"
                          onFocus={() => setClusterDropdownId(task.id)}
                          onBlur={() => setTimeout(() => setClusterDropdownId(null), 150)}
                          onKeyDown={(e) => {
                            if (e.key === "Backspace" && e.currentTarget.value === "" && task.cluster.length > 0) {
                              updateCronTask(task.id, "cluster", task.cluster.slice(0, -1));
                            }
                          }}
                        />
                      </div>
                      {/* 下拉选项 */}
                      <div className="relative">
                        {clusterDropdownId === task.id && (
                        <div className="absolute top-0 left-0 right-0 z-10 mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-y-auto">
                          {[
                            { value: "cluster-gpu-01", label: "GPU集群-01" },
                            { value: "cluster-gpu-02", label: "GPU集群-02" },
                            { value: "cluster-cpu-01", label: "CPU集群-01" },
                            { value: "cluster-ai-01", label: "AI算力集群-01" },
                          ]
                            .filter(opt => !task.cluster.includes(opt.value))
                            .map((opt) => (
                              <button
                                key={opt.value}
                                type="button"
                                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                                onClick={() => {
                                  updateCronTask(task.id, "cluster", [...task.cluster, opt.value]);
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                        </div>
                        )}
                      </div>
                    </div>

                    {/* 第一行：任务名称 + 目标副本数 */}
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          <span className="text-red-500">*</span> 任务名称:
                        </label>
                        <input
                          type="text"
                          value={task.name}
                          onChange={(e) => updateCronTask(task.id, "name", e.target.value)}
                          placeholder="请输入任务名称"
                          className="w-full h-8 px-3 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          <span className="text-red-500">*</span> 目标副本数:
                        </label>
                        <div className="flex items-center">
                          <button
                            onClick={() => updateCronTask(task.id, "replicas", Math.max(0, task.replicas - 1))}
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l bg-gray-50 hover:bg-gray-100"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            value={task.replicas}
                            onChange={(e) => {
                              const v = parseInt(e.target.value) || 0;
                              updateCronTask(task.id, "replicas", Math.min(50, Math.max(0, v)));
                            }}
                            className="w-14 h-8 text-center text-sm border-y border-gray-300 focus:outline-none focus:border-blue-400"
                          />
                          <button
                            onClick={() => updateCronTask(task.id, "replicas", Math.min(50, task.replicas + 1))}
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r bg-gray-50 hover:bg-gray-100"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">范围: 0-50</p>
                      </div>
                    </div>

                    {/* 第二行：Cron表达式 */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">
                        <span className="text-red-500">*</span> Cron表达式:
                      </label>
                      <input
                        type="text"
                        value={task.cron}
                        onChange={(e) => updateCronTask(task.id, "cron", e.target.value)}
                        placeholder="请输入 cron 表达式, 如: 0 0 * * *"
                        className="w-full h-8 px-3 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>

          {/* 底部按钮 */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
            <button
              onClick={() => setIsCronModalOpen(false)}
              className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
            >
              取消
            </button>
            <button
              onClick={() => setIsCronModalOpen(false)}
              className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
            >
              确定
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
