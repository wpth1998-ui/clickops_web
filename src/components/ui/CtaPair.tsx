import { Button } from '@/components/ui/Button';
import { home } from '@/data/home';
import { BOOK_HREF, MESSENGER_URL } from '@/data/site';
import { cn } from '@/lib/utils';

export function CtaPair({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <Button href={BOOK_HREF}>{home.hero.cta}</Button>
      <Button
        href={MESSENGER_URL}
        target="_blank"
        variant={onDark ? 'ghostOnDark' : 'secondary'}
      >
        Message on Messenger
      </Button>
    </div>
  );
}
