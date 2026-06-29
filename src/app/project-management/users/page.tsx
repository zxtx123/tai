'use client';

import { ChevronRight, Search, X } from 'lucide-react';
import { useState } from 'react';

const users = [
  { id: 1, name: 'prophet-lite', account: 'prophet-lite', email: 'qinbinbin@360.cn' },
  { id: 2, name: '朱瑞天', account: 'zhuruitian', email: 'zhuruitian@360.cn' },
  { id: 3, name: '江首宸', account: 'jiangshouchen', email: 'jiangshouchen@360.cn' },
  { id: 4, name: '郭爽', account: 'guoshuang1', email: 'guoshuang1@360.cn' },
  { id: 5, name: '刘龙飞', account: 'liulongfei', email: 'liulongfei@360.cn' },
  { id: 6, name: '董健', account: 'dongjian-iri', email: 'dongjian-iri@360.cn' },
  { id: 7, name: '杨文东', account: 'yangwendong', email: 'yangwendong@360.cn' },
  { id: 8, name: '缪路文', account: 'miaoluwen', email: 'miaoluwen@360.cn' },
  { id: 9, name: '王一鸣', account: 'wangyiming', email: 'wangyiming@360.cn' },
  { id: 10, name: '李佳', account: 'lijia', email: 'lijia@360.cn' },
];

export default function ProjectUsersPage() {
  const [searchUsername, setSearchUsername] = useState('');
  const filteredUsers = users.filter((user) => !searchUsername || user.name.includes(searchUsername));

  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span>项目管理</span>
          <ChevronRight className="w-4 h-4 mx-1 text-[#8c9aae]" />
          <span className="font-medium">用户管理</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="h-full overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="border-b border-[#dfe7f1] bg-[#f7fbff]">
            <div className="h-12 px-5 flex items-end gap-12 bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)]">
              <button className="h-12 border-b-2 border-[#0066ff] px-1 text-sm font-medium text-[#0066ff]">
                用户管理
              </button>
              <button className="h-12 px-1 text-sm text-[#1f2937] hover:text-[#0066ff]">
                授权管理
              </button>
            </div>
          </div>

          <div className="h-[78px] px-8 flex items-center justify-between border-b border-[#edf1f7] bg-white">
            <button className="h-10 rounded bg-[#0066ff] px-5 text-sm text-white hover:bg-[#0052cc]">
              新增
            </button>
            <div className="relative">
              <input
                className="h-9 w-56 rounded border border-[#d8e0e8] bg-white px-3 pr-16 text-sm text-[#202020] outline-none transition placeholder:text-[#8c9aae] focus:border-[#0066ff]"
                onChange={(event) => setSearchUsername(event.target.value)}
                placeholder="请输入用户名"
                type="text"
                value={searchUsername}
              />
              {searchUsername && (
                <button
                  className="absolute right-9 top-1/2 -translate-y-1/2 text-[#8c9aae] hover:text-[#526173]"
                  onClick={() => setSearchUsername('')}
                  type="button"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c9aae]" />
            </div>
          </div>

          <div className="h-[calc(100%-130px)] overflow-auto">
            <table className="w-full min-w-[1080px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[120px] px-5 py-4 text-left text-sm font-medium text-[#526173]">序号</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">用户名</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">用户账号</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">用户邮箱</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">组管理员权限</th>
                  <th className="w-[220px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-[#e6edf5] hover:bg-[#f8fbff]">
                    <td className="px-5 py-4 text-sm text-[#344054]">{user.id}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{user.name}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{user.account}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{user.email}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]"></td>
                    <td className="px-5 py-4 text-sm">
                      <div className="flex items-center gap-4">
                        <button className="text-[#0066ff] hover:underline">删除</button>
                        <button className="text-[#0066ff] hover:underline">设为项目管理员</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
