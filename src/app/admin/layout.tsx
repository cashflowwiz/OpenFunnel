// L'administration des cours : un module du studio comme les autres, sous la même barre.
import { exigerAdmin } from '@/lib/auth';
import StudioNav from '@/components/studio/StudioNav';
import '../studio/studio.css';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await exigerAdmin();
  return <><StudioNav />{children}</>;
}
