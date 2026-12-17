'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui';
import { ArrowRight, ChevronDown, LogOut, Menu, Settings, User, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { VeyraLogo } from '@/components/marketing/logo';

const PRODUCT_LINKS = [
  { href: '/features', label: 'Product overview', desc: 'All desktop capabilities' },
  { href: '/live-copilot', label: 'Live Copilot', desc: 'Visible, user-controlled overlay' },
  { href: '/features#practice-studio', label: 'Practice Studio', desc: 'Structured interview rehearsal' },
  { href: '/ai-configuration', label: 'AI configuration', desc: 'Cloud, BYOK & Local models' },
];

const RESOURCE_LINKS = [
  { href: '/faq', label: 'FAQ', desc: 'Common questions & answers' },
  { href: '/download', label: 'Downloads', desc: 'Windows, macOS & Linux' },
  { href: '/about', label: 'About VEYRA', desc: 'Our privacy-first mission' },
];

const PRIMARY_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/pricing', label: 'Pricing' },
] as const;

const SUPPORT_LINK = { href: '/contact', label: 'Support' };

export type HeaderTheme = 'light' | 'dark';

const tones = {
  light: {
    pill: 'border-[#E4E7F0]/80 bg-white/[0.85] text-[#0F1B3D] shadow-[0_6px_24px_rgba(15,27,61,0.06)]',
    pillScrolled:
      'border-[#DDE1EC] bg-white/95 text-[#0F1B3D] shadow-[0_12px_34px_rgba(15,27,61,0.10)]',
    brand: 'text-[#0B1330]',
    link: 'text-[#3B4766] hover:text-[#5638C4]',
    linkActive: 'bg-[#F5F2FF] text-[#5638C4]',
    divider: 'bg-[#E4E7F0]',
    iconButton: 'text-[#3B4766] hover:bg-[#F7F8FC] hover:text-[#0F1B3D]',
    outline:
      'border-[#E4E7F0] text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4] hover:bg-white',
    menu:
      'border-[#E4E7F0] bg-white text-[#0F1B3D] shadow-[0_18px_44px_rgba(15,27,61,0.14)]',
    menuMuted: 'text-[#6B7694]',
    menuHover: 'hover:bg-[#F5F2FF]',
    menuDivider: 'border-[#E4E7F0]',
    menuButton: 'text-[#3B4766] hover:bg-[#F7F8FC]',
    mobilePanel: 'border-[#E4E7F0] bg-white',
    mobileGroup: 'text-[#6B7694]',
    mobileText: 'text-[#3B4766]',
    mobileSignIn: 'border-[#E4E7F0] text-[#0F1B3D] hover:bg-[#F7F8FC]',
  },
  dark: {
    pill: 'border-white/[0.12] bg-[#0B1330]/[0.55] text-white shadow-[0_8px_30px_rgba(3,8,24,0.28)]',
    pillScrolled:
      'border-white/15 bg-[#0B1330]/[0.94] text-white shadow-[0_14px_38px_rgba(3,8,24,0.38)]',
    brand: 'text-white',
    link: 'text-[#D3D8EA] hover:text-white',
    linkActive: 'bg-white/10 text-white',
    divider: 'bg-white/[0.15]',
    iconButton: 'text-[#D3D8EA] hover:bg-white/10 hover:text-white',
    outline:
      'border-white/20 !bg-transparent text-white hover:border-[#C6BDFB] hover:!bg-white/10 hover:text-white',
    menu: 'border-white/[0.12] bg-[#111B3B] text-white shadow-[0_18px_44px_rgba(0,0,0,0.42)]',
    menuMuted: 'text-[#AEB7CE]',
    menuHover: 'hover:bg-white/10',
    menuDivider: 'border-white/10',
    menuButton: 'text-[#D3D8EA] hover:bg-white/10',
    mobilePanel: 'border-white/[0.12] bg-[#0B1330] text-white',
    mobileGroup: 'text-[#9AA1B8]',
    mobileText: 'text-[#D3D8EA]',
    mobileSignIn: 'border-white/20 text-white hover:bg-white/10',
  },
} as const;

function isCurrentPath(pathname: string, href: string) {
  const [route] = href.split('#');
  return pathname === route;
}

function NavigationLink({
  href,
  label,
  pathname,
  onClick,
  className = '',
  theme,
}: {
  href: string;
  label: string;
  pathname: string;
  onClick?: () => void;
  className?: string;
  theme: HeaderTheme;
}) {
  const isCurrent = isCurrentPath(pathname, href);
  const tone = tones[theme];

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrent ? 'page' : undefined}
      className={`rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] focus-visible:ring-offset-2 ${
        theme === 'dark' ? 'focus-visible:ring-offset-[#0B1330]' : 'focus-visible:ring-offset-white'
      } ${isCurrent ? tone.linkActive : tone.link} ${className}`}
    >
      {label}
    </Link>
  );
}

