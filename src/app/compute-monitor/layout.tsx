import FloatingTools from '@/components/FloatingTools';
import ProductNavBar from '@/components/ProductNavBar';
import TopNavBar from '@/components/TopNavBar';
import VpcNavBar from '@/components/VpcNavBar';

export default function ComputeMonitorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-50">
      <TopNavBar />
      <ProductNavBar />
      <VpcNavBar />
      {children}
      <FloatingTools />
    </div>
  );
}
