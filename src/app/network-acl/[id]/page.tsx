'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Copy, Plus, Trash2, Pencil, Check, X } from 'lucide-react';
import BindSubnetModal from '@/components/BindSubnetModal';
import ConfirmModal from '@/components/ConfirmModal';
import CreateRuleModal from '@/components/CreateRuleModal';

// 规则数据类型
interface Rule {
  id: number;
  protocolType: string;
  source?: string;
  destination?: string;
  protocol: string;
  port: string;
  policy: string;
  priority: number;
  status: string;
  description: string;
}

export default function NetworkAclDetailPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const aclId = params.id as string;
  
  const [activeTab, setActiveTab] = useState('bound');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // 根据URL参数设置初始Tab
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'inbound' || tab === 'outbound') {
      setActiveTab(tab);
    }
  }, [searchParams]);
  const [isBindModalOpen, setIsBindModalOpen] = useState(false);
  const [isUnbindModalOpen, setIsUnbindModalOpen] = useState(false);
  const [unbindSubnet, setUnbindSubnet] = useState<{ name: string; id: string } | null>(null);
  const [selectedRules, setSelectedRules] = useState<number[]>([]);
  const [isCreateRuleModalOpen, setIsCreateRuleModalOpen] = useState(false);
  
  // 编辑状态
  const [editingRuleId, setEditingRuleId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<Rule>>({});
  
  // 规则数据 - 改为state以便修改
  const [inboundRules, setInboundRules] = useState<Rule[]>([
    { id: 1, protocolType: 'IPv4', source: '0.0.0.0/0', protocol: '全部', port: '-/-', policy: '允许', priority: 1, status: '已启用', description: '允许所有入方向流量' },
    { id: 2, protocolType: 'IPv4', source: '0.0.0.0/0', protocol: 'TCP', port: '22/22', policy: '允许', priority: 2, status: '已启用', description: '允许SSH访问' },
    { id: 3, protocolType: 'IPv4', source: '0.0.0.0/0', protocol: 'TCP', port: '80/80', policy: '允许', priority: 3, status: '已启用', description: '允许HTTP访问' },
  ]);
  
  const [outboundRules, setOutboundRules] = useState<Rule[]>([
    { id: 1, protocolType: 'IPv4', destination: '0.0.0.0/0', protocol: '全部', port: '-/-', policy: '允许', priority: 1, status: '已启用', description: '允许所有出方向流量' },
  ]);
  
  // 模拟数据
  const aclDetail = {
    id: aclId,
    name: '非隔离网络',
    region: '北京',
    vpc: 'vpc-69a7f7dbdea24',
    relatedResource: {
      name: 'sbnet-bjmd-cluster',
      id: '15ce29384',
    },
    remark: '',
    createTime: '2026-03-09 11:03:07',
  };
  
  // 子网数据
  const subnetData = [
    {
      name: 'default',
      id: '0c9bd6285',
      status: '已绑定',
      cidr: '172.16.64.0/20',
    },
  ];
  
  const tabs = [
    { key: 'bound', label: '已绑定资源' },
    { key: 'inbound', label: '入方向规则' },
    { key: 'outbound', label: '出方向规则' },
  ];
  
  // 复制到剪贴板
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };
  
  // 打开解绑确认弹窗
  const handleUnbind = (subnet: { name: string; id: string }) => {
    setUnbindSubnet(subnet);
    setIsUnbindModalOpen(true);
  };
  
  // 确认解绑
  const confirmUnbind = () => {
    console.log('解绑子网:', unbindSubnet);
    setIsUnbindModalOpen(false);
    setUnbindSubnet(null);
  };
  
  // 开始编辑规则
  const startEditRule = (rule: Rule) => {
    setEditingRuleId(rule.id);
    setEditingData({
      protocol: rule.protocol,
      source: rule.source,
      destination: rule.destination,
      policy: rule.policy,
      priority: rule.priority,
      description: rule.description,
    });
  };
  
  // 取消编辑
  const cancelEdit = () => {
    setEditingRuleId(null);
    setEditingData({});
  };
  
  // 保存编辑
  const saveEdit = (ruleId: number, direction: 'inbound' | 'outbound') => {
    if (direction === 'inbound') {
      setInboundRules(rules => rules.map(r => 
        r.id === ruleId ? { ...r, ...editingData } : r
      ));
    } else {
      setOutboundRules(rules => rules.map(r => 
        r.id === ruleId ? { ...r, ...editingData } : r
      ));
    }
    setEditingRuleId(null);
    setEditingData({});
  };
  
  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 面包屑导航 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between">
        <nav className="flex items-center text-sm text-gray-500">
          <a href="/network-acl" className="text-blue-600 hover:underline">网络ACL</a>
          <span className="mx-2">&gt;</span>
          <span className="text-gray-900">{aclDetail.name}</span>
        </nav>
        <a href="#" className="text-blue-600 text-sm hover:underline">
          VPC帮助文档
        </a>
      </div>
      
      {/* 内容区域 - 左右两栏布局 */}
      <div className="p-6">
        <div className="flex gap-4">
          {/* 左侧：基本信息 */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-5">
                <button 
                  onClick={() => router.push('/network-acl')}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-gray-500" />
                </button>
                <div className="w-px h-4 bg-gray-300" />
                <h3 className="text-sm font-medium text-gray-900">基本信息</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">名称</div>
                  <div className="text-sm text-gray-900">{aclDetail.name}</div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">ID</div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-gray-900">{aclDetail.id}</span>
                    <button 
                      onClick={() => copyToClipboard(aclDetail.id, 'acl-id')}
                      className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                      title="复制"
                    >
                      <Copy className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">地域</div>
                  <div className="text-sm text-gray-900">{aclDetail.region}</div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">专有网络</div>
                  <div className="text-sm text-gray-900">{aclDetail.vpc}</div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">已关联资源</div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-900">{aclDetail.relatedResource.name}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-500">{aclDetail.relatedResource.id}</span>
                      <button 
                        onClick={() => copyToClipboard(aclDetail.relatedResource.id, 'resource-id')}
                        className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                        title="复制"
                      >
                        <Copy className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">备注</div>
                  <div className="text-sm text-gray-400">暂无</div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-20 text-sm text-gray-500 flex-shrink-0">创建时间</div>
                  <div className="text-sm text-gray-900">{aclDetail.createTime}</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧：已绑定资源 */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-gray-200">
              {/* Tab导航 */}
              <div className="border-b border-gray-200 px-5 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.key
                          ? 'text-blue-600 border-blue-600'
                          : 'text-gray-600 border-transparent hover:text-gray-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* 已绑定资源内容 */}
              {activeTab === 'bound' && (
                <div className="p-5">
                  {/* 操作按钮 */}
                  <div className="mb-4">
                    <button 
                      onClick={() => setIsBindModalOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      关联子网
                    </button>
                  </div>
                  
                  {/* 子网表格 */}
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">子网名称/ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">目标网段</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subnetData.map((subnet) => (
                        <tr key={subnet.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <a href="/subnet" className="text-sm text-blue-600 hover:underline">{subnet.name}</a>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-gray-500">{subnet.id}</span>
                              <button 
                                onClick={() => copyToClipboard(subnet.id, `subnet-${subnet.id}`)}
                                className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                                title="复制"
                              >
                                <Copy className="w-3 h-3 text-gray-400" />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                              {subnet.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-700">{subnet.cidr}</span>
                          </td>
                          <td className="px-4 py-3">
                            <button 
                              onClick={() => handleUnbind({ name: subnet.name, id: subnet.id })}
                              className="text-sm text-blue-600 hover:underline"
                            >
                              解绑
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {/* 分页 */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      第 1 / 1 页 共 1 条记录
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-abled text-sm">{'<'}</button>
                      <span className="px-3 py-0.5 border border-blue-600 rounded text-blue-600 text-sm">1</span>
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed text-sm">{'>'}</button>
                      <select className="h-7 px-2 border border-gray-300 rounded text-sm bg-white ml-2">
                        <option>50 条/页</option>
                        <option>100 条/页</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
              
              {/* 入方向规则内容 */}
              {activeTab === 'inbound' && (
                <div className="p-5">
                  {/* 操作按钮 */}
                  <div className="flex items-center gap-3 mb-4">
                    <button 
                      onClick={() => setIsCreateRuleModalOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      新建规则
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blue-600 text-blue-600 text-sm rounded hover:bg-blue-50 transition-colors">
                      <Trash2 className="w-4 h-4" />
                      删除
                    </button>
                  </div>
                  
                  {/* 规则表格 */}
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="w-12 px-4 py-3 text-left">
                          <input 
                            type="checkbox" 
                            checked={selectedRules.length === inboundRules.length}
                            onChange={() => {
                              if (selectedRules.length === inboundRules.length) {
                                setSelectedRules([]);
                              } else {
                                setSelectedRules(inboundRules.map(r => r.id));
                              }
                            }}
                            className="w-4 h-4 rounded border-gray-300"
                          />
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">协议类型</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">源地址</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">协议</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">端口范围</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">策略</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">优先级</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">描述</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inboundRules.map((rule) => {
                        const isEditing = editingRuleId === rule.id;
                        return (
                          <tr key={rule.id} className={`border-b border-gray-100 transition-colors ${isEditing ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                            <td className="px-4 py-3">
                              <input 
                                type="checkbox" 
                                checked={selectedRules.includes(rule.id)}
                                onChange={() => {
                                  if (selectedRules.includes(rule.id)) {
                                    setSelectedRules(selectedRules.filter(id => id !== rule.id));
                                  } else {
                                    setSelectedRules([...selectedRules, rule.id]);
                                  }
                                }}
                                className="w-4 h-4 rounded border-gray-300"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-700">{rule.protocolType}</span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editingData.source || ''}
                                  onChange={(e) => setEditingData({ ...editingData, source: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-700">{rule.source}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <select
                                  value={editingData.protocol || ''}
                                  onChange={(e) => setEditingData({ ...editingData, protocol: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                                >
                                  <option value="全部">全部</option>
                                  <option value="TCP">TCP</option>
                                  <option value="UDP">UDP</option>
                                  <option value="ICMP">ICMP</option>
                                  <option value="GRE">GRE</option>
                                </select>
                              ) : (
                                <span className="text-sm text-gray-700">{rule.protocol}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-700">{rule.port}</span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <select
                                  value={editingData.policy || ''}
                                  onChange={(e) => setEditingData({ ...editingData, policy: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                                >
                                  <option value="允许">允许</option>
                                  <option value="拒绝">拒绝</option>
                                </select>
                              ) : (
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                  rule.policy === '允许' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-red-100 text-red-700'
                                }`}>
                                  {rule.policy}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="number"
                                  value={editingData.priority || ''}
                                  onChange={(e) => setEditingData({ ...editingData, priority: parseInt(e.target.value) || 1 })}
                                  className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-700">{rule.priority}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                                {rule.status}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editingData.description || ''}
                                  onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-500">{rule.description}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <div className="flex items-center gap-1">
                                  <button 
                                    onClick={() => saveEdit(rule.id, 'inbound')}
                                    className="p-1 hover:bg-green-100 rounded transition-colors"
                                    title="保存"
                                  >
                                    <Check className="w-4 h-4 text-green-600" />
                                  </button>
                                  <button 
                                    onClick={cancelEdit}
                                    className="p-1 hover:bg-red-100 rounded transition-colors"
                                    title="取消"
                                  >
                                    <X className="w-4 h-4 text-red-600" />
                                  </button>
                                </div>
                              ) : (
                                <button 
                                  onClick={() => startEditRule(rule)}
                                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                                >
                                  <Pencil className="w-4 h-4 text-gray-500" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  
                  {/* 分页 */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      第 1 / 1 页 共 {inboundRules.length} 条记录
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed text-sm">{'<'}</button>
                      <span className="px-3 py-0.5 border border-blue-600 rounded text-blue-600 text-sm">1</span>
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed text-sm">{'>'}</button>
                      <select className="h-7 px-2 border border-gray-300 rounded text-sm bg-white ml-2">
                        <option>50 条/页</option>
                        <option>100 条/页</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
              
              {/* 出方向规则内容 */}
              {activeTab === 'outbound' && (
                <div className="p-5">
                  {/* 操作按钮 */}
                  <div className="flex items-center gap-3 mb-4">
                    <button 
                      onClick={() => setIsCreateRuleModalOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      新建规则
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blue-600 text-blue-600 text-sm rounded hover:bg-blue-50 transition-colors">
                      <Trash2 className="w-4 h-4" />
                      删除
                    </button>
                  </div>
                  
                  {/* 规则表格 */}
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="w-12 px-4 py-3 text-left">
                          <input 
                            type="checkbox" 
                            checked={selectedRules.length === outboundRules.length}
                            onChange={() => {
                              if (selectedRules.length === outboundRules.length) {
                                setSelectedRules([]);
                              } else {
                                setSelectedRules(outboundRules.map(r => r.id));
                              }
                            }}
                            className="w-4 h-4 rounded border-gray-300"
                          />
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">协议类型</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">目标地址</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">协议</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">端口范围</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">策略</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">优先级</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">描述</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outboundRules.map((rule) => {
                        const isEditing = editingRuleId === rule.id;
                        return (
                          <tr key={rule.id} className={`border-b border-gray-100 transition-colors ${isEditing ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                            <td className="px-4 py-3">
                              <input 
                                type="checkbox" 
                                checked={selectedRules.includes(rule.id)}
                                onChange={() => {
                                  if (selectedRules.includes(rule.id)) {
                                    setSelectedRules(selectedRules.filter(id => id !== rule.id));
                                  } else {
                                    setSelectedRules([...selectedRules, rule.id]);
                                  }
                                }}
                                className="w-4 h-4 rounded border-gray-300"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-700">{rule.protocolType}</span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editingData.destination || ''}
                                  onChange={(e) => setEditingData({ ...editingData, destination: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-700">{rule.destination}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <select
                                  value={editingData.protocol || ''}
                                  onChange={(e) => setEditingData({ ...editingData, protocol: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                                >
                                  <option value="全部">全部</option>
                                  <option value="TCP">TCP</option>
                                  <option value="UDP">UDP</option>
                                  <option value="ICMP">ICMP</option>
                                  <option value="GRE">GRE</option>
                                </select>
                              ) : (
                                <span className="text-sm text-gray-700">{rule.protocol}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-700">{rule.port}</span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <select
                                  value={editingData.policy || ''}
                                  onChange={(e) => setEditingData({ ...editingData, policy: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                                >
                                  <option value="允许">允许</option>
                                  <option value="拒绝">拒绝</option>
                                </select>
                              ) : (
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                  rule.policy === '允许' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-red-100 text-red-700'
                                }`}>
                                  {rule.policy}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="number"
                                  value={editingData.priority || ''}
                                  onChange={(e) => setEditingData({ ...editingData, priority: parseInt(e.target.value) || 1 })}
                                  className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-700">{rule.priority}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                                {rule.status}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editingData.description || ''}
                                  onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                                />
                              ) : (
                                <span className="text-sm text-gray-500">{rule.description}</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {isEditing ? (
                                <div className="flex items-center gap-1">
                                  <button 
                                    onClick={() => saveEdit(rule.id, 'outbound')}
                                    className="p-1 hover:bg-green-100 rounded transition-colors"
                                    title="保存"
                                  >
                                    <Check className="w-4 h-4 text-green-600" />
                                  </button>
                                  <button 
                                    onClick={cancelEdit}
                                    className="p-1 hover:bg-red-100 rounded transition-colors"
                                    title="取消"
                                  >
                                    <X className="w-4 h-4 text-red-600" />
                                  </button>
                                </div>
                              ) : (
                                <button 
                                  onClick={() => startEditRule(rule)}
                                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                                >
                                  <Pencil className="w-4 h-4 text-gray-500" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  
                  {/* 分页 */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      第 1 / 1 页 共 {outboundRules.length} 条记录
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed text-sm">{'<'}</button>
                      <span className="px-3 py-0.5 border border-blue-600 rounded text-blue-600 text-sm">1</span>
                      <button className="px-2 py-0.5 border border-gray-300 rounded text-gray-400 cursor-not-allowed text-sm">{'>'}</button>
                      <select className="h-7 px-2 border border-gray-300 rounded text-sm bg-white ml-2">
                        <option>50 条/页</option>
                        <option>100 条/页</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* 关联子网弹窗 */}
      <BindSubnetModal 
        isOpen={isBindModalOpen} 
        onClose={() => setIsBindModalOpen(false)} 
      />
      
      {/* 解绑确认弹窗 */}
      <ConfirmModal
        isOpen={isUnbindModalOpen}
        title="解绑"
        message="解绑后不可恢复，确认解绑吗？"
        confirmText="确定"
        cancelText="取消"
        onConfirm={confirmUnbind}
        onCancel={() => {
          setIsUnbindModalOpen(false);
          setUnbindSubnet(null);
        }}
      />
      
      {/* 新建规则弹窗 */}
      <CreateRuleModal
        isOpen={isCreateRuleModalOpen}
        onClose={() => setIsCreateRuleModalOpen(false)}
        direction={activeTab === 'inbound' ? 'inbound' : 'outbound'}
      />
    </main>
  );
}
