import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Heart, Zap, Shield } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const NeurodiveritySection = () => {
  const { t, language } = useTranslation();
  
  const conditions = [
    {
      icon: Brain,
      titleKey: "asdTitle",
      descriptionKey: "asdDescription",
      color: "bg-primary",
    },
    {
      icon: Zap,
      titleKey: "adhdTitle", 
      descriptionKey: "adhdDescription",
      color: "bg-warm",
    },
    {
      icon: Heart,
      titleKey: "bipolarTitle",
      descriptionKey: "bipolarDescription", 
      color: "bg-secondary",
    },
    {
      icon: Shield,
      titleKey: "avoidantTitle",
      descriptionKey: "avoidantDescription",
      color: "bg-accent",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            {t('neuroEducation')}
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6">
            {t('understandSpectrum')}
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {t('neuroDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {conditions.map((condition, index) => {
            const IconComponent = condition.icon;
            return (
              <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-gradient-to-br from-card to-muted/30">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${condition.color} shadow-soft`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl text-foreground">
                      {t(condition.titleKey as any)}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(condition.descriptionKey as any)}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-warm rounded-2xl p-8 shadow-soft">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {t('educationImportance')}
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              {t('educationImportanceDesc')}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {t('personalizedTeaching')}
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {t('skillDevelopment')}
              </Badge>  
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {t('socialTraining')}
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {t('emotionalRegulation')}
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {t('independentLiving')}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeurodiveritySection;