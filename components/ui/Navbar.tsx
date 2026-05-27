"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search, User, Menu, X, Home, BookOpen, Info, Mail, type LucideIcon, Mic2, Users, GraduationCap, Briefcase, Zap, Church, Fingerprint } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { name: "Home", href: "/", icon: Home },
  {
    name: "Services",
    href: "#",
    icon: BookOpen,
    children: [
      {
        name: "Public speaking training",
        href: "/services/public-speaking",
        icon: Mic2,
        description: "Master the art of stage presence and persuasive delivery."
      },
      {
        name: "Leadership development",
        href: "/services/leadership",
        icon: Users,
        description: "Cultivate the mindset and skills of impactful leaders."
      },
      {
        name: "Train-the-trainer programs",
        href: "/services/trainer-programs",
        icon: GraduationCap,
        description: "Equip your educators with world-class teaching methodologies."
      },
      {
        name: "Corporate communication coaching",
        href: "/services/corporate-coaching",
        icon: Briefcase,
        description: "Streamline team collaboration and professional clarity."
      },
      {
        name: "Youth leadership bootcamps",
        href: "/services/youth-leadership",
        icon: Zap,
        description: "Inspiring the next generation of visionary change-makers."
      },
      {
        name: "Ministry communication programs",
        href: "/services/ministry-communication",
        icon: Church,
        description: "Effectively share messages of faith with clarity and heart."
      },
      {
        name: "Personal brand development",
        href: "/services/personal-branding",
        icon: Fingerprint,
        description: "Define and project your unique professional identity."
      },
    ],
  },
  { name: "About", href: "/about", icon: Info },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gold/20 bg-black/80 backdrop-blur-md">
      {/* Primary Navbar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-lg border border-gold/30 transition-colors group-hover:border-gold">
            <Image
              src="/assets/logo.jpg"
              alt="iSpeak Logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-glacial text-lg sm:text-xl font-bold tracking-wider text-gold leading-none">
              iSPEAK
            </span>
            <span className="font-segoe text-[10px] sm:text-xs tracking-[0.2em] text-gold-light/80">
              Society
            </span>
          </div>
        </Link>

        {/* Desktop Search Bar (Center) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search services, articles..."
              className="w-full bg-white/5 border border-white/20 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          </div>
        </div>

        {/* Desktop Right Actions (Links, Profile, Hamburger) */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="font-segoe text-xs font-semibold text-foreground/70 transition-colors hover:text-gold uppercase tracking-widest"
                >
                  {item.name}
                  {item.children && (
                    <span className="ml-1 inline-block text-[10px] transition-transform group-hover:rotate-180">
                      ▼
                    </span>
                  )}
                </Link>

                {/* First Level Dropdown (Mega-menu style) */}
                {item.children && activeDropdown === item.name && (
                  <div className="absolute right-0 top-full w-[600px] pt-4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-2 gap-2 rounded-xl border border-gold/20 bg-black/95 p-4 shadow-2xl backdrop-blur-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="flex items-start gap-4 rounded-lg p-3 transition-all hover:bg-gold/10 group/item"
                        >
                          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/10 bg-gold/5 transition-colors group-hover/item:border-gold/30 group-hover/item:bg-gold/10">
                            {child.icon && <child.icon size={20} className="text-gold/60 transition-colors group-hover/item:text-gold" />}
                          </div>
                          <div className="space-y-1">
                            <p className="font-segoe text-sm font-semibold text-foreground/90 transition-colors group-hover/item:text-gold">
                              {child.name}
                            </p>
                            {child.description && (
                              <p className="font-segoe text-xs leading-relaxed text-foreground/40 transition-colors group-hover/item:text-foreground/60">
                                {child.description}
                              </p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="h-6 w-px bg-gold/20" />

          <div className="flex items-center gap-4">
            <Link href="/profile" className="text-gold/70 hover:text-gold transition-colors">
              <User size={20} />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gold/70 hover:text-gold transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Actions (Primary Navbar) */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Search Toggle/Input */}
          <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-32 sm:w-48' : 'w-8'}`}>
            {isSearchOpen ? (
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-white/10 border border-white/30 rounded-full py-1 pl-3 pr-8 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                autoFocus
                onBlur={() => setIsSearchOpen(false)}
              />
            ) : (
              <button onClick={() => setIsSearchOpen(true)} className="text-white p-1">
                <Search size={20} />
              </button>
            )}
            {isSearchOpen && (
              <Search size={14} className="absolute right-3 text-white/50" />
            )}
          </div>

          <Link href="/profile" className="text-gold p-1">
            <User size={20} />
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gold p-1 transition-transform active:scale-90"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Secondary Navbar (Links) */}
      <div className="md:hidden border-t border-gold/10 bg-black/40 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center px-4 h-16 gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center gap-1 transition-colors hover:text-gold group"
            >
              {item.icon && <item.icon size={18} className="text-gold/70 group-hover:text-gold" />}
              <span className="font-segoe text-[10px] font-bold tracking-widest text-foreground/70 group-hover:text-gold uppercase">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile & Desktop Multilevel Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[80px] z-40 bg-black/95 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="mx-auto max-w-7xl p-6 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {navItems.map((item) => (
                <div key={item.name} className="space-y-4">
                  <Link
                    href={item.href}
                    className="text-2xl md:text-3xl font-glacial font-bold text-gold hover:text-gold-light transition-colors uppercase tracking-widest"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.children && (
                    <div className="space-y-6 pl-4 border-l border-gold/20">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="flex items-start gap-4 group/mobile"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/10 bg-gold/5">
                            {child.icon && <child.icon size={20} className="text-gold/60" />}
                          </div>
                          <div className="space-y-1">
                            <p className="font-segoe text-lg font-semibold text-foreground/90 group-hover/mobile:text-gold transition-colors">
                              {child.name}
                            </p>
                            {child.description && (
                              <p className="font-segoe text-xs leading-relaxed text-foreground/40">
                                {child.description}
                              </p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-12 pt-12 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-gold font-glacial text-xl font-bold tracking-widest">iSPEAK Academy</p>
                <p className="text-foreground/40 text-sm">Empowering your voice, globally.</p>
              </div>
              <Link
                href="/enroll"
                className="w-full md:w-auto text-center rounded-lg border border-gold bg-gold/10 px-8 py-4 font-segoe text-sm font-semibold text-gold hover:bg-gold hover:text-black transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                ENROLL NOW
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
