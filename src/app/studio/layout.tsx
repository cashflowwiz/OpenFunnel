// Le studio : l'administration du marketing et de la vente (contacts, tunnels, offres, ventes, e-mails, SMS,
// automatisations, affiliés). Réservé aux administrateurs ; l'espace membre garde son admin (/admin).
import { exigerAdmin } from '@/lib/auth';
import StudioNav from '@/components/studio/StudioNav';
import './studio.css';

export const metadata = { title: { default: 'Studio', template: '%s · Studio' } };

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  await exigerAdmin();
  return (
    <>
      <StudioNav />
      <main className="page studio">{children}</main>
    </>
  );
}
