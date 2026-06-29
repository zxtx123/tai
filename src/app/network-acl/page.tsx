'use client';

import { useState, useRef, useEffect } from 'react';
import { MapPin, Plus, Trash2, Search, RefreshCw, Grid, Pencil, ArrowUpDown, ArrowDownCircle, ArrowUpCircle, Check, X, Copy } from 'lucide-react';
import CreateAclModal from '@/components/CreateAclModal';
import ConfirmModal from '@/components/ConfirmModal';
import { useRouter } from 'next/navigation';

// ACL数据类型
interface AclItem {
  id: string;
  name: string;
  remark: string;
  region: string;
  vpc: string;
  relatedResources: string[];
  createTime: string;
}

// 右键菜单项类型
interface ContextMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
}

export default function NetworkAclPage() {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'none'>('none');
  
  // 数据列表 - 改为state以便修改
  const [aclList, setAclList] = useState<AclItem[]>([
    {
      id: '2485e010d',
      name: '非隔离网络',
      remark: '',
      region: '北京',
      vpc: 'vpc-69a7f7dbdea24',
      relatedResources: ['关联子网'],
      createTime: '2026-03-09 11:03:07',
    },
    {
      id: '1187d010e',
      name: '测试ACL',
      remark: '',
      region: '北京',
      vpc: 'vpc-35a7d7dbjse38',
      relatedResources: ['subnet-69a7f8026c849', 'subnet-69a7f8334d89a'],
      createTime: '2026-03-11 12:03:07',
    },
  ]);
  
  // 备注编辑状态
  const [editingRemarkId, setEditingRemarkId] = useState<string | null>(null);
  const [editingRemarkValue, setEditingRemarkValue] = useState('');
  
  // 右键菜单状态
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    itemId: string | null;
  }>({
    visible: false,
    x: 0,
    y: 0,
    itemId: null,
  });
  
  // 删除确认弹窗状态
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState<{ id: string; name: string } | null>(null);
  
  // 复制状态
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const contextMenuRef = useRef<HTMLDivElement>(null);
  
  // 复制到剪贴板
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // 点击外部关闭右键菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(event.target as Node)) {
        setContextMenu(prev => ({ ...prev, visible: false }));
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSort = () => {
    if (sortOrder === 'none') {
      setSortOrder('asc');
    } else if (sortOrder === 'asc') {
      setSortOrder('desc');
    } else {
      setSortOrder('none');
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(aclList.map(item => item.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
      setSelectAll(false);
    } else {
      setSelectedItems([...selectedItems, id]);
      if (selectedItems.length + 1 === aclList.length) {
        setSelectAll(true);
      }
    }
  };
  
  // 开始编辑备注
  const startEditRemark = (id: string, currentRemark: string) => {
    setEditingRemarkId(id);
    setEditingRemarkValue(currentRemark);
  };
  
  // 取消编辑备注
  const cancelEditRemark = () => {
    setEditingRemarkId(null);
    setEditingRemarkValue('');
  };
  
  // 保存备注
  const saveRemark = (id: string) => {
    // 校验字符长度
    if (editingRemarkValue.length > 64) {
      return;
    }
    setAclList(list => list.map(item => 
      item.id === id ? { ...item, remark: editingRemarkValue } : item
    ));
    setEditingRemarkId(null);
    setEditingRemarkValue('');
  };
  
  // 处理右键菜单
  const handleContextMenu = (e: React.MouseEvent, itemId: string) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      itemId,
    });
  };
  
  // 关闭右键菜单
  const closeContextMenu = () => {
    setContextMenu(prev => ({ ...prev, visible: false }));
  };
  
  // 右键菜单操作
  const handleSetInboundRule = () => {
    if (contextMenu.itemId) {
      router.push(`/network-acl/${contextMenu.itemId}?tab=inbound`);
    }
    closeContextMenu();
  };
  
  const handleSetOutboundRule = () => {
    if (contextMenu.itemId) {
      router.push(`/network-acl/${contextMenu.itemId}?tab=outbound`);
    }
    closeContextMenu();
  };
  
  const handleDelete = () => {
    if (contextMenu.itemId) {
      const item = aclList.find(acl => acl.id === contextMenu.itemId);
      if (item) {
        setDeleteItem({ id: item.id, name: item.name });
        setIsDeleteModalOpen(true);
      }
    }
    closeContextMenu();
  };
  
  // 确认删除
  const confirmDelete = () => {
    console.log('删除ACL:', deleteItem);
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-gray-900 text-sm font-medium">网络ACL</span>
          {/* 地域选择器 */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded border border-gray-200 text-sm cursor-pointer">
            <MapPin className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-gray-700">北京</span>
            <span className="text-gray-400 text-xs">▼</span>
          </div>
        </div>
        
        <a href="#" className="text-blue-600 text-sm hover:underline">
          VPC帮助文档
        </a>
      </div>
      
      <div className="p-6">
        {/* 操作栏 */}
        <div className="bg-white rounded-lg border border-gray-200 mb-4 p-4">
          <div className="flex items-center justify-between">
            {/* 左侧按钮 */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                新建
              </button>
              <button className="flex items-center gap-1.5 px-4 py-1.5 bg-white border border-blue-600 text-blue-600 text-sm rounded hover:bg-blue-50 transition-colors">
                <Trash2 className="w-4 h-4" />
                删除
              </button>
            </div>
            
            {/* 右侧搜索 */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded text-sm min-w-[220px]">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="输入专有网络ID或子网ID" 
                  className="outline-none text-gray-700 placeholder-gray-400 flex-1 min-w-0"
                />
              </div>
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <RefreshCw className="w-4 h-4 text-gray-500" />
              </button>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Grid className="w-4 h-4" />
                <span>8/10</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 数据表格 */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="w-12 px-4 py-3 text-left">
                  <input 
                    type="checkbox" 
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  <div className="flex items-center gap-1">
                    <span>名称/ID</span>
                    <button 
                      onClick={handleSort}
                      className="p-0.5 hover:bg-gray-200 rounded transition-colors"
                    >
                      <ArrowUpDown className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">备注</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">地域</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">专有网络</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">已关联资源</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">创建时间</th>
              </tr>
            </thead>
            <tbody>
              {aclList.map((item) => {
                const isEditingRemark = editingRemarkId === item.id;
                return (
                <tr 
                  key={item.id} 
                  className={`border-b border-gray-100 transition-colors cursor-context-menu ${isEditingRemark ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                  onContextMenu={(e) => handleContextMenu(e, item.id)}
                >
                  <td className="px-4 py-3">
                    <input 
                      type="checkbox" 
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <a href={`/network-acl/${item.id}`} className="text-sm text-blue-600 hover:underline">{item.name}</a>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-500">{item.id}</span>
                      <button 
                        onClick={() => copyToClipboard(item.id, `acl-${item.id}`)}
                        className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                        title="复制"
                      >
                        <Copy className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {isEditingRemark ? (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editingRemarkValue}
                            onChange={(e) => setEditingRemarkValue(e.target.value)}
                            placeholder="请输入备注"
                            className={`flex-1 px-2 py-1 text-sm border rounded focus:outline-none min-w-[100px] ${
                              editingRemarkValue.length > 64 
                                ? 'border-red-500 focus:border-red-500' 
                                : 'border-gray-300 focus:border-blue-500'
                            }`}
                            autoFocus
                          />
                          <button 
                            onClick={() => saveRemark(item.id)}
                            className="p-1 hover:bg-green-100 rounded transition-colors"
                            title="保存"
                          >
                            <Check className="w-4 h-4 text-green-600" />
                          </button>
                          <button 
                            onClick={cancelEditRemark}
                            className="p-1 hover:bg-red-100 rounded transition-colors"
                            title="取消"
                          >
                            <X className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className={editingRemarkValue.length > 64 ? 'text-red-500' : 'text-gray-400'}>
                            {editingRemarkValue.length > 64 && '最多可输入64个字符'}
                          </span>
                          <span className={editingRemarkValue.length > 64 ? 'text-red-500' : 'text-gray-400'}>
                            {editingRemarkValue.length}/64
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-700">{item.remark || '暂无'}</span>
                        <button 
                          onClick={() => startEditRemark(item.id, item.remark)}
                          className="p-0.5 hover:bg-gray-100 rounded"
                        >
                          <Pencil className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.region}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.vpc}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      {item.relatedResources.map((resource, idx) => {
                        // 判断是"关联子网"按钮还是具体的子网ID
                        const isBindButton = resource === '关联子网';
                        const href = isBindButton 
                          ? `/network-acl/${item.id}?tab=bound` 
                          : '/subnet';
                        return (
                          <a key={idx} href={href} className="text-sm text-blue-600 hover:underline">{resource}</a>
                        );
                      })}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.createTime}</span>
                  </td>
                </tr>
                );
              })}
              {/* 空白占位行 */}
              {[...Array(7)].map((_, index) => (
                <tr key={`empty-${index}`} className="border-b border-gray-100 h-12">
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* 底部信息和分页 */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-500">
            <span className="text-red-500">*</span>
            <span>提示: 可通过在各个资源上点击「右键」来进行常用操作</span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-700">
            <span>第 1 / 1 页 共 22 条记录</span>
            <div className="flex items-center gap-1">
              <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed">{'<'}</button>
              <input 
                type="text" 
                value="1" 
                className="w-10 h-7 text-center border border-gray-300 rounded text-sm"
                readOnly
              />
              <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed">{'>'}</button>
            </div>
            <select className="h-7 px-2 border border-gray-300 rounded text-sm bg-white">
              <option>50 条/页</option>
              <option>100 条/页</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* 创建弹窗 */}
      <CreateAclModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />
      
      {/* 右键菜单 */}
      {contextMenu.visible && (
        <div
          ref={contextMenuRef}
          className="fixed z-50 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[160px]"
          style={{
            left: contextMenu.x,
            top: contextMenu.y,
          }}
        >
          <button
            onClick={handleSetInboundRule}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
          >
            <ArrowDownCircle className="w-4 h-4 text-gray-400" />
            设置入方向规则
          </button>
          <button
            onClick={handleSetOutboundRule}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
          >
            <ArrowUpCircle className="w-4 h-4 text-gray-400" />
            设置出方向规则
          </button>
          <button
            onClick={handleDelete}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            删除
          </button>
        </div>
      )}
      
      {/* 删除确认弹窗 */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="删除"
        message={`删除后不可恢复，确认删除${deleteItem?.name || ''}吗？`}
        confirmText="确定"
        cancelText="取消"
        onConfirm={confirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setDeleteItem(null);
        }}
      />
    </main>
  );
}
