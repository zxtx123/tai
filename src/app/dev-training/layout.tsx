import TopNavBar from '@/components/TopNavBar';
import ProductNavBar from '@/components/ProductNavBar';
import VpcNavBar from '@/components/VpcNavBar';
import FloatingTools from '@/components/FloatingTools';

export default function DevTrainingLayout({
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
      
      {/* 主内容区域 */}
      {children}
      
      {/* 悬浮工具按钮 */}
      <FloatingTools />
    </div>
  );
}
