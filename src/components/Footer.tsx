import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, language } = useTranslation();

  const links = [
    { key: "home", href: "/" },
    { key: "products", href: "/products" },
    { key: "community", href: "/community" },
    { key: "schools", href: "/schools" },
    { key: "gaps", href: "/gaps" },
    { key: "diagnosis", href: "/diagnosis" },
    { key: "help", href: "/help" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Heart className="h-4 w-4" />
              </div>
              <span className="text-xl font-bold">{t("neuroCare")}</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              {t("footerDescription")}
            </p>
            <div className="text-sm text-primary-foreground/60">
              © {currentYear} {t("copyright")}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t("quickNav")}</h3>
            <div className="space-y-3">
              <div className="mb-3">
                <div className="text-sm font-medium text-primary-foreground/80 mb-1">{t('oneStopSupport')}</div>
                <div className="ml-2 space-y-1">
                  <Link
                    to="/schools"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('schools')}
                  </Link>
                  <Link
                    to="/gaps"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('gaps')}
                  </Link>
                  <Link
                    to="/diagnosis"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('diagnosis')}
                  </Link>
                  <Link
                    to="/help"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('help')}
                  </Link>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-sm font-medium text-primary-foreground/80 mb-1">{t('growthGarden')}</div>
                <div className="ml-2 space-y-1">
                  <Link
                    to="/social-growth"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('socialGrowth')}
                  </Link>
                  <Link
                    to="/learning-bridge"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('learningBridge')}
                  </Link>
                  <Link
                    to="/game-space"
                    className="block text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {t('gameSpace')}
                  </Link>
                </div>
              </div>
              <Link
                to="/community"
                className="block text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                {t('community')}
              </Link>
            </div>
          </div>

          {/* Contact and Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t("contactUs")}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">
                  contact@neurodiversity.care
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">400-123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">
                  温州肯恩大学-共创空间
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-primary-foreground/20">
              <p className="text-xs text-primary-foreground/60">
                {t("platformSupport")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
