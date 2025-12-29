/**
 * Logo component for Quizuka branding
 * Displays the Quizuka logo with optional color variants
 */

import { cn } from '@/lib/utils';
import Link from 'next/link';

interface LogoProps {
  variant?: 'default' | 'white';
  className?: string;
  showText?: boolean;
}

export function Logo({
  variant = 'default',
  className,
  showText = true,
}: LogoProps) {
  const textColor = variant === 'white' ? 'text-white' : 'text-neutral-900';
  const accentColor = variant === 'white' ? 'text-white' : 'text-primary-600';

  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2', className)}
      aria-label="Quizuka - Pagina inicial"
    >
      {/* Logo icon */}
      <div
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-xl font-bold text-lg',
          variant === 'white'
            ? 'bg-white/20 text-white'
            : 'bg-primary-600 text-white'
        )}
      >
        Q
      </div>

      {/* Logo text */}
      {showText && (
        <span className={cn('text-2xl font-bold', textColor)}>
          Quiz<span className={accentColor}>uka</span>
        </span>
      )}
    </Link>
  );
}
