import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Github, Linkedin, ChevronDown, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { LeetCode } from './LeetCode';

const Navbar = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isTrayOpen, setIsTrayOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const navRef = useRef(null);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Education', href: '#experience' },
        { name: 'Certifications', href: '#certifications' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -35% 0px',
            threshold: 0.1,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        const sections = document.querySelectorAll('section[id]');
        sections.forEach((section) => observer.observe(section));

        return () => {
            window.removeEventListener('scroll', handleScroll);
            sections.forEach((section) => observer.unobserve(section));
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setIsTrayOpen(false);
                setIsOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsTrayOpen(false);
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // Build 5-day calendar strip centered on today (MacBook Nook style)
    const today = new Date();
    const monthLabel = today.toLocaleDateString('en-US', { month: 'short' });
    const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const weekDays = [-2, -1, 0, 1, 2].map((offset) => {
        const d = new Date(today);
        d.setDate(today.getDate() + offset);
        return {
            label: dayNames[d.getDay()],
            num: String(d.getDate()).padStart(2, '0'),
            isToday: offset === 0,
        };
    });

    const activeLinkObj = navLinks.find((l) => l.href.slice(1) === activeSection) || navLinks[0];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-5 md:px-4">
            <motion.nav
                ref={navRef}
                layout
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className={`pointer-events-auto relative w-full max-w-[calc(100%-16px)] md:w-auto md:min-w-[740px] lg:min-w-[920px] md:max-w-5xl bg-l-card dark:bg-dark-bg transition-all duration-300 ${
                    isTrayOpen || isOpen
                        ? 'rounded-b-[28px] md:rounded-b-[34px]'
                        : 'rounded-b-[24px] md:rounded-b-[28px]'
                } ${
                    scrolled || isTrayOpen || isOpen
                        ? 'shadow-[0_14px_40px_-10px_rgba(111,78,55,0.28)] dark:shadow-[0_14px_40px_-10px_rgba(0,240,255,0.22)]'
                        : 'shadow-[0_8px_30px_-8px_rgba(111,78,55,0.18)] dark:shadow-[0_8px_30px_-8px_rgba(0,240,255,0.14)]'
                }`}
            >
                {/* Left Concave Notch Ear */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 21 20"
                    preserveAspectRatio="none"
                    className={`pointer-events-none absolute top-0 fill-l-card dark:fill-dark-bg transition-all duration-300 ${
                        isTrayOpen || isOpen
                            ? '-left-[22px] w-[23px] h-[22px] md:-left-[30px] md:w-[31px] md:h-[30px]'
                            : '-left-[16px] w-[17px] h-[16px] md:-left-[20px] md:w-[21px] md:h-[20px]'
                    }`}
                >
                    <path d="M 0 0 L 21 0 L 21 20 L 20 20 A 20 20 0 0 0 0 0 Z" />
                </svg>

                {/* Right Concave Notch Ear */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 21 20"
                    preserveAspectRatio="none"
                    className={`pointer-events-none absolute top-0 fill-l-card dark:fill-dark-bg transition-all duration-300 ${
                        isTrayOpen || isOpen
                            ? '-right-[22px] w-[23px] h-[22px] md:-right-[30px] md:w-[31px] md:h-[30px]'
                            : '-right-[16px] w-[17px] h-[16px] md:-right-[20px] md:w-[21px] md:h-[20px]'
                    }`}
                >
                    <path d="M 21 0 L 0 0 L 0 20 L 1 20 A 20 20 0 0 1 21 0 Z" />
                </svg>
                {/* Main Compact Dynamic Island Row */}
                <div className="relative flex items-center justify-between gap-4 md:gap-6 px-5 md:px-8 py-3 md:py-3.5">
                    {/* Left: Logo */}
                    <div className="flex items-center gap-2.5 shrink-0">
                        <a
                            href="#home"
                            onClick={() => {
                                setIsOpen(false);
                                setIsTrayOpen(false);
                            }}
                            className="flex items-center justify-center rounded-full p-0.5 hover:scale-105 transition-transform"
                        >
                            <img
                                src={`${import.meta.env.BASE_URL}logo.png`}
                                alt="Logo"
                                className="w-7 h-7 md:w-8 md:h-8 object-contain dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                            />
                        </a>
                    </div>

                    {/* Mobile Centered Active Section Pill */}
                    <span className="md:hidden absolute left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full bg-l-accent/10 dark:bg-primary-cyan/10 text-l-accent dark:text-primary-cyan border border-l-accent/20 dark:border-primary-cyan/20 whitespace-nowrap">
                        {activeLinkObj.name}
                    </span>

                    {/* Center: Desktop Navigation Pills */}
                    <div className="hidden md:flex items-center gap-1.5 lg:gap-2 bg-black/[0.03] dark:bg-white/[0.04] px-2.5 py-1.5 rounded-full border border-black/5 dark:border-white/5">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.slice(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsTrayOpen(false)}
                                    className={`relative px-2.5 lg:px-3 py-1.5 text-xs lg:text-[13px] font-medium rounded-full transition-colors duration-200 ${
                                        isActive
                                            ? 'text-l-accent dark:text-primary-cyan font-semibold'
                                            : 'text-l-text-secondary/80 dark:text-gray-text hover:text-l-accent dark:hover:text-primary-cyan'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="islandActivePill"
                                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                            className="absolute inset-0 rounded-full bg-l-accent/15 dark:bg-primary-cyan/15 border border-l-accent/25 dark:border-primary-cyan/30 shadow-sm"
                                        />
                                    )}
                                    <span className="relative z-10">{link.name}</span>
                                </a>
                            );
                        })}
                    </div>

                    {/* Right: Nook Tray Toggle + ThemeToggle (Desktop) */}
                    <div className="hidden md:flex items-center gap-2 shrink-0">
                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setIsTrayOpen((prev) => !prev)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                                isTrayOpen
                                    ? 'bg-l-accent text-white border-l-accent dark:bg-primary-cyan dark:text-dark-bg dark:border-primary-cyan shadow-sm'
                                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-l-text-secondary dark:text-gray-200 border-black/5 dark:border-white/10 hover:border-l-accent/40 dark:hover:border-primary-cyan/40'
                            }`}
                            aria-expanded={isTrayOpen}
                            aria-label="Toggle Dynamic Island Tray"
                        >
                            <span>Nook</span>
                            <ChevronDown
                                size={13}
                                className={`transition-transform duration-300 ${isTrayOpen ? 'rotate-180' : ''}`}
                            />
                        </motion.button>

                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        <motion.button
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="p-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-l-text-primary dark:text-gray-100 border border-black/5 dark:border-white/10"
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? <X size={18} /> : <Menu size={18} />}
                        </motion.button>
                    </div>
                </div>

                {/* Desktop Expanded MacBook Nook / Dynamic Island Tray */}
                <AnimatePresence>
                    {isTrayOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="hidden md:block overflow-hidden"
                        >
                            <div className="px-6 pb-5 pt-2 border-t border-l-border/25 dark:border-white/10">
                                <div className="grid grid-cols-3 gap-4 items-stretch">
                                    {/* Left: Profile & Live Status */}
                                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-l-border/25 dark:border-white/10">
                                        <img
                                            src={`${import.meta.env.BASE_URL}logo.png`}
                                            alt="Parasa Balaji Sri Ram"
                                            className="w-10 h-10 rounded-xl object-contain bg-l-card dark:bg-card-dark p-1 border border-l-border/30 dark:border-white/10 shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold text-l-text-primary dark:text-white truncate">
                                                Parasa Balaji Sri Ram
                                            </p>
                                            <div className="flex items-center gap-1.5 mt-0.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                                                <span className="text-[11px] leading-tight text-l-text-secondary/75 dark:text-gray-400">
                                                    Open to Software Engineer opportunities
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Center: MacBook Nook Calendar Strip */}
                                    <div className="flex items-center justify-center p-3 rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-l-border/25 dark:border-white/10">
                                        <div className="flex items-center gap-2.5">
                                            <span className="text-sm font-bold text-l-text-primary dark:text-white mr-1">
                                                {monthLabel}
                                            </span>
                                            {weekDays.map((day) => (
                                                <div
                                                    key={day.num}
                                                    className={`flex flex-col items-center px-1.5 py-0.5 rounded-lg ${
                                                        day.isToday
                                                            ? 'bg-l-accent text-white dark:bg-primary-cyan dark:text-dark-bg font-bold shadow-sm'
                                                            : 'text-l-text-secondary/60 dark:text-gray-400'
                                                    }`}
                                                >
                                                    <span className="text-[8px] tracking-wider leading-none">
                                                        {day.label}
                                                    </span>
                                                    <span className="text-xs leading-tight mt-0.5">
                                                        {day.num}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right: Social Links & Let's Talk */}
                                    <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-l-border/25 dark:border-white/10">
                                        <div className="flex items-center gap-1.5">
                                            <a
                                                href="https://github.com/Balaji-Sri-Ram"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-xl bg-black/5 dark:bg-white/10 text-l-text-secondary dark:text-gray-300 hover:bg-l-accent/15 dark:hover:bg-primary-cyan/20 hover:text-l-accent dark:hover:text-primary-cyan transition-colors"
                                                aria-label="GitHub"
                                            >
                                                <Github size={16} />
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/in/balaji-sri-ram-parasa/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-xl bg-black/5 dark:bg-white/10 text-l-text-secondary dark:text-gray-300 hover:bg-l-accent/15 dark:hover:bg-primary-cyan/20 hover:text-l-accent dark:hover:text-primary-cyan transition-colors"
                                                aria-label="LinkedIn"
                                            >
                                                <Linkedin size={16} />
                                            </a>
                                            <a
                                                href="https://leetcode.com/u/ramu_parasa/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group/icon p-2 rounded-xl bg-black/5 dark:bg-white/10 text-l-text-secondary dark:text-gray-300 hover:bg-l-accent/15 dark:hover:bg-primary-cyan/20 hover:text-l-accent dark:hover:text-primary-cyan transition-colors"
                                                aria-label="LeetCode"
                                            >
                                                <LeetCode size={16} />
                                            </a>
                                        </div>

                                        <div className="w-[1px] h-6 bg-l-border/50 dark:bg-white/15 shrink-0" />

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsTrayOpen(false);
                                                setTimeout(() => {
                                                    const contactEl = document.getElementById('contact');
                                                    if (contactEl) {
                                                        const top = contactEl.getBoundingClientRect().top + window.scrollY;
                                                        window.scrollTo({ top, behavior: 'smooth' });
                                                    }
                                                }, 50);
                                            }}
                                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-l-accent hover:bg-l-accent-hover text-white dark:bg-primary-cyan dark:text-dark-bg dark:hover:bg-primary-cyan/90 transition-colors shadow-sm shrink-0 cursor-pointer"
                                        >
                                            <Mail size={14} />
                                            <span>Let&apos;s Talk</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Mobile Expanded Dynamic Island Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="px-4 pb-5 pt-2 border-t border-l-border/25 dark:border-white/10">
                                <div className="grid grid-cols-2 gap-2">
                                    {navLinks.map((link) => {
                                        const isActive = activeSection === link.href.slice(1);
                                        return (
                                            <button
                                                type="button"
                                                key={link.name}
                                                onClick={() => {
                                                    const targetId = link.href.slice(1);
                                                    setIsOpen(false);
                                                    setTimeout(() => {
                                                        const el = document.getElementById(targetId);
                                                        if (el) {
                                                            const top = el.getBoundingClientRect().top + window.scrollY;
                                                            window.scrollTo({ top, behavior: 'smooth' });
                                                        }
                                                    }, 50);
                                                }}
                                                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium text-center transition-all cursor-pointer ${
                                                    isActive
                                                        ? 'bg-l-accent text-white dark:bg-primary-cyan dark:text-dark-bg font-semibold shadow-sm'
                                                        : 'bg-white/60 dark:bg-white/[0.05] text-l-text-secondary dark:text-gray-200 hover:bg-l-accent/10 dark:hover:bg-primary-cyan/15'
                                                }`}
                                            >
                                                {link.name}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Mobile Status Footer */}
                                <div className="mt-3 pt-3 border-t border-l-border/20 dark:border-white/10 flex items-center justify-center">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[11px] text-l-text-secondary/80 dark:text-gray-400">
                                            Open to Software Engineer opportunities
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </header>
    );
};

export default Navbar;
