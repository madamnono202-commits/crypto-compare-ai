import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, X, TrendingUp, ChevronDown, Calculator, DollarSign, Shield, BookOpen, Newspaper, GraduationCap, Gift, BarChart3, Layers } from 'lucide-react';

const announcements = [
  '🎁 Bybit is offering $100 for new signups · Claim Now →',
  '🔥 Bitcoin hits new all-time high — Compare exchange fees now',
  '⚡ New: AI-powered exchange recommendations — Try it free',
];

const toolsDropdown = [
  { label: 'Fee Calculator', href: '/tools/fee-calculator', icon: Calculator, desc: 'Compare trading fees across exchanges' },
  { label: 'Profit Calculator', href: '/tools/profit-calculator', icon: DollarSign, desc: 'Calculate potential trading profits' },
  { label: 'DCA Calculator', href: '/tools/dca-calculator', icon: BarChart3, desc: 'Plan dollar-cost averaging strategies' },
  { label: 'Converter', href: '/tools/converter', icon: Layers, desc: 'Convert between 100+ cryptocurrencies' },
];

const resourcesDropdown = [
  { label: 'Blog', href: '/blog', icon: BookOpen, desc: 'Expert articles & exchange reviews' },
  { label: 'News', href: '/news', icon: Newspaper, desc: 'Latest crypto market updates' },
  { label: 'Learn', href: '/learn', icon: GraduationCap, desc: 'Crypto education for all levels' },
  { label: 'Glossary', href: '/glossary', icon: BookOpen, desc: 'Crypto terms & definitions' },
  { label: 'Staking', href: '/staking', icon: Shield, desc: 'Compare staking rewards' },
  { label: 'Offers', href: '/offers', icon: Gift, desc: 'Exclusive exchange bonuses' },
];

export default function CryptoHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIdx((i) => (i + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleDropdownEnter = (name: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(name);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const navLinks = [
    { label: 'Compare', href: '/compare' },
    { label: 'Exchanges', href: '/exchanges' },
    { label: 'Prices', href: '/prices' },
    { label: 'Fees', href: '/fees' },
  ];

  const mobileNavLinks = [
    { label: 'Compare', href: '/compare' },
    { label: 'Exchanges', href: '/exchanges' },
    { label: 'Prices', href: '/prices' },
    { label: 'Fees', href: '/fees' },
    { label: 'Offers', href: '/offers' },
    { label: 'Staking', href: '/staking' },
    { label: 'Blog', href: '/blog' },
    { label: 'News', href: '/news' },
    { label: 'Learn', href: '/learn' },
    { label: 'Glossary', href: '/glossary' },
    { label: 'Fee Calculator', href: '/tools/fee-calculator' },
    { label: 'Profit Calculator', href: '/tools/profit-calculator' },
    { label: 'DCA Calculator', href: '/tools/dca-calculator' },
    { label: 'Converter', href: '/tools/converter' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-center py-2 px-4 text-xs sm:text-sm relative z-50">
          <span className="transition-opacity duration-500">{announcements[announcementIdx]}</span>
          <button
            onClick={() => setAnnouncementVisible(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <TrendingUp className="w-7 h-7 text-blue-600 group-hover:text-blue-700 transition-colors" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Crypto<span className="text-blue-600">Compare</span>
                <span className="text-blue-400 text-xs ml-0.5">AI</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    location.pathname === link.href ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Tools Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownEnter('tools')}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className={`text-sm font-medium transition-colors hover:text-blue-600 flex items-center gap-1 ${
                    location.pathname.startsWith('/tools') ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Tools <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'tools' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'tools' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                      {toolsDropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="flex items-start gap-3 px-4 py-3 hover:bg-blue-50 transition-colors"
                        >
                          <item.icon size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{item.label}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownEnter('resources')}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className={`text-sm font-medium transition-colors hover:text-blue-600 flex items-center gap-1 ${
                    ['/blog', '/news', '/learn', '/glossary', '/staking', '/offers'].some(p => location.pathname.startsWith(p)) ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Resources <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'resources' && (
                  <div className="absolute top-full right-0 pt-2 w-72">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                      {resourcesDropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="flex items-start gap-3 px-4 py-3 hover:bg-blue-50 transition-colors"
                        >
                          <item.icon size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{item.label}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Right */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                <Search size={20} />
              </button>
              <button className="hidden sm:block p-2 text-gray-500 hover:text-blue-600 transition-colors relative">
                <Bell size={20} />
              </button>
              <button className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                Log In
              </button>
              <button className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                Sign Up
              </button>
              <button
                className="lg:hidden p-2 text-gray-500"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl max-h-[80vh] overflow-y-auto">
            <nav className="px-4 py-6 space-y-1">
              {mobileNavLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                    location.pathname === link.href
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 mt-4 flex gap-3">
                <button className="flex-1 py-3 border border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition-colors text-gray-700">
                  Log In
                </button>
                <button className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                  Sign Up
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
