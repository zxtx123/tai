import { Suspense } from 'react';
import TopNavBar from '@/components/TopNavBar';
import ProductNavBar from '@/components/ProductNavBar';
import VpcNavBar from '@/components/VpcNavBar';
import FloatingTools from '@/components/FloatingTools';

export default function NetworkAclLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-50">
      {/* 顶部导航栏 */}
      <TopNavBar />
      
      {/* 左侧产品导航栏 */}
      <ProductNavBar />
      
      {/* VPC子导航栏 */}
      <VpcNavBar />
      
      {/* 页面内容 */}
      <Suspense fallback={<div className="ml-[248px] pt-14 min-h-screen flex items-center justify-center">加载中...</div>}>
        {children}
      </Suspense>
      
      {/* 悬浮工具按钮 */}
      <FloatingTools />
    </div>
  );
}
