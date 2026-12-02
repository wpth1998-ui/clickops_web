import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleId?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  align = 'left',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-[34rem]',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && <p className="type-kicker mb-3">{eyebrow}</p>}
      <h2 id={titleId} className={cn('type-section', titleClassName)}>
        {title}
      </h2>
      {description && (
        <p className={cn('type-lede mt-3', align === 'center' && 'mx-auto', descriptionClassName)}>
          {description}
        </p>
      )}
    </div>
  );
}
