import { ChevronRight, RefreshCw } from 'lucide-react';

const credentials = [
  {
    id: 1,
    createTime: '2026-06-29 11:49:25',
    creator: 'zhangxing5',
    accessKeyId: '3OYzxt2Hhm1rl8Jf',
    accessSecret: 'JTr1veGvzBqi9NdQiCBGAGHok+kgx4bmpYO9obHy2I=',
    description: '',
  },
];

export default function CredentialManagementPage() {
  return (
    <main className="ml-[248px] pt-14 bg-[#f3f6fb] h-screen flex flex-col overflow-hidden">
      <div className="h-[52px] bg-white border-b border-[#dfe7f1] px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center text-sm text-[#1f2937]">
          <span>项目管理</span>
          <ChevronRight className="w-4 h-4 mx-1 text-[#8c9aae]" />
          <span className="font-medium">凭证管理</span>
        </div>
        <a href="#" className="text-[#0066ff] text-sm hover:underline">
          TAI 帮助文档
        </a>
      </div>

      <section className="flex-1 overflow-hidden px-3 py-2">
        <div className="h-full overflow-hidden border-l border-[#d8e5f4] bg-white shadow-sm">
          <div className="border-b border-[#dfe7f1] bg-[linear-gradient(120deg,#eef6ff_0%,#f8fbff_46%,#edf5ff_100%)]">
            <div className="h-12 px-5 flex items-end gap-12">
              <button className="h-12 border-b-2 border-[#0066ff] px-1 text-sm font-medium text-[#0066ff]">
                AK/SK
              </button>
              <button className="h-12 px-1 text-sm text-[#1f2937] hover:text-[#0066ff]">
                其他凭证
              </button>
            </div>
          </div>

          <div className="h-[78px] px-8 flex items-center justify-between border-b border-[#edf1f7] bg-white">
            <button className="h-10 rounded bg-[#0066ff] px-5 text-sm text-white hover:bg-[#0052cc]">
              创建AK/SK
            </button>
            <button
              aria-label="刷新"
              className="flex h-10 w-10 items-center justify-center rounded border border-[#d8e0e8] text-[#526173] hover:border-[#0066ff] hover:text-[#0066ff]"
              type="button"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          <div className="h-[calc(100%-130px)] overflow-auto">
            <table className="w-full min-w-[1160px] border-collapse">
              <thead className="sticky top-0 z-10 bg-[#f5f7fb]">
                <tr className="border-b border-[#dfe7f1]">
                  <th className="w-[90px] px-5 py-4 text-left text-sm font-medium text-[#526173]">序号</th>
                  <th className="w-[220px] px-5 py-4 text-left text-sm font-medium text-[#526173]">创建时间</th>
                  <th className="w-[180px] px-5 py-4 text-left text-sm font-medium text-[#526173]">创建者</th>
                  <th className="w-[240px] px-5 py-4 text-left text-sm font-medium text-[#526173]">accessKeyId</th>
                  <th className="w-[300px] px-5 py-4 text-left text-sm font-medium text-[#526173]">accessSecret</th>
                  <th className="px-5 py-4 text-left text-sm font-medium text-[#526173]">描述</th>
                  <th className="w-[140px] px-5 py-4 text-left text-sm font-medium text-[#526173]">操作</th>
                </tr>
              </thead>
              <tbody>
                {credentials.map((credential) => (
                  <tr key={credential.id} className="border-b border-[#e6edf5] hover:bg-[#f8fbff]">
                    <td className="px-5 py-4 text-sm text-[#344054]">{credential.id}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{credential.createTime}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{credential.creator}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{credential.accessKeyId}</td>
                    <td className="px-5 py-4 text-sm text-[#344054]">
                      <span className="inline-block max-w-[260px] break-all">{credential.accessSecret}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#344054]">{credential.description}</td>
                    <td className="px-5 py-4 text-sm">
                      <button className="text-[#0066ff] hover:underline">删除</button>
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
