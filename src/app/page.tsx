import FloatingTools from '@/components/FloatingTools';
import MainContent from '@/components/MainContent';
import ProductNavBar from '@/components/ProductNavBar';
import TopNavBar from '@/components/TopNavBar';
import VpcNavBar from '@/components/VpcNavBar';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <TopNavBar />
      <ProductNavBar />
      <VpcNavBar />
      <MainContent />
      <FloatingTools />
    </div>
  );
}
