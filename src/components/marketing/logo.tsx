import Image from 'next/image';

export type VeyraLogoSize = 'sm' | 'md' | 'lg';

interface VeyraLogoProps {
  size?: VeyraLogoSize;
  className?: string;
}

const SIZE_MAP: Record<VeyraLogoSize, number> = {
  sm: 26,
  md: 34,
  lg: 48,
};

export function VeyraLogo({ size = 'md', className }: VeyraLogoProps) {
  const dimension = SIZE_MAP[size];
  return (
    <Image
      src="/brand/veyra-mark.svg"
      alt=""
      width={dimension}
      height={dimension}
      unoptimized
      className={className}
      aria-hidden="true"
    />
  );
}