function NavigationGroup({
  label,
  links,
  pathname,
  theme,
}: {
  label: string;
  links: { href: string; label: string; desc: string }[];
  pathname: string;
  theme: HeaderTheme;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = links.some(({ href }) => isCurrentPath(pathname, href));
  const tone = tones[theme];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] focus-visible:ring-offset-2 ${
          theme === 'dark' ? 'focus-visible:ring-offset-[#0B1330]' : 'focus-visible:ring-offset-white'
        } ${active || open ? tone.linkActive : tone.link}`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className={`absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border p-2 ${tone.menu}`}>
          {links.map(({ href, label: itemLabel, desc }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-3 py-2.5 transition-colors ${tone.menuHover}`}
            >
              <span className="block text-sm font-semibold">{itemLabel}</span>
              <span className={`block text-xs ${tone.menuMuted}`}>{desc}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header({ theme = 'light' }: { theme?: HeaderTheme }) {
  const { session, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isAuthenticated = !!session?.accessToken && !isLoading;
  const tone = tones[theme];
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccountMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <header
        className={`pointer-events-auto relative mx-auto max-w-[1320px] rounded-full border backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled ? tone.pillScrolled : tone.pill
        }`}
      >
        <div className="flex h-[62px] items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="VEYRA home"
            className={`flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] focus-visible:ring-offset-2 ${
              isDark ? 'focus-visible:ring-offset-[#0B1330]' : 'focus-visible:ring-offset-white'
            }`}
          >
            <VeyraLogo size="sm" />
            <span className={`text-xl font-bold tracking-tight ${tone.brand}`}>VEYRA</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
            <NavigationGroup label="Product" links={PRODUCT_LINKS} pathname={pathname} theme={theme} />
            <span aria-hidden="true" className={`mx-1 h-4 w-px ${tone.divider}`} />
            {PRIMARY_LINKS.map(({ href, label }) => (
              <NavigationLink
                key={href}
                href={href}
                label={label}
                pathname={pathname}
                theme={theme}
                className="px-2.5 py-2 text-[13px]"
              />
            ))}
            <NavigationGroup label="Resources" links={RESOURCE_LINKS} pathname={pathname} theme={theme} />
            <NavigationLink
              href={SUPPORT_LINK.href}
              label={SUPPORT_LINK.label}
              pathname={pathname}
              theme={theme}
              className="px-2.5 py-2 text-[13px]"
            />
          </nav>

          <div className="hidden shrink-0 items-center gap-2 min-[700px]:flex lg:gap-3">
            {!isLoading &&
              (isAuthenticated ? (
                <>
                  <Link href="/dashboard">
                    <Button
                      size="sm"
                      className={`h-9 rounded-full px-4 text-[13px] font-semibold text-white ${
                        isDark ? 'bg-[#8B78F1] hover:bg-[#7660E8]' : 'bg-[#6B4FE0] hover:bg-[#5638C4]'
                      }`}
                    >
                      Open VEYRA
                    </Button>
                  </Link>
                  <div className="relative" ref={accountRef}>
                    <button
                      type="button"
                      onClick={() => setAccountMenuOpen((open) => !open)}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] ${
                        isDark
                          ? 'border-white/20 bg-white/10 hover:bg-white/[0.15]'
                          : 'border-[#E4E7F0] bg-white hover:bg-[#F7F8FC]'
                      }`}
                      aria-label={
                        session?.user?.email
                          ? `Open account menu for ${session.user.email}`
                          : 'Open account menu'
                      }
                      aria-expanded={accountMenuOpen}
                      aria-controls="account-navigation"
                    >
                      <Avatar size="sm" alt={session?.user?.email || 'User'} />
                    </button>
                    <AnimatePresence>
                      {accountMenuOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: reduceMotion ? 0 : 0.14 }}
                          id="account-navigation"
                          className={`absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border ${tone.menu}`}
                        >
                          <div className={`space-y-1 border-b p-4 ${tone.menuDivider}`}>
                            <p className="break-all text-sm font-medium">{session?.user?.email}</p>
                            <p className={`text-xs ${tone.menuMuted}`}>
                              {session?.user?.emailConfirmed ? 'Verified' : 'Unverified'}
                            </p>
                          </div>
                          <div className="space-y-1 p-2">
                            <Link
                              href="/dashboard"
                              onClick={() => setAccountMenuOpen(false)}
                              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${tone.menuButton}`}
                            >
                              <User aria-hidden="true" className="h-4 w-4" /> Dashboard
                            </Link>
                            <Link
                              href="/dashboard/settings"
                              onClick={() => setAccountMenuOpen(false)}
                              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${tone.menuButton}`}
                            >
                              <Settings aria-hidden="true" className="h-4 w-4" /> Settings
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                setAccountMenuOpen(false);
                                logout();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
                            >
                              <LogOut aria-hidden="true" className="h-4 w-4" /> Sign out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/download"
                    className={`inline-flex h-9 items-center rounded-full border px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] focus-visible:ring-offset-2 ${
                      isDark ? 'focus-visible:ring-offset-[#0B1330]' : 'focus-visible:ring-offset-white'
                    } ${tone.outline}`}
                  >
                    Download
                  </Link>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      size="sm"
                      className={`h-9 rounded-full px-4 text-[13px] font-medium ${tone.outline}`}
                    >
                      Sign in
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button
                      size="sm"
                      className={`h-9 rounded-full px-4 text-[13px] font-semibold text-white ${
                        isDark ? 'bg-[#8B78F1] hover:bg-[#7660E8]' : 'bg-[#6B4FE0] hover:bg-[#5638C4]'
                      }`}
                    >
                      Get VEYRA <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </>
              ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B78F1] lg:hidden ${tone.iconButton}`}
            aria-label={mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              id="mobile-navigation"
              className={`absolute left-0 right-0 top-full z-50 mt-2 max-h-[calc(100vh-84px)] overflow-y-auto rounded-2xl border px-5 py-4 shadow-2xl min-[700px]:px-8 lg:hidden ${tone.mobilePanel}`}
            >
              <nav aria-label="Mobile navigation" className="space-y-1">
                <p className={`px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide ${tone.mobileGroup}`}>
                  Product
                </p>
                {PRODUCT_LINKS.map(({ href, label }) => (
                  <NavigationLink
                    key={href}
                    href={href}
                    label={label}
                    pathname={pathname}
                    onClick={closeMobileMenu}
                    theme={theme}
                    className="block px-3 py-2.5 text-sm"
                  />
                ))}
                {[...PRIMARY_LINKS, SUPPORT_LINK].map(({ href, label }) => (
                  <NavigationLink
                    key={href}
                    href={href}
                    label={label}
                    pathname={pathname}
                    onClick={closeMobileMenu}
                    theme={theme}
                    className="block px-3 py-2.5 text-sm"
                  />
                ))}
                <p className={`px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide ${tone.mobileGroup}`}>
                  Resources
                </p>
                {RESOURCE_LINKS.map(({ href, label }) => (
                  <NavigationLink
                    key={href}
                    href={href}
                    label={label}
                    pathname={pathname}
                    onClick={closeMobileMenu}
                    theme={theme}
                    className="block px-3 py-2.5 text-sm"
                  />
                ))}
              </nav>
              {!isLoading && (
                <div className={`mt-3 space-y-2 border-t pt-3 ${tone.menuDivider}`}>
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={closeMobileMenu}
                        className={`block rounded-full px-3 py-2.5 text-center text-sm font-semibold text-white ${
                          isDark ? 'bg-[#8B78F1] hover:bg-[#7660E8]' : 'bg-[#6B4FE0] hover:bg-[#5638C4]'
                        }`}
                      >
                        Open VEYRA
                      </Link>
                      <p className="px-3 pt-2 text-xs text-muted-foreground break-all">
                        Signed in as {session?.user?.email || 'your account'}
                      </p>
                      <Link
                        href="/dashboard"
                        onClick={closeMobileMenu}
                        className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${tone.mobileText} ${tone.menuHover}`}
                      >
                        Dashboard
                      </Link>
                      <Link
                        href="/dashboard/settings"
                        onClick={closeMobileMenu}
                        className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${tone.mobileText} ${tone.menuHover}`}
                      >
                        Settings
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          closeMobileMenu();
                          logout();
                        }}
                        className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-destructive hover:bg-destructive/10"
                      >
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={closeMobileMenu}
                        className={`block rounded-full border px-3 py-2.5 text-center text-sm font-medium ${tone.mobileSignIn}`}
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/register"
                        onClick={closeMobileMenu}
                        className={`block rounded-full px-3 py-2.5 text-center text-sm font-semibold text-white ${
                          isDark ? 'bg-[#8B78F1] hover:bg-[#7660E8]' : 'bg-[#6B4FE0] hover:bg-[#5638C4]'
                        }`}
                      >
                        Get VEYRA
                      </Link>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
