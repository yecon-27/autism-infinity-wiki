import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "温州特教学校", href: "/wenzhou-schools" },
    { name: "全国特教信息", href: "/national-schools" },
    { name: "需求与短板", href: "/gaps" },
    { name: "自我诊断", href: "/diagnosis" },
    { name: "产品与游戏", href: "/products" },
    { name: "交流平台", href: "/community" },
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
              <span className="text-xl font-bold">神经多样性关爱</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              致力于消除自闭症污名化，为神经多样性群体创造更加包容和理解的社会环境。
              每个人都值得被理解和接纳。
            </p>
            <div className="text-sm text-primary-foreground/60">
              © {currentYear} 神经多样性关爱平台. 保留所有权利.
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">快速导航</h3>
            <div className="grid grid-cols-1 gap-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact and Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">联系我们</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">contact@neurodiversity.care</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">400-123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">温州肯恩大学</span>
              </div>
            </div>
            <div className="pt-4 border-t border-primary-foreground/20">
              <p className="text-xs text-primary-foreground/60">
                本平台由温州肯恩大学支持，致力于推进神经多样性教育事业发展。
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;