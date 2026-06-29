import type { Metadata } from 'next';
import { DevInspector } from '@/components/dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '智汇云 AI 开发平台',
    template: '%s | 智汇云 AI 开发平台',
  },
  description:
    '面向模型开发、训练、部署与 AI 资产管理的一站式企业级 AI 开发平台控制台。',
  keywords: ['AI 开发平台', '模型训练', '在线推理', 'AI 资产', 'GPU 算力'],
  authors: [{ name: '360 智汇云' }],
  generator: 'Codex',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="antialiased">
        {/* {isDev && <DevInspector />} */}
        {children}
      </body>
    </html>
  );
}
