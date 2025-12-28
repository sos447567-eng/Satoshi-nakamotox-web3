import { Button } from '@/components/ui/button';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SatoshiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  satoshiOpacity?: number;
}

const SatoshiButton = forwardRef<HTMLButtonElement, SatoshiButtonProps>(
  ({ className, variant = 'default', size = 'default', satoshiOpacity = 0.15, children, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn('relative overflow-hidden', className)}
        style={{
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
          ...props.style,
        }}
        {...props}
      >
        {/* Satoshi Face Shadow - Always Visible */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url(/images/Screenshot6331.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'overlay',
            opacity: satoshiOpacity,
          }}
        />
        <span className="relative z-10">{children}</span>
      </Button>
    );
  }
);

SatoshiButton.displayName = 'SatoshiButton';

export { SatoshiButton };
