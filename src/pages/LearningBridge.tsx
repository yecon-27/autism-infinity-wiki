import React from "react";
import { useTranslation } from "@/hooks/useTranslation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Search, TrendingUp, BookOpen, Map, Users } from "lucide-react";

const LearningBridge = () => {
  const { t } = useTranslation();

  const modules = [
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      titleKey: "compulsoryEducationModule",
      descriptionKey: "compulsoryEducationModuleDesc",
      features: ["compulsoryEducationFeature1", "compulsoryEducationFeature2", "compulsoryEducationFeature3"]
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      titleKey: "higherEducationBridge",
      descriptionKey: "higherEducationBridgeDesc",
      features: ["higherEducationFeature1", "higherEducationFeature2", "higherEducationFeature3"]
    },
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      titleKey: "smartResourceSearch",
      descriptionKey: "smartResourceSearchDesc",
      features: ["smartResourceFeature1", "smartResourceFeature2", "smartResourceFeature3"]
    }
  ];

  const searchCategories = [
    {
      categoryKey: "educationPolicy",
      descriptionKey: "educationPolicyDesc",
      examples: ["educationPolicyExample1", "educationPolicyExample2", "educationPolicyExample3"]
    },
    {
      categoryKey: "schoolResources",
      descriptionKey: "schoolResourcesDesc",
      examples: ["schoolResourcesExample1", "schoolResourcesExample2", "schoolResourcesExample3"]
    },
    {
      categoryKey: "admissionGuidance",
      descriptionKey: "admissionGuidanceDesc",
      examples: ["admissionGuidanceExample1", "admissionGuidanceExample2", "admissionGuidanceExample3"]
    },
    {
      categoryKey: "scholarshipInfo",
      descriptionKey: "scholarshipInfoDesc",
      examples: ["scholarshipInfoExample1", "scholarshipInfoExample2", "scholarshipInfoExample3"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-primary shadow-glow">
                  <GraduationCap className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">
                {t('learningBridgeTitle')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                {t('learningBridgeSubtitle')}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8">
                  <a href="#resource-categories">{t("viewResourceCategories")}</a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  {t('educationPlanning')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Modules */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>
          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <BookOpen className="h-4 w-4" />
                  {t('coreModules')}
                </div>
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  {t('coreModules')}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t('learningBridgeDesc')}
                </p>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8">
                {modules.map((module, index) => (
                  <Card key={index} className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-center mb-4">
                        <div className="p-4 rounded-full bg-gradient-to-br from-primary to-primary-glow shadow-lg group-hover:shadow-primary/25 group-hover:scale-110 transition-all duration-300">
                          {React.cloneElement(module.icon, { className: "h-8 w-8 text-primary-foreground" })}
                        </div>
                      </div>
                      <CardTitle className="text-xl text-center mb-2">{t(module.titleKey as any)}</CardTitle>
                      <CardDescription className="text-base text-center">
                        {t(module.descriptionKey as any)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {module.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3 text-sm">
                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-primary-glow mt-2 flex-shrink-0"></div>
                            <span className="text-foreground/80 leading-relaxed">{t(feature as any)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 pt-4 border-t border-border/50">
                        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          {t('learnMore')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Search Categories */}
        <section id="resource-categories" tabIndex={-1} className="py-20 scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">{t('resourceSearchCategories')}</h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                {t('bridgeToolDescription')}
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {searchCategories.map((category, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <Search className="h-5 w-5 text-primary" />
                        {t(category.categoryKey as any)}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {t(category.descriptionKey as any)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">{t('searchExamples')}</p>
                        <div className="flex flex-wrap gap-2">
                          {category.examples.map((example, exampleIndex) => (
                            <span 
                              key={exampleIndex} 
                              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                            >
                              {t(example as any)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">{t('targetUsers')}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{t('asdStudentsParents')}</h3>
                    <p className="text-muted-foreground">
                      {t('asdStudentsParentsDesc')}
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{t('educators')}</h3>
                    <p className="text-muted-foreground">
                      {t('educatorsDesc')}
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <Map className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{t('policyMakers')}</h3>
                    <p className="text-muted-foreground">
                      {t('policyMakersDesc')}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">{t('ourValue')}</h2>
              <Card className="p-8">
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        {t('improveEfficiency')}
                      </h3>
                      <p className="text-muted-foreground">
                        {t('efficiencyDescription')}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        {t('reduceMisdiagnosis')}
                      </h3>
                      <p className="text-muted-foreground">
                        {t('misdiagnosisDescription')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-center pt-6">
                    <p className="text-muted-foreground mb-4">
                      {t('inclusiveEducationStatement')}
                    </p>
                    <Button asChild size="lg" className="text-lg px-8">
                      <a href="#resource-categories">{t("viewResourceCategories")}</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LearningBridge;