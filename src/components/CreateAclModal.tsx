'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

interface CreateAclModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateAclModal({ isOpen, onClose }: CreateAclModalProps) {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('北京');
  const [vpc, setVpc] = useState('');

  if (!isOpen) return null;

  const regions = ['北京', '洛阳', '上海', '郑州'];
  const vpcOptions = ['vpc-69a7f7dbdea24', 'vpc-default-001'];

  const handleSubmit = () => {
    // 提交逻辑
    console.log({ name, region, vpc });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[600px] max-h-[90vh] overflow-hidden">
        {/* 顶部标题栏 */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">新建网络ACL</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* 表单内容 */}
        <div className="px-6 py-4 space-y-5">
          {/* 名称 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              <span className="text-red-500">*</span>名称:
            </label>
            <div className="flex-1">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入网络ACL名称"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-700 focus:outline-none focus:border-blue-500 placeholder-gray-400"
              />
            </div>
          </div>
          
          {/* 地域 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              <span className="text-red-500">*</span>地域:
            </label>
            <div className="flex-1">
              <div className="flex flex-wrap gap-0">
                {regions.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRegion(r)}
                    className={`px-4 py-1.5 text-sm border border-gray-300 transition-colors ${
                      region === r
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    } ${r === regions[0] ? 'rounded-l' : ''} ${r === regions[regions.length - 1] ? 'rounded-r' : ''}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* 所属专有网络 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              <span className="text-red-500">*</span>所属专有网络:
            </label>
            <div className="flex-1">
              <select
                value={vpc}
                onChange={(e) => setVpc(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-700 focus:outline-none focus:border-blue-500"
              >
                <option value="">请选择专有网络</option>
                {vpcOptions.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* 备注 */}
          <div className="flex items-start">
            <label className="w-32 text-sm text-gray-700 pt-1.5">
              备注:
            </label>
            <div className="flex-1">
              <textarea
                placeholder="请输入备注信息"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-700 focus:outline-none focus:border-blue-500 placeholder-gray-400 resize-none"
              />
            </div>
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
