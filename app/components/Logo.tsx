import Link from 'next/link';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  const colors = {
    dark: {
      text: 'text-slate-900',
      accent: 'text-brand-600',
    },
    light: {
      text: 'text-white',
      accent: 'text-brand-400',
    },
  };

  const sizes = {
    sm: 'text-xl tracking-tight',
    md: 'text-2xl tracking-tighter',
    lg: 'text-3xl tracking-tighter',
  };

  const { text, accent } = colors[variant];
  const textSize = sizes[size];

  return (
    <Link href="/" className="inline-flex items-center group">
      <span className={`font-extrabold ${textSize} ${text} leading-none`}>
        Food
        <span className={`${accent} relative`}>
          Briz
          {/* Subtle dot accent on "i" */}
          <span className="absolute -top-0.5 left-[60%] w-1.5 h-1.5 bg-current rounded-full" />
        </span>
      </span>
    </Link>
  );
}