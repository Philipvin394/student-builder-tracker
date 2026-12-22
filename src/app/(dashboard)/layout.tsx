import { Sidebar } from '@/components/Sidebar';
import { DailyFactModal } from '@/components/DailyFactModal';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#07090e] text-zinc-100 md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-5 md:px-8 md:py-7">
        {children}
      <DailyFactModal/>
      </main>
    </div>
  );
}