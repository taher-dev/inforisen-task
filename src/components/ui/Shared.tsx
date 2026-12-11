import React, { useState } from 'react';

interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionTag({ children, className = '' }: SectionTagProps) {
  return (
    <div
      className={`inline-flex items-center rounded-[8px] border border-[#8f542e] bg-[#231f20] px-[16px] py-[6px] ${className}`}
    >
      <span className="font-geist text-[12px] font-semibold tracking-[1.8px] text-[#ff8a3d] text-center whitespace-nowrap">
        {children}
      </span>
    </div>
  );
}

export function SparklingStars() {
  return (
    <div className="flex items-center gap-[2px]">
      <img alt="" src="/assets/shared/icons/sparkle-small.svg" className="size-[10px] shrink-0" />
      <img alt="" src="/assets/shared/icons/sparkle-medium.svg" className="size-[20px] shrink-0" />
      <img alt="" src="/assets/shared/icons/sparkle-large.svg" className="size-[30px] shrink-0" />
      <img alt="" src="/assets/shared/icons/sparkle-medium.svg" className="size-[20px] shrink-0" />
      <img alt="" src="/assets/shared/icons/sparkle-small.svg" className="size-[10px] shrink-0" />
    </div>
  );
}

interface SectionHeadingProps {
  tag: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeading({
  tag,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClasses =
    align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-[8px] ${alignClasses} ${className}`}>
      <div className={`flex flex-col gap-[8px] ${align === 'center' ? 'items-center' : 'items-start'}`}>
        <SparklingStars />
        <SectionTag>{tag}</SectionTag>
      </div>
      <div className={`flex flex-col gap-[16px] ${alignClasses}`}>
        <h2 className="font-geist-mono text-[24px] font-medium leading-[1.4] tracking-[-1.12px] text-[#f7f2f2] sm:text-[28px]">
          {title}
        </h2>
        {description && (
          <div className="font-geist text-[14px] font-medium leading-[1.5] text-[#d2d2d2]">
            {description}
          </div>
        )}
      </div>
    </div>
  );
}

export function GlowDivider({ className = '' }: { className?: string }) {
  return <div className={`glow-divider ${className}`} />;
}

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  iconSrc?: string;
  showArrow?: boolean;
}

export function GlowButton({
  children,
  iconSrc,
  showArrow = false,
  className = '',
  type = 'button',
  ...props
}: GlowButtonProps) {
  return (
    <button
      type={type}
      className={`btn-primary-glow inline-flex h-[56px] cursor-pointer items-center justify-center gap-[8px] px-[24px] py-[12px] text-[16px] font-semibold text-[#f7f2f2] ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] bg-top-left opacity-40 mix-blend-plus-lighter"
        style={{
          backgroundImage: 'url("/assets/shared/textures/button-highlight.webp")',
          backgroundSize: '307.2px 307.2px',
        }}
      />
      {iconSrc && (
        <img
          src={iconSrc}
          alt=""
          className="relative z-10 h-[16px] w-[16px] shrink-0"
        />
      )}
      <span className="relative z-10 leading-[1.5] whitespace-nowrap">{children}</span>
      {showArrow && (
        <img
          src="/assets/shared/icons/arrow-up-right.svg"
          alt=""
          className="relative z-10 h-[16px] w-[16px] shrink-0"
        />
      )}
    </button>
  );
}

interface OutlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'light' | 'accent';
}

export function OutlineButton({
  children,
  variant = 'light',
  className = '',
  type = 'button',
  ...props
}: OutlineButtonProps) {
  const textColor = variant === 'accent' ? 'text-[#ff8a3d]' : 'text-[#f7f2f2]';
  return (
    <button
      type={type}
      className={`btn-outline-warm inline-flex h-[56px] cursor-pointer items-center justify-center px-[24px] py-[12px] text-[16px] font-semibold ${textColor} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] bg-top-left opacity-40 mix-blend-plus-lighter"
        style={{
          backgroundImage: 'url("/assets/shared/textures/button-highlight.webp")',
          backgroundSize: '307.2px 307.2px',
        }}
      />
      <span className="relative z-10 leading-[1.5] whitespace-nowrap">{children}</span>
    </button>
  );
}

interface AuthModalProps {
  mode: 'signin' | 'signup' | null;
  onClose: () => void;
  onSwitchMode: (mode: 'signin' | 'signup') => void;
}

export function AuthModal({ mode, onClose, onSwitchMode }: AuthModalProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isSignIn = mode === 'signin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[480px] rounded-[20px] border border-[#8f542e] bg-[#161314] p-7 shadow-[0_24px_80px_rgba(255,138,61,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#d2d2d2] transition hover:border-[#ff8a3d] hover:text-white"
        >
          ✕
        </button>

        <SectionTag className="mb-4">
          {isSignIn ? 'WELCOME BACK' : 'GET STARTED FREE'}
        </SectionTag>

        <h3 className="font-geist-mono text-[24px] font-semibold text-[#f7f2f2]">
          {isSignIn ? 'Sign In to Inforisen' : 'Create Your Account'}
        </h3>
        <p className="mt-1.5 text-[14px] text-[#d2d2d2]">
          {isSignIn
            ? 'Access 4,562+ SMM services and manage live orders.'
            : 'Sign up in under 2 minutes — no verification delays or setup fees.'}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-[12px] border border-[#ff8a3d]/50 bg-[#ff8a3d]/10 p-4 text-center text-[14px] text-[#ff8a3d]">
            {isSignIn ? 'Signed in successfully!' : 'Account created successfully!'}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-[#d2d2d2]">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="h-[48px] w-full rounded-[12px] border border-[#8f542e]/60 bg-[#231f20] px-4 text-[14px] text-[#f7f2f2] placeholder-[#d2d2d2]/40 outline-none transition focus:border-[#ff8a3d]"
              />
            </div>

            {!isSignIn && (
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#d2d2d2]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-[48px] w-full rounded-[12px] border border-[#8f542e]/60 bg-[#231f20] px-4 text-[14px] text-[#f7f2f2] placeholder-[#d2d2d2]/40 outline-none transition focus:border-[#ff8a3d]"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-[#d2d2d2]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-[48px] w-full rounded-[12px] border border-[#8f542e]/60 bg-[#231f20] px-4 text-[14px] text-[#f7f2f2] placeholder-[#d2d2d2]/40 outline-none transition focus:border-[#ff8a3d]"
              />
            </div>

            <GlowButton
              type="submit"
              iconSrc="/assets/shared/icons/account-action.svg"
              className="w-full"
            >
              {isSignIn ? 'Sign In' : 'Create An Account'}
            </GlowButton>
          </form>
        )}

        <p className="mt-5 text-center text-[13px] text-[#d2d2d2]">
          {isSignIn ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => onSwitchMode(isSignIn ? 'signup' : 'signin')}
            className="cursor-pointer font-semibold text-[#ff8a3d] hover:underline"
          >
            {isSignIn ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
