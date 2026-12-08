import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Heart, Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";

type NavItem = { key: string; href: string; label: string };

const DesktopNavGroup = ({ id, label, items, currentPath }: {
  id: string;
  label: string;
  items: NavItem[];
  currentPath: string;
}) => {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <Button
        ref={trigger}
        type="button"
        variant={items.some(({ href }) => href === currentPath) ? "default" : "ghost"}
        className="text-sm transition-smooth flex items-center gap-1"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(value => !value)}
      >
        {label}
        <ChevronDown className="h-3 w-3" aria-hidden="true" />
      </Button>
      <ul
        id={id}
        hidden={!open}
        className="absolute top-full left-0 mt-1 bg-background border rounded-lg shadow-lg py-2 min-w-[180px] z-50"
      >
        {items.map(item => (
          <li key={item.key}>
            <Button asChild variant="ghost" className="w-full justify-start text-sm py-2 px-3 rounded-none hover:bg-muted">
              <Link to={item.href} aria-current={item.href === currentPath ? "page" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  const oneStopSupportItems = [
    { key: "schools", href: "/schools" },
    { key: "gaps", href: "/gaps" },
    { key: "diagnosis", href: "/diagnosis" },
    { key: "help", href: "/help" },
  ];

  const growthGardenItems = [
    { key: "socialGrowth", href: "/social-growth" },
    { key: "learningBridge", href: "/learning-bridge" },
    { key: "gameSpace", href: "/game-space" },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">{t('teamName')}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Button asChild variant={isActive("/") ? "default" : "ghost"} className="text-sm transition-smooth">
              <Link to="/" aria-current={isActive("/") ? "page" : undefined}>{t("home")}</Link>
            </Button>
            <DesktopNavGroup
              id="growth-navigation"
              label={t("growthGarden")}
              items={growthGardenItems.map(item => ({ ...item, label: t(item.key as any) }))}
              currentPath={location.pathname}
            />
            <DesktopNavGroup
              id="support-navigation"
              label={t("oneStopSupport")}
              items={oneStopSupportItems.map(item => ({ ...item, label: t(item.key as any) }))}
              currentPath={location.pathname}
            />
            <Button asChild variant={isActive("/community") ? "default" : "ghost"} className="text-sm transition-smooth">
              <Link to="/community" aria-current={isActive("/community") ? "page" : undefined}>{t("community")}</Link>
            </Button>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
              className="ml-2"
            >
              {t('language')}
            </Button>
            
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            aria-label={t("mainNavigation")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(value => !value)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
          <div id="mobile-navigation" hidden={!isMenuOpen} className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-background/95 backdrop-blur">
            <nav className="flex flex-col py-4 space-y-2">
              {/* Home Link */}
              <Button asChild variant={isActive("/") ? "default" : "ghost"}
                  className="w-full justify-start transition-smooth">
                <Link to="/"
                onClick={() => setIsMenuOpen(false)}>{t("home")}</Link>
              </Button>
              
              {/* Mobile Growth Garden Section */}
              <div className="px-3 pt-4">
                <div className="text-sm font-semibold text-muted-foreground mb-2">
                  {t('growthGarden')}
                </div>
                {growthGardenItems.map((item) => (
                  <Button asChild variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start transition-smooth pl-4"
                      size="sm">
                    <Link key={item.key}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}>{t(item.key as any)}</Link>
                  </Button>
                ))}
              </div>
              
              {/* Mobile One-Stop Support Section */}
              <div className="px-3 pt-4">
                <div className="text-sm font-semibold text-muted-foreground mb-2">
                  {t('oneStopSupport')}
                </div>
                {oneStopSupportItems.map((item) => (
                  <Button asChild variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start transition-smooth pl-4"
                      size="sm">
                    <Link key={item.key}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}>{t(item.key as any)}</Link>
                  </Button>
                ))}
              </div>
              
              {/* Community Link */}
              <Button asChild variant={isActive("/community") ? "default" : "ghost"}
                  className="w-full justify-start transition-smooth">
                <Link to="/community"
                onClick={() => setIsMenuOpen(false)}>{t("community")}</Link>
              </Button>
              
              {/* Mobile Language and Theme Controls */}
              <div className="flex gap-2 px-3 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                  className="flex-1"
                >
                  {t('language')}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="flex-1"
                >
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </Button>
              </div>
            </nav>
          </div>
      </div>
    </header>
  );
};

export default Header;