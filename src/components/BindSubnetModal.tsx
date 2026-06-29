'use client';

import { X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface BindSubnetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BindSubnetModal({ isOpen, onClose }: BindSubnetModalProps) {
  const [selectedSubnets, setSelectedSubnets] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // 模拟网络ACL数据
  const networkAcl = {
    id: '6fa6eefa-0cd7-41a8-98dd-adae2215c4b3',
    name: '非隔离网络',
  };

  // 模拟专有网络数据
  const vpcId = 'vpc-69a7f7dbdea24';

  // 模拟可选子网数据
  const availableSubnets = [
    { id: 'subnet-001', name: 'default', cidr: '172.16.64.0/20' },
    { id: 'subnet-002', name: 'subnet-web', cidr: '172.16.0.0/24' },
    { id: 'subnet-003', name: 'subnet-db', cidr: '172.16.1.0/24' },
    { id: 'subnet-004', name: 'subnet-app', cidr: '172.16.2.0/24' },
  ];

  if (!isOpen) return null;

  const handleSelectSubnet = (subnetId: string) => {
    if (selectedSubnets.includes(subnetId)) {
      setSelectedSubnets(selectedSubnets.filter(id => id !== subnetId));
    } else {
      setSelectedSubnets([...selectedSubnets, subnetId]);
    }
  };

  const handleSubmit = () => {
    console.log('绑定子网:', selectedSubnets);
    setSelectedSubnets([]);
    setIsDropdownOpen(false);
    onClose();
  };

  const handleClose = () => {
    setSelectedSubnets([]);
    setIsDropdownOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[600px] max-h-[90vh] overflow-hidden">
        {/* 顶部标题栏 */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">关联子网</h2>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* 表单内容 */}
        <div className="px-6 py-4 space-y-5">
          {/* 网络ACL */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              网络ACL:
            </label>
            <div className="flex-1">
              <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">
                {networkAcl.id} / {networkAcl.name}
              </div>
            </div>
          </div>
          
          {/* 专有网络 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              专有网络:
            </label>
            <div className="flex-1">
              <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">
                {vpcId}
              </div>
            </div>
          </div>
          
          {/* 选择需要关联的子网 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              <span className="text-red-500">*</span>关联子网:
            </label>
            <div className="flex-1">
              <div className="relative">
                <div 
                  className="px-3 py-2 bg-white border border-gray-300 rounded text-sm cursor-pointer flex items-center justify-between min-h-[38px] hover:border-blue-500 focus-within:border-blue-500"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <div className="flex flex-wrap gap-1 flex-1">
                    {selectedSubnets.length === 0 ? (
                      <span className="text-gray-400">请选择子网</span>
                    ) : (
                      selectedSubnets.map(id => {
                        const subnet = availableSubnets.find(s => s.id === id);
                        return (
                          <span 
                            key={id}
                            className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs border border-blue-200"
                          >
                            {subnet?.name || id}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectSubnet(id);
                              }}
                              className="ml-1 text-blue-400 hover:text-blue-600"
                            >
                              ×
                            </button>
                          </span>
                        );
                      })
                    )}
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ml-2 flex-shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
                
                {/* 下拉选项 */}
                {isDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-48 overflow-y-auto">
                    {availableSubnets.map((subnet) => (
                      <div
                        key={subnet.id}
                        className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2 ${
                          selectedSubnets.includes(subnet.id) ? 'bg-blue-50' : ''
                        }`}
                        onClick={() => handleSelectSubnet(subnet.id)}
                      >
                        <input 
                          type="checkbox" 
                          checked={selectedSubnets.includes(subnet.id)}
                          onChange={() => {}}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600"
                        />
                        <div className="flex-1">
                          <div className="text-gray-900">{subnet.name}</div>
                          <div className="text-xs text-gray-500">{subnet.id} | {subnet.cidr}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* 底部操作按钮 */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <button
            onClick={handleClose}
            className="px-4 py-2 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={selectedSubnets.length === 0}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}
