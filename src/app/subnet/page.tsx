'use client';

import { useState } from 'react';
import { MapPin, Plus, Trash2, Search, RefreshCw, Grid } from 'lucide-react';

// 子网数据类型
interface SubnetItem {
  id: string;
  name: string;
  status: '可用' | '异常';
  vpcName: string;
  vpcId: string;
  isDefault: boolean;
  region: string;
  availabilityZone: string;
  cidr: string;
  ipVersion: string;
  availableIp: number;
}

export default function SubnetPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  
  // 子网数据
  const [subnetList] = useState<SubnetItem[]>([
    {
      id: '15ce29384',
      name: 'default_bjpdc',
      status: '可用',
      vpcName: 'default',
      vpcId: '0c9bd6285',
      isDefault: true,
      region: '北京',
      availabilityZone: '北京3区',
      cidr: '172.16.64.0/22',
      ipVersion: 'IPv4',
      availableIp: 1015,
    },
    {
      id: 'ce3ec241f',
      name: 'default_lycc',
      status: '可用',
      vpcName: 'default_vpc',
      vpcId: 'cb6ecd0f7',
      isDefault: true,
      region: '洛阳',
      availabilityZone: '洛阳1区',
      cidr: '172.16.52.0/22',
      ipVersion: 'IPv4',
      availableIp: 1012,
    },
    {
      id: '57f5803a5',
      name: 'subnet-bjpdc',
      status: '可用',
      vpcName: 'cluster-vpc',
      vpcId: '6e4ac9231',
      isDefault: false,
      region: '北京',
      availabilityZone: '北京3区',
      cidr: '172.16.36.0/22',
      ipVersion: 'IPv4',
      availableIp: 999,
    },
    {
      id: 'dd15951e2',
      name: 'default_subnet',
      status: '异常',
      vpcName: 'default_vpc',
      vpcId: 'cb6ecd0f7',
      isDefault: true,
      region: '洛阳',
      availabilityZone: '洛阳1区',
      cidr: '172.16.48.0/22',
      ipVersion: 'IPv4',
      availableIp: 1022,
    },
    {
      id: '9325c78e2',
      name: 'sbnet-bjmd-cluster',
      status: '可用',
      vpcName: 'cluster-vpc',
      vpcId: '6e4ac9231',
      isDefault: false,
      region: '北京',
      availabilityZone: '北京5区',
      cidr: '172.16.32.0/22',
      ipVersion: 'IPv4',
      availableIp: 879,
    },
    {
      id: '933745929',
      name: 'sub-zza',
      status: '可用',
      vpcName: 'vpc-zz',
      vpcId: '2485e010d',
      isDefault: false,
      region: '郑州',
      availabilityZone: '郑州1区',
      cidr: '192.168.32.0/22',
      ipVersion: 'IPv4',
      availableIp: 993,
    },
    {
      id: 'ce9b4e8b9',
      name: 'stark-vpc-bjmd',
      status: '可用',
      vpcName: 'stark-vpc-bj',
      vpcId: '9964e1680',
      isDefault: false,
      region: '北京',
      availabilityZone: '北京5区',
      cidr: '172.16.20.0/22',
      ipVersion: 'IPv4',
      availableIp: 999,
    },
    {
      id: 'f14abc6d5',
      name: 'stark-vpc-bjpdc',
      status: '可用',
      vpcName: 'stark-vpc-bj',
      vpcId: '9964e1680',
      isDefault: false,
      region: '北京',
      availabilityZone: '北京3区',
      cidr: '172.16.16.0/22',
      ipVersion: 'IPv4',
      availableIp: 974,
    },
    {
      id: 'a43802d5f',
      name: 'default_subnet',
      status: '可用',
      vpcName: 'default_vpc',
      vpcId: 'ef85156df',
      isDefault: true,
      region: '上海',
      availabilityZone: '上海2区',
      cidr: '172.16.0.0/22',
      ipVersion: 'IPv4',
      availableIp: 1013,
    },
  ]);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(subnetList.map(item => item.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
      setSelectAll(false);
    } else {
      setSelectedItems([...selectedItems, id]);
      if (selectedItems.length + 1 === subnetList.length) {
        setSelectAll(true);
      }
    }
  };

  return (
    <main className="ml-[248px] pt-14 bg-gray-50 min-h-screen">
      {/* 顶部标题栏 */}
      <div className="h-[52px] bg-white border-b border-gray-200 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-gray-900 text-sm font-medium">子网</span>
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
              <button className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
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
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded text-sm min-w-[180px]">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="名称/ID" 
                  className="outline-none text-gray-700 placeholder-gray-400 flex-1 min-w-0"
                />
              </div>
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <RefreshCw className="w-4 h-4 text-gray-500" />
              </button>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Grid className="w-4 h-4" />
                <span>9/11</span>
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
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">名称/ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">状态</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">所属网络</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">是否默认子网</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">地域</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">可用区</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">网络地址段</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">IP版本</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">可用IP</th>
              </tr>
            </thead>
            <tbody>
              {subnetList.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <input 
                      type="checkbox" 
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <a href="#" className="text-sm text-blue-600 hover:underline">{item.name}</a>
                    <div className="text-xs text-gray-500">{item.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${item.status === '可用' ? 'bg-blue-500' : 'bg-red-500'}`}></span>
                      <span className="text-sm text-gray-700">{item.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <a href="#" className="text-sm text-blue-600 hover:underline">{item.vpcName}</a>
                    <div className="text-xs text-gray-500">{item.vpcId}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.isDefault ? '是' : '否'}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.region}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.availabilityZone}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.cidr}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.ipVersion}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{item.availableIp}</span>
                  </td>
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
            <span>第 1 / 1 页 共 35 条记录</span>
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
    </main>
  );
}
