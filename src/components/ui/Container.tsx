import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-8 lg:px-10',
        className
      )}
    >
      {children}
    </Component>
  );
}
