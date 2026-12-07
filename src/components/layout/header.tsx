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
  { href: '/how-it-works', label: 'How it works' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/pricing', label: 'Pricing' },
] as const;

const SUPPORT_LINK = { href: '/contact', label: 'Support' };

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
}: {
  href: string;
  label: string;
  pathname: string;
  onClick?: () => void;
  className?: string;
}) {
  const isCurrent = href === pathname;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrent ? 'page' : undefined}
      className={`rounded-lg font-medium transition-colors hover:text-[#6B4FE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        isCurrent ? 'text-[#6B4FE0]' : 'text-[#3B4766]'
      } ${className}`}
    >
      {label}
    </Link>
  );
}

function NavigationGroup({
  label,
  links,
  pathname,
}: {
  label: string;
  links: { href: string; label: string; desc: string }[];
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = links.some(({ href }) => isCurrentPath(pathname, href));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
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
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors hover:text-[#6B4FE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
          active || open ? 'text-[#6B4FE0]' : 'text-[#3B4766]'
        }`}
      >
        {label}
        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[#E4E7F0] bg-white p-2 shadow-[0_16px_40px_rgba(15,27,61,0.12)]">
          {links.map(({ href, label: itemLabel, desc }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F2FF]"
            >
              <span className="block text-sm font-semibold text-[#0F1B3D]">{itemLabel}</span>
              <span className="block text-xs text-[#6B7694]">{desc}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { session, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const isAuthenticated = !!session?.accessToken && !isLoading;

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <header className="mx-auto max-w-[1320px] rounded-full border border-[#E4E7F0]/90 bg-white/92 shadow-[0_6px_24px_rgba(15,27,61,0.06)] backdrop-blur-md transition-shadow duration-300">
        <div className="flex h-[62px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="VEYRA home" className="flex shrink-0 items-center gap-2.5">
          <VeyraLogo size="sm" />
          <span className="text-xl font-bold tracking-tight text-[#0B1330]">VEYRA</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
          <NavigationGroup label="Product" links={PRODUCT_LINKS} pathname={pathname} />
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#E4E7F0]" />
          {PRIMARY_LINKS.map(({ href, label }) => (
            <NavigationLink
              key={href}
              href={href}
              label={label}
              pathname={pathname}
              className="px-2.5 py-2 text-[13px]"
            />
          ))}
          <NavigationGroup label="Resources" links={RESOURCE_LINKS} pathname={pathname} />
          <NavigationLink
            href={SUPPORT_LINK.href}
            label={SUPPORT_LINK.label}
            pathname={pathname}
            className="px-2.5 py-2 text-[13px]"
          />
        </nav>

        <div className="hidden shrink-0 items-center gap-2 min-[700px]:flex lg:gap-3">
          {!isLoading && (isAuthenticated ? (
            <>
              <Link href="/download">
                <Button variant="outline" size="sm" className="h-9 rounded-[10px] border-[#E4E7F0] px-3.5 text-[13px] font-medium text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#6B4FE0]">
                  Download
                </Button>
              </Link>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((open) => !open)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7F0] bg-white transition-colors hover:bg-[#F7F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label="Open account menu"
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
                      className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#E4E7F0] bg-white shadow-lg"
                    >
                      <div className="space-y-1 border-b border-[#E4E7F0] p-4">
                        <p className="break-all text-sm font-medium text-[#0F1B3D]">{session?.user?.email}</p>
                        <p className="text-xs text-[#6B7694]">
                          {session?.user?.emailConfirmed ? 'Verified' : 'Unverified'}
                        </p>
                      </div>
                      <div className="space-y-1 p-2">
                        <Link
                          href="/dashboard"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#0F1B3D] hover:bg-[#F5F2FF]"
                        >
                          <User aria-hidden="true" className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#0F1B3D] hover:bg-[#F5F2FF]"
                        >
                          <Settings aria-hidden="true" className="h-4 w-4" /> Settings
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            logout();
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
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
                className="inline-flex h-9 items-center rounded-[10px] border border-[#E4E7F0] px-3.5 text-[13px] font-medium text-[#0F1B3D] transition-colors hover:border-[#6B4FE0] hover:text-[#6B4FE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Download
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm" className="h-9 rounded-[10px] border-[#E4E7F0] px-4 text-[13px] font-medium text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#6B4FE0]">
                  Sign in
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="h-9 rounded-[10px] bg-[#6B4FE0] px-4 text-[13px] font-semibold text-white hover:bg-[#5638C4]">
                  Get VEYRA <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-[#3B4766] transition-colors hover:bg-[#F7F8FC] hover:text-[#0F1B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:hidden"
          aria-label={mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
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
            className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[calc(100vh-84px)] overflow-y-auto rounded-2xl border border-[#E4E7F0] bg-white px-5 py-4 shadow-xl min-[700px]:px-8 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-[#6B7694]">Product</p>
              {PRODUCT_LINKS.map(({ href, label }) => (
                <NavigationLink
                  key={href}
                  href={href}
                  label={label}
                  pathname={pathname}
                  onClick={closeMobileMenu}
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
                  className="block px-3 py-2.5 text-sm"
                />
              ))}
              <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-[#6B7694]">Resources</p>
              {RESOURCE_LINKS.map(({ href, label }) => (
                <NavigationLink
                  key={href}
                  href={href}
                  label={label}
                  pathname={pathname}
                  onClick={closeMobileMenu}
                  className="block px-3 py-2.5 text-sm"
                />
              ))}
            </nav>
            {!isLoading && (
              <div className="mt-3 space-y-2 border-t border-[#E4E7F0] pt-3">
                {isAuthenticated ? (
                  <>
                    <Link href="/dashboard" onClick={closeMobileMenu} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#3B4766] hover:bg-[#F5F2FF]">Dashboard</Link>
                    <Link href="/dashboard/settings" onClick={closeMobileMenu} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#3B4766] hover:bg-[#F5F2FF]">Settings</Link>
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
                    <Link href="/login" onClick={closeMobileMenu} className="block rounded-lg border border-[#E4E7F0] px-3 py-2.5 text-center text-sm font-medium text-[#0F1B3D] hover:bg-[#F7F8FC]">Sign in</Link>
                    <Link href="/register" onClick={closeMobileMenu} className="block rounded-lg bg-[#6B4FE0] px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#5638C4]">Get VEYRA</Link>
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
