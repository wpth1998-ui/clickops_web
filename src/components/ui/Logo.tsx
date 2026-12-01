import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  /** Light chip behind the mark on a dark surface. */
  onDark?: boolean;
  priority?: boolean;
};

/**
 * Official mark (public/brand/clickops-mark.png) with an Inter wordmark:
 * Click semibold, Ops regular, tracking -0.02em, color #26251E.
 */
export function Logo({ className, onDark = false, priority = false }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2',
        onDark && 'rounded-md bg-white px-2 py-1',
        className
      )}
    >
      <Image
        src="/brand/clickops-mark.png"
        alt=""
        width={499}
        height={458}
        priority={priority}
        sizes="32px"
        className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
      />
      <span
        className="text-[1.05rem] leading-none tracking-[-0.02em] text-[#26251E] sm:text-[1.15rem]"
        aria-hidden="true"
      >
        <span className="font-semibold">Click</span>
        <span className="font-normal">Ops</span>
      </span>
    </span>
  );
}
