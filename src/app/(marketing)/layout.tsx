export const metadata = {
  title: {
    default: 'VEYRA — Your AI interview copilot',
    template: '%s | VEYRA',
  },
  description: 'Prepare for interviews, navigate technical assessments, and get intelligent assistance across your computer.',
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
