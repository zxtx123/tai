'use client';

import { X, Plus, Trash2, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface CreateRuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  direction: 'inbound' | 'outbound';
}

interface RuleItem {
  id: number;
  type: string;
  source: string;
  protocol: string;
  port: string;
  policy: string;
  priority: number;
  description: string;
}

// 带提示的表头组件
function ThWithTooltip({ label, tooltip }: { label: string; tooltip: string }) {
  const [showTooltip, setShowTooltip] = useState(false);
  
  return (
    <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">
      <div className="flex items-center gap-1 relative">
        {label}
        <div 
          className="relative"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <HelpCircle className="w-3.5 h-3.5 text-gray-400 cursor-help" />
          {showTooltip && (
            <div className="absolute left-0 top-full mt-1 z-50 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-lg whitespace-pre-wrap">
              {tooltip}
            </div>
          )}
        </div>
      </div>
    </th>
  );
}

export default function CreateRuleModal({ isOpen, onClose, direction }: CreateRuleModalProps) {
  const [rules, setRules] = useState<RuleItem[]>([
    { id: 1, type: 'IPv4', source: '', protocol: '', port: '', policy: '拒绝', priority: 1, description: '' }
  ]);

  if (!isOpen) return null;

  const protocolOptions = ['全部', 'TCP', 'UDP', 'ICMP', 'GRE'];
  const policyOptions = ['允许', '拒绝'];

  const tooltips = {
    type: '目前只支持IPV4',
    source: '源地址可以是IP地址，也可以是CIDR地址段，例如192.168.10.10或192.168.10.10/24。\n输入0.0.0.0/0或空白代表任意IP地址。\n创建自定义规则时，支持同时设置多个目标地址，一行一个。',
    port: '端口的输入格式为：N/M，N和M是范围1到65535的整数。\nN和M数值相同，代表一个端口。\nN和M数值不同时，代表一个端口范围。\n例如: 100/100表示端口100，1/100表示端口1到100。\n创建自定义规则时，支持同时设置多个端口范围，一行一个。',
    priority: '需填写整数，数值的设置范围是1～100，规则的数值越小则优先级越高。',
  };

  const addRule = () => {
    const newId = rules.length > 0 ? Math.max(...rules.map(r => r.id)) + 1 : 1;
    setRules([
      ...rules,
      { id: newId, type: 'IPv4', source: '', protocol: '', port: '', policy: '拒绝', priority: newId, description: '' }
    ]);
  };

  const removeRule = (id: number) => {
    if (rules.length > 1) {
      setRules(rules.filter(r => r.id !== id));
    }
  };

  const updateRule = (id: number, field: keyof RuleItem, value: string | number) => {
    setRules(rules.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSubmit = () => {
    console.log('新建规则:', rules);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[900px] max-h-[90vh] overflow-hidden">
        {/* 顶部标题栏 */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">新建规则</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* 内容区域 */}
        <div className="px-6 py-4">
          {/* 新增规则按钮 */}
          <div className="mb-4">
            <button 
              onClick={addRule}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              新增规则
            </button>
          </div>
          
          {/* 规则表格 */}
          <div className="border border-gray-200 rounded overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <ThWithTooltip label="类型" tooltip={tooltips.type} />
                  <ThWithTooltip 
                    label={direction === 'inbound' ? '源地址' : '目标地址'} 
                    tooltip={tooltips.source} 
                  />
                  <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">协议</th>
                  <ThWithTooltip label="端口范围" tooltip={tooltips.port} />
                  <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">策略</th>
                  <ThWithTooltip label="优先级" tooltip={tooltips.priority} />
                  <th className="px-3 py-3 text-left text-sm font-medium text-gray-700">描述</th>
                  <th className="px-3 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      操作
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule.id} className="border-b border-gray-100">
                    <td className="px-3 py-3">
                      <div className="text-sm text-gray-700 bg-gray-100 px-2 py-1.5 rounded border border-gray-200">
                        {rule.type}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="text"
                        value={rule.source}
                        onChange={(e) => updateRule(rule.id, 'source', e.target.value)}
                        placeholder="请输入"
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={rule.protocol}
                        onChange={(e) => updateRule(rule.id, 'protocol', e.target.value)}
                        className="min-w-[80px] px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        <option value="">请选择</option>
                        {protocolOptions.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="text"
                        value={rule.port}
                        onChange={(e) => updateRule(rule.id, 'port', e.target.value)}
                        placeholder="请输入"
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={rule.policy}
                        onChange={(e) => updateRule(rule.id, 'policy', e.target.value)}
                        className="min-w-[70px] px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        {policyOptions.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="number"
                        value={rule.priority}
                        onChange={(e) => updateRule(rule.id, 'priority', parseInt(e.target.value) || 1)}
                        className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="text"
                        value={rule.description}
                        onChange={(e) => updateRule(rule.id, 'description', e.target.value)}
                        placeholder="请输入"
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <button 
                        onClick={() => removeRule(rule.id)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* 底部操作按钮 */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}
