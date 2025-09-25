import React from 'react';

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type GradientButtonProps = (AnchorProps | ButtonProps) & {
  children: React.ReactNode;
  className?: string;
};

const GradientButton: React.FC<GradientButtonProps> = (props) => {
  const { children, className = '', ...rest } = props as any;
  const baseClasses = 'bg-gradient-to-r from-[#FF4BC3] to-[#C04BFF] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300 whitespace-nowrap';

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorRest } = rest as AnchorProps;
    return (
      <a
        {...anchorRest}
        href={href}
        target={anchorRest.target ?? '_blank'}
        rel={anchorRest.rel ?? 'noopener noreferrer'}
        className={`${baseClasses} inline-block text-center ${className}`}
      >
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonProps;
  return (
    <button
      {...buttonRest}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </button>
  );
};

export default GradientButton;