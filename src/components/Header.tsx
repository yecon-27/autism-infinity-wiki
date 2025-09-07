import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Heart, Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOneStopSupportOpen, setIsOneStopSupportOpen] = useState(false);
  const [isGrowthGardenOpen, setIsGrowthGardenOpen] = useState(false);
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  const navigation = [
    { key: "home", href: "/" },
  ];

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

  const isActiveOneStopSupport = oneStopSupportItems.some(item => location.pathname === item.href);
  const isActiveGrowthGarden = growthGardenItems.some(item => location.pathname === item.href);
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
            {/* Home */}
            <Link key="home" to="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                className="text-sm transition-smooth"
              >
                {t("home")}
              </Button>
            </Link>
            
            {/* Growth Garden Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsGrowthGardenOpen(true)}
              onMouseLeave={() => setIsGrowthGardenOpen(false)}
            >
              <Button
                variant={isActiveGrowthGarden ? "default" : "ghost"}
                className="text-sm transition-smooth flex items-center gap-1"
              >
                {t('growthGarden')}
                <ChevronDown className="h-3 w-3" />
              </Button>
              
              {/* Dropdown Menu */}
              <div className={`absolute top-full left-0 mt-1 bg-background border rounded-lg shadow-lg py-2 min-w-[180px] z-50 transition-all duration-200 ${isGrowthGardenOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {growthGardenItems.map((item) => (
                  <Link 
                    key={item.key} 
                    to={item.href}
                    className="block"
                    onClick={() => setIsGrowthGardenOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-sm py-2 px-3 rounded-none hover:bg-muted"
                    >
                      {t(item.key as any)}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* One-Stop Support Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsOneStopSupportOpen(true)}
              onMouseLeave={() => setIsOneStopSupportOpen(false)}
            >
              <Button
                variant={isActiveOneStopSupport ? "default" : "ghost"}
                className="text-sm transition-smooth flex items-center gap-1"
              >
                {t('oneStopSupport')}
                <ChevronDown className="h-3 w-3" />
              </Button>
              
              {/* Dropdown Menu */}
              <div className={`absolute top-full left-0 mt-1 bg-background border rounded-lg shadow-lg py-2 min-w-[180px] z-50 transition-all duration-200 ${isOneStopSupportOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {oneStopSupportItems.map((item) => (
                  <Link 
                    key={item.key} 
                    to={item.href}
                    className="block"
                    onClick={() => setIsOneStopSupportOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-sm py-2 px-3 rounded-none hover:bg-muted"
                    >
                      {t(item.key as any)}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Community Link */}
            <Link to="/community">
              <Button
                variant={isActive("/community") ? "default" : "ghost"}
                className="text-sm transition-smooth"
              >
                {t("community")}
              </Button>
            </Link>
            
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
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background/95 backdrop-blur">
            <nav className="flex flex-col py-4 space-y-2">
              {/* Home Link */}
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  variant={isActive("/") ? "default" : "ghost"}
                  className="w-full justify-start transition-smooth"
                >
                  {t("home")}
                </Button>
              </Link>
              
              {/* Mobile Growth Garden Section */}
              <div className="px-3 pt-4">
                <div className="text-sm font-semibold text-muted-foreground mb-2">
                  {t('growthGarden')}
                </div>
                {growthGardenItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start transition-smooth ml-4"
                      size="sm"
                    >
                      {t(item.key as any)}
                    </Button>
                  </Link>
                ))}
              </div>
              
              {/* Mobile One-Stop Support Section */}
              <div className="px-3 pt-4">
                <div className="text-sm font-semibold text-muted-foreground mb-2">
                  {t('oneStopSupport')}
                </div>
                {oneStopSupportItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start transition-smooth ml-4"
                      size="sm"
                    >
                      {t(item.key as any)}
                    </Button>
                  </Link>
                ))}
              </div>
              
              {/* Community Link */}
              <Link
                to="/community"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  variant={isActive("/community") ? "default" : "ghost"}
                  className="w-full justify-start transition-smooth"
                >
                  {t("community")}
                </Button>
              </Link>
              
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
        )}
      </div>
    </header>
  );
};

export default Header;