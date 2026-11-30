import Image from 'next/image';
import { cn } from '@/lib/utils';

const LOGO = {
  src: '/brand/clickops-logo.png',
  width: 861,
  height: 226,
} as const;

type LogoProps = {
  className?: string;
  /** Light pill behind logo on dark backgrounds (e.g. footer). */
  onDark?: boolean;
  priority?: boolean;
};

export function Logo({ className, onDark = false, priority = false }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center',
        onDark && 'rounded-md bg-[#f7f7f4] px-2 py-1'
      )}
    >
      <Image
        src={LOGO.src}
        alt="ClickOps"
        width={LOGO.width}
        height={LOGO.height}
        priority={priority}
        quality={90}
        sizes="(max-width: 640px) 112px, 128px"
        className={cn('h-6 w-auto max-w-[7rem] object-contain object-left sm:h-7 sm:max-w-[8.5rem]', className)}
      />
    </span>
  );
}