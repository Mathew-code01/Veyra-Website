import type { ReactNode } from 'react';

export const metadata = {
  title: 'Pricing',
  description:
    'Compare published VEYRA plans, included usage and available AI modes. Prices come from the Veyra Platform and billing markets it has configured.',
};

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children;
}
