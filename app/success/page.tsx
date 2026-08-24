import type { Metadata } from 'next';
import SuccessView from '@/components/SuccessView';

export const metadata: Metadata = {
  title: 'Замовлення прийнято | Кусь',
};

export default function SuccessPage() {
  return <SuccessView />;
}
