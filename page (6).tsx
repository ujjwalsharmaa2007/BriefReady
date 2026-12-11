import AppShell from '@/components/layout/AppShell';
import MainDashboard from '@/components/dashboard/MainDashboard';

export default function HomePage() {
  return (
    <AppShell>
      <div className="py-2">
        <MainDashboard />
      </div>
    </AppShell>
  );
}
