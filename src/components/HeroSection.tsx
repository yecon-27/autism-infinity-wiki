import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Heart, Brain } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative py-24 overflow-hidden" 
             style={{
               background: `linear-gradient(135deg, hsl(175 25% 98%) 0%, hsl(180 45% 95%) 100%)`,
               backgroundImage: `url('/src/assets/botanical-header.jpg')`,
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               backgroundBlendMode: 'soft-light'
             }}>
      <div className="absolute inset-0 bg-gradient-calm opacity-80"></div>
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center space-x-4 mb-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-glow">
              <Brain className="h-8 w-8 text-primary-foreground" />
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary shadow-soft">
              <Users className="h-8 w-8 text-secondary-foreground" />
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-warm shadow-soft">
              <Heart className="h-8 w-8 text-warm-foreground" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Embrace Autism
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              拥抱神经多样性
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Neurodiversity should be embraced, not stigmatized. Let's create a more understanding society together.
            <br className="hidden md:block" />
            神经多样性群体需要被包容而不是异化。让我们一起消除偏见，为自闭症群体创造更加友好和理解的社会环境。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/schools">
              <Button size="lg" className="bg-gradient-primary shadow-glow hover:shadow-xl transition-all">
                Find Special Education Schools 查找特教学校
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/diagnosis">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Self-Assessment 自我诊断
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-primary mb-2">包容</div>
              <p className="text-muted-foreground">理解神经多样性的价值</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-secondary mb-2">教育</div>
              <p className="text-muted-foreground">提供优质特殊教育资源</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-warm mb-2">支持</div>
              <p className="text-muted-foreground">构建家庭互助交流平台</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;