/**
 * SocialLinks component for footer and other sections
 * Displays social media links with icons
 */

import { Instagram, Linkedin, Youtube, Twitter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SocialLinksProps {
  className?: string;
  variant?: 'default' | 'white';
}

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/quizuka', icon: Instagram },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/quizuka', icon: Linkedin },
  { name: 'YouTube', href: 'https://youtube.com/@quizuka', icon: Youtube },
  { name: 'Twitter', href: 'https://twitter.com/quizuka', icon: Twitter },
];

export function SocialLinks({ className, variant = 'default' }: SocialLinksProps) {
  const iconColor =
    variant === 'white'
      ? 'text-white/70 hover:text-white'
      : 'text-neutral-500 hover:text-primary-600';

  return (
    <div className={cn('flex items-center gap-4', className)}>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn('transition-colors', iconColor)}
          aria-label={`Siga-nos no ${social.name}`}
        >
          <social.icon className="h-5 w-5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
