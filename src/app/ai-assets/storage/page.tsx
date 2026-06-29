'use client';

import { ChevronLeft, ChevronRight, ChevronsUpDown, PlusCircle, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';

type StorageType = 'cephfs' | 'polefs';
type Permission = '读写' | '只读';

interface StorageItem {
  id: number;
  name: string;
  space: string;
  type: StorageType;
  room: string;
  permission: Permission;
  scope: string;
  creator: string;
  owner: string;
  createTime: string;
  canManageFiles?: boolean;
}

const storageList: StorageItem[] = [
  { id: 1, name: 'gyz', space: '20TB', type: 'cephfs', room: 'shcdt-pub', permission: '读写', scope: '资源组内', creator: '高羽喆', owner: '高羽喆', createTime: '2026-06-18 12:31:46' },
  { id: 2, name: 'yz', space: '1TB', type: 'cephfs', room: 'shcdt-pub', permission: '读写', scope: '平台公开', creator: '尹朴', owner: '尹朴', createTime: '2026-06-17 16:18:09' },
  { id: 3, name: 'chenxi-code-data', space: '1008GB', type: 'polefs', room: 'cache3-zzzc2', permission: '读写', scope: '平台公开', creator: '陈曦', owner: '陈曦', createTime: '2026-06-15 09:28:03', canManageFiles: true },
  { id: 4, name: 'dbn-zzzc2', space: '20TB', type: 'cephfs', room: 'zzzc2', permission: '读写', scope: '平台公开', creator: '杜丙男', owner: '杜丙男', createTime: '2026-06-09 11:35:21' },
  { id: 5, name: 'test007', space: '10GB', type: 'cephfs', room: 'zzzc2', permission: '读写', scope: '资源组内', creator: '李志丽', owner: '李志丽', createTime: '2026-06-05 18:12:19' },
  { id: 6, name: 'yp-embedding-data', space: '1TB', type: 'cephfs', room: 'zzzc2', permission: '读写', scope: '平台公开', creator: '尹朴', owner: '尹朴', createTime: '2026-06-02 10:45:34' },
  { id: 7, name: 'image-ai-storage', space: '1TB', type: 'cephfs', room: 'shcdt-pub', permission: '读写', scope: '平台公开', creator: '尹朴', owner: '尹朴', createTime: '2026-05-28 14:26:53' },
  { id: 8, name: 'jianghanbo-train', space: '20TB', type: 'cephfs', room: 'zzzc2', permission: '读写', scope: '平台公开', creator: '姜瀚博', owner: '姜瀚博', createTime: '2026-05-22 17:15:10' },
  { id: 9, name: 'czy-model-cache', space: '486GB', type: 'polefs', room: 'cache3-zzzc2', permission: '只读', scope: '平台公开', creator: '曹志鑫', owner: '曹志鑫', createTime: '2026-05-20 13:40:12', canManageFiles: true },
];

const typeLabel: Record<StorageType, string> = {
  cephfs: 'cephfs',
  polefs: 'polefs',
};

export default function StoragePage() {
  const [selectedType, setSelectedType] = useState('');
  const [keyword, setKeyword] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const filteredStorage = useMemo(
    () =>
      storageList.filter((item) => {
        const matchesType = !selectedType || item.type === selectedType;
        const normalizedKeyword = keyword.trim().toLowerCase();
        const matchesKeyword =
          !normalizedKeyword ||
          item.name.toLowerCase().includes(normalizedKeyword) ||
          item.creator.toLowerCase().includes(normalizedKeyword) ||
          item.owner.toLowerCase().includes(normalizedKeyword);

        return matchesType && matchesKeyword;
      }),
    [keyword, selectedType],
  );

  const allSelected = selectedIds.length === filteredStorage.length && filteredStorage.length > 0;

  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? [] : filteredStorage.map((item) => item.id));
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span>AI资产</span>
          <ChevronRight className="w-4 h-4 mx-1 text-[#8c9aae]" />
          <span className="font-medium">存储</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="h-full overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="h-[82px] border-b border-[#edf1f7] bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)] px-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="h-10 rounded bg-[#0066ff] px-5 text-sm text-white hover:bg-[#0052cc] flex items-center gap-1.5">
                <PlusCircle className="h-4 w-4" />
                新增
              </button>
              <button
                className={`h-10 rounded px-5 text-sm flex items-center gap-1.5 ${
                  selectedIds.length > 0
                    ? 'bg-[#ff7875] text-white hover:bg-[#ff4d4f]'
                    : 'bg-[#ffccc7] text-white cursor-not-allowed'
                }`}
                disabled={selectedIds.length === 0}
                type="button"
              >
                <Trash2 className="h-4 w-4" />
                删除
              </button>
            </div>

            <div className="flex items-center gap-3">
              <select
                className="h-10 w-64 rounded border border-[#d8e0e8] bg-white px-4 text-sm text-[#8c9aae] outline-none focus:border-[#0066ff]"
                onChange={(event) => setSelectedType(event.target.value)}
                value={selectedType}
              >
                <option value="">请选择介质</option>
                <option value="cephfs">cephfs</option>
                <option value="polefs">polefs</option>
              </select>
              <div className="relative">
                <input
                  className="h-10 w-60 rounded border border-[#d8e0e8] bg-white px-4 pr-10 text-sm text-[#202020] outline-none transition placeholder:text-[#8c9aae] focus:border-[#0066ff]"
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="请输入关键词"
                  type="text"
                  value={keyword}
                />
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c9aae]" />
              </div>
              <button
                aria-label="刷新"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#d8e0e8] bg-white text-[#526173] hover:border-[#0066ff] hover:text-[#0066ff]"
                type="button"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="h-[calc(100%-136px)] overflow-auto">
            <table className="w-full min-w-[1420px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[56px] px-5 py-4 text-left">
                    <input
                      checked={allSelected}
                      className="h-4 w-4 rounded border-[#ccd6e2]"
                      onChange={toggleSelectAll}
                      type="checkbox"
                    />
                  </th>
                  <th className="w-[72px] px-5 py-4 text-left text-sm font-medium text-[#526173]">序号</th>
                  <th className="w-[150px] px-5 py-4 text-left text-sm font-medium text-[#526173]">存储名称</th>
                  <th className="w-[120px] px-5 py-4 text-left text-sm font-medium text-[#526173]">可用空间</th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">存储类型</th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      机房
                      <ChevronRight className="h-3.5 w-3.5 rotate-90 text-[#8c9aae]" />
                    </span>
                  </th>
                  <th className="w-[140px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      读写权限
                      <ChevronRight className="h-3.5 w-3.5 rotate-90 text-[#8c9aae]" />
                    </span>
                  </th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">可见范围</th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">创建人</th>
                  <th className="w-[130px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      持有人
                      <ChevronRight className="h-3.5 w-3.5 rotate-90 text-[#8c9aae]" />
                    </span>
                  </th>
                  <th className="w-[160px] px-5 py-4 text-left text-sm font-medium text-[#526173]">
                    <span className="inline-flex items-center gap-1">
                      创建时间
                      <ChevronsUpDown className="h-3.5 w-3.5 text-[#a8b3c2]" />
                    </span>
                  </th>
                  <th className="w-[240px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredStorage.map((item) => (
                  <tr key={item.id} className="border-b border-[#e6edf5] hover:bg-[#f8fbff]">
                    <td className="px-5 py-4">
                      <input
                        checked={selectedIds.includes(item.id)}
                        className="h-4 w-4 rounded border-[#ccd6e2]"
                        onChange={() => toggleSelectOne(item.id)}
                        type="checkbox"
                      />
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.id}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <span className="inline-block max-w-[120px] truncate align-bottom">{item.name}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.space}</td>
                    <td className="px-5 py-4 text-sm">
                      <span
                        className={`rounded px-2.5 py-1 ${
                          item.type === 'cephfs'
                            ? 'border border-[#d6f0cf] bg-[#edf9e9] text-[#34c322]'
                            : 'border border-[#bfd9ff] bg-[#eaf3ff] text-[#0066ff]'
                        }`}
                      >
                        {typeLabel[item.type]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.room}</td>
                    <td className="px-5 py-4 text-sm">
                      <span
                        className={`rounded border px-2.5 py-1 ${
                          item.permission === '读写'
                            ? 'border-[#bfd9ff] bg-[#eaf3ff] text-[#0066ff]'
                            : 'border-[#d8e0e8] bg-[#f5f7fa] text-[#526173]'
                        }`}
                      >
                        {item.permission}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.scope}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.creator}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{item.owner}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <span className="inline-block max-w-[120px] truncate align-bottom">{item.createTime}</span>
                    </td>
                    <td className="px-5 py-4 text-sm">
                      <div className="flex items-center gap-3 whitespace-nowrap">
                        <button className="text-[#0066ff] hover:underline" type="button">
                          查看
                        </button>
                        <span className="h-4 w-px bg-[#d8e0e8]" />
                        <button className="text-[#b8c0cc]" type="button">
                          编辑
                        </button>
                        <span className="h-4 w-px bg-[#d8e0e8]" />
                        <button className="text-[#b8c0cc]" type="button">
                          移交
                        </button>
                        {item.canManageFiles && (
                          <>
                            <span className="h-4 w-px bg-[#d8e0e8]" />
                            <button className="text-[#b8c0cc]" type="button">
                              文件管理
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-[54px] border-t border-[#dfe7f1] bg-[#f5f7fb] px-5 flex items-center justify-end gap-4 text-sm text-[#526173]">
            <span>共 244 条</span>
            <select className="h-9 rounded border border-[#d8e0e8] bg-white px-3 outline-none focus:border-[#0066ff]">
              <option>20条/页</option>
              <option>50条/页</option>
              <option>100条/页</option>
            </select>
            <button className="flex h-8 w-8 items-center justify-center rounded text-[#b8c0cc]" type="button">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {[1, 2, 3, 4, 5, 6].map((page) => (
              <button
                className={`h-8 min-w-8 rounded px-3 ${
                  page === 1 ? 'bg-[#0066ff] text-white' : 'bg-white text-[#344054] hover:text-[#0066ff]'
                }`}
                key={page}
                type="button"
              >
                {page}
              </button>
            ))}
            <span className="px-2">...</span>
            <button className="h-8 min-w-8 rounded bg-white px-3 text-[#344054] hover:text-[#0066ff]" type="button">
              13
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded bg-white text-[#526173]" type="button">
              <ChevronRight className="h-4 w-4" />
            </button>
            <span>前往</span>
            <input className="h-8 w-14 rounded border border-[#d8e0e8] bg-white text-center outline-none focus:border-[#0066ff]" defaultValue="1" />
            <span>页</span>
          </div>
        </div>
      </section>
    </main>
  );
}
