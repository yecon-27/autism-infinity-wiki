import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Heart, Brain } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";

const HeroSection = () => {
  const { t } = useTranslation();
  
  return (
    <section className="relative py-24 overflow-hidden" 
             style={{
               background: `linear-gradient(135deg, hsl(175 25% 98%) 0%, hsl(180 45% 95%) 100%)`,
               backgroundImage: `url('/botanical-header.jpg')`,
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
            {t('embraceAutism')}
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              {t('embraceNeurodiversity')}
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            {t('heroDescription')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-teal-800 text-white hover:bg-teal-900 shadow-glow hover:shadow-xl transition-all">
              <Link to="/schools">{t('findSchools')}
                <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-teal-700 text-teal-800 dark:text-teal-300 hover:bg-teal-100 hover:text-teal-900 dark:border-teal-400 dark:hover:bg-teal-950 dark:hover:text-teal-200">
              <Link to="/diagnosis">{t('selfAssessment')}</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-primary mb-2">{t('inclusion')}</div>
              <p className="text-muted-foreground">{t('inclusionDesc')}</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-secondary mb-2">{t('education')}</div>
              <p className="text-muted-foreground">{t('educationDesc')}</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card shadow-soft">
              <div className="text-3xl font-bold text-warm mb-2">{t('support')}</div>
              <p className="text-muted-foreground">{t('supportDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;