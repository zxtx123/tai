import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Cpu,
  Database,
  FileCode2,
  Gauge,
  Layers3,
  MessageCircleQuestion,
  Play,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';

const guideSteps = [
  { title: '准备资产', desc: '接入数据集、模型与镜像资源', icon: Database },
  { title: '创建训练', desc: '选择交互式或分布式训练任务', icon: FileCode2 },
  { title: '调度算力', desc: '按需分配 GPU 与存储规格', icon: Cpu },
  { title: '沉淀模型', desc: '版本化管理模型产物和指标', icon: BrainCircuit },
  { title: '在线部署', desc: '发布推理服务并持续观测', icon: Rocket },
];

const statsCards = [
  { title: '运行中任务', value: '18', meta: '较昨日 +6', trend: 'up' },
  { title: '在线服务', value: '42', meta: '成功率 99.96%', trend: 'up' },
  { title: 'AI 资产', value: '384', meta: '模型 108 · 数据集 97', trend: 'up' },
  { title: 'GPU 利用率', value: '73%', meta: '集群峰值 91%', trend: 'down' },
];

const features = [
  { title: '低门槛模型开发', desc: 'Notebook、快速建模和可视化流程覆盖多种团队协作方式。', icon: Sparkles },
  { title: '高性能训练调度', desc: '统一管理 GPU、镜像、存储和任务队列，支撑大规模训练。', icon: Server },
  { title: '资产持续复用', desc: '数据集、模型、镜像和评估结果统一沉淀，减少重复建设。', icon: Layers3 },
  { title: '稳定在线推理', desc: '部署、扩缩容、监控和灰度发布形成完整生产闭环。', icon: ShieldCheck },
];

const activities = [
  { name: 'llama-70b-finetune', type: '分布式训练', status: '运行中', time: '12 分钟前' },
  { name: 'risk-control-v3', type: '在线部署', status: '健康', time: '26 分钟前' },
  { name: 'dataset-clean-2026', type: '数据加工', status: '已完成', time: '1 小时前' },
  { name: 'vision-rag-eval', type: '预测评估', status: '排队中', time: '2 小时前' },
];

const faqs = [
  'Notebook 提示磁盘空间不足时如何扩容？',
  '训练任务排队时间过长应该如何排查？',
  '如何把训练产物保存到 AI 资产模型库？',
  '在线推理服务如何配置自动扩缩容？',
  '模型镜像依赖安装失败如何定位？',
];

export default function MainContent() {
  return (
    <main className="ml-[248px] min-h-screen bg-slate-50 pt-14">
      <div className="flex h-[52px] items-center justify-between border-b border-slate-200 bg-white px-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-950">概览</h2>
          <p className="text-xs text-slate-500">统一查看开发训练、资产与推理部署状态</p>
        </div>
        <button className="flex h-8 items-center gap-1 rounded border border-blue-200 bg-blue-50 px-3 text-sm text-blue-700 hover:bg-blue-100">
          TAI 帮助文档
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-6 p-6">
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 overflow-hidden rounded-lg border border-slate-200 bg-white lg:col-span-8">
            <div className="grid min-h-[284px] grid-cols-1 lg:grid-cols-2">
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    <Gauge className="h-4 w-4" />
                    今日集群运行平稳
                  </div>
                  <h1 className="max-w-xl text-2xl font-semibold leading-tight text-slate-950">
                    从数据准备到模型上线，一站式完成 AI 开发流程
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                    面向算法工程、业务研发和平台运维团队，集中管理算力、训练任务、模型资产和在线推理服务。
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="flex h-9 items-center gap-2 rounded bg-[#165DFF] px-4 text-sm font-medium text-white hover:bg-blue-700">
                    <Play className="h-4 w-4" />
                    新建训练任务
                  </button>
                  <button className="flex h-9 items-center gap-2 rounded border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <Boxes className="h-4 w-4" />
                    管理 AI 资产
                  </button>
                </div>
              </div>
              <div className="relative min-h-[240px] bg-slate-950">
                <Image
                  alt="AI 开发平台算力与模型流程视觉图"
                  className="h-full w-full object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  src="/ai-platform-hero.png"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-slate-950/15" />
              </div>
            </div>
          </div>

          <div className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {statsCards.map((card) => (
              <div className="rounded-lg border border-slate-200 bg-white p-4" key={card.title}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{card.title}</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-950">{card.value}</p>
                  </div>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded ${
                      card.trend === 'up'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {card.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-500">{card.meta}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-950">新手引导</h3>
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
            {guideSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="relative rounded-lg border border-slate-200 bg-slate-50 p-4" key={step.title}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-blue-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon className="h-5 w-5 text-slate-500" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-950">{step.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{step.desc}</p>
                  {index < guideSteps.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-slate-300 md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-slate-950">产品能力</h3>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div className="rounded-lg border border-slate-200 bg-white p-4" key={feature.title}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-blue-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="text-sm font-semibold text-slate-950">{feature.title}</h4>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{feature.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6 xl:col-span-2">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-slate-950">最近动态</h3>
              <div className="mt-4 space-y-3">
                {activities.map((item) => (
                  <div className="flex items-center justify-between gap-3 rounded bg-slate-50 px-3 py-3" key={item.name}>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-950">{item.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.type} · {item.time}
                      </p>
                    </div>
                    <span className="shrink-0 rounded bg-white px-2 py-1 text-xs text-slate-600">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-950">常见问题</h3>
                <MessageCircleQuestion className="h-5 w-5 text-blue-600" />
              </div>
              <div className="mt-4 space-y-3">
                {faqs.map((item, index) => (
                  <button
                    className="flex w-full items-start gap-3 rounded px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50"
                    key={item}
                  >
                    <span className="w-5 shrink-0 text-xs font-medium text-slate-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-5">{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
