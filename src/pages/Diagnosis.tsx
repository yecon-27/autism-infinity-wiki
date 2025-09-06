import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, Book, Brain, Shield } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import Footer from "@/components/Footer";

const Diagnosis = () => {
  const { t, language } = useTranslation();
  
  const assessmentTools = [
    {
      titleZh: "ADOS-2 (自闭症诊断观察量表)",
      titleEn: "ADOS-2 (Autism Diagnostic Observation Schedule)",
      descriptionZh: "国际标准的自闭症诊断工具，通过结构化观察评估社交沟通能力",
      descriptionEn: "International standard autism diagnostic tool that assesses social communication abilities through structured observation",
      reliabilityZh: "高",
      reliabilityEn: "High",
      ageRangeZh: "12个月-成人",
      ageRangeEn: "12 months-Adult",
      typeZh: "专业诊断",
      typeEn: "Professional Diagnosis"
    },
    {
      titleZh: "ADI-R (自闭症诊断访谈量表)",
      titleEn: "ADI-R (Autism Diagnostic Interview-Revised)",
      descriptionZh: "基于发育史的标准化访谈，评估早期发育和当前行为",
      descriptionEn: "Standardized interview based on developmental history, assessing early development and current behavior",
      reliabilityZh: "高",
      reliabilityEn: "High", 
      ageRangeZh: "2岁-成人",
      ageRangeEn: "2 years-Adult",
      typeZh: "专业诊断",
      typeEn: "Professional Diagnosis"
    },
    {
      titleZh: "AQ (自闭症谱系商数)",
      titleEn: "AQ (Autism Spectrum Quotient)",
      descriptionZh: "自评量表，用于初步筛查自闭症特质",
      descriptionEn: "Self-assessment scale for preliminary screening of autism traits",
      reliabilityZh: "中等",
      reliabilityEn: "Moderate",
      ageRangeZh: "16岁-成人",
      ageRangeEn: "16 years-Adult",
      typeZh: "自我筛查",
      typeEn: "Self-Screening"
    },
    {
      titleZh: "RAADS-R (成人自闭症诊断量表)",
      titleEn: "RAADS-R (Ritvo Autism Asperger Diagnostic Scale-Revised)",
      descriptionZh: "专门为成人设计的自闭症特质评估工具",
      descriptionEn: "Autism trait assessment tool specifically designed for adults",
      reliabilityZh: "中等",
      reliabilityEn: "Moderate",
      ageRangeZh: "18岁-成人",
      ageRangeEn: "18 years-Adult", 
      typeZh: "自我筛查",
      typeEn: "Self-Screening"
    }
  ];

  const redFlags = {
    zh: [
      "避免眼神接触或眼神接触异常",
      "语言发育迟缓或异常的语言模式",
      "重复性行为或对特定事物的强烈兴趣",
      "对感官刺激过度敏感或反应不足",
      "社交互动困难，难以理解社交暗示",
      "对日常变化表现出极度不适"
    ],
    en: [
      "Avoiding eye contact or abnormal eye contact patterns",
      "Delayed language development or unusual language patterns",
      "Repetitive behaviors or intense interests in specific things",
      "Oversensitivity or under-responsiveness to sensory stimuli",
      "Difficulty with social interaction and understanding social cues",
      "Extreme discomfort with daily routine changes"
    ]
  };

  const getReliabilityColor = (reliability: string) => {
    const reliabilityEn = reliability.toLowerCase();
    if (reliabilityEn.includes('high') || reliability === "高") {
      return "bg-primary/10 text-primary border-primary/20";
    } else if (reliabilityEn.includes('moderate') || reliability === "中等") {
      return "bg-warm/10 text-warm-foreground border-warm/20";
    } else {
      return "bg-secondary/10 text-secondary-foreground border-secondary/20";
    }
  };

  const getTypeColor = (type: string) => {
    const typeEn = type.toLowerCase();
    return (type === "专业诊断" || typeEn.includes('professional'))
      ? "bg-secondary/10 text-secondary-foreground border-secondary/20"
      : "bg-accent/10 text-accent-foreground border-accent/20";
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-primary shadow-glow">
                <Brain className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {t('diagnosisTitle')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('diagnosisSubtitle')}
            </p>
          </div>

          <Alert className="mb-8 border-warm bg-warm/5">
            <AlertTriangle className="h-4 w-4 text-warm-foreground" />
            <AlertDescription className="text-base">
              <strong>{t('importantReminder')}</strong>{t('reminderText')}
            </AlertDescription>
          </Alert>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <CheckCircle className="h-6 w-6 text-primary mr-3" />
              {t('assessmentTools')}
            </h2>
            <div className="grid gap-6">
              {assessmentTools.map((tool, index) => (
                <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <CardTitle className="text-xl text-foreground">
                        {language === 'zh' ? tool.titleZh : tool.titleEn}
                      </CardTitle>
                      <div className="flex gap-2">
                        <Badge className={getReliabilityColor(language === 'zh' ? tool.reliabilityZh : tool.reliabilityEn)}>
                          {t('reliability')}: {language === 'zh' ? tool.reliabilityZh : tool.reliabilityEn}
                        </Badge>
                        <Badge className={getTypeColor(language === 'zh' ? tool.typeZh : tool.typeEn)}>
                          {language === 'zh' ? tool.typeZh : tool.typeEn}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {language === 'zh' ? tool.descriptionZh : tool.descriptionEn}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="font-medium mr-2">{t('applicableAge')}:</span>
                      <span>{language === 'zh' ? tool.ageRangeZh : tool.ageRangeEn}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <Shield className="h-6 w-6 text-warm mr-3" />
              {t('earlySignals')}
            </h2>
            <Card className="shadow-soft border-0 bg-card/80 backdrop-blur">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-6">
                  {t('earlySignalsDesc')}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {redFlags[language].map((flag, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-warm mt-2 flex-shrink-0"></div>
                      <p className="text-muted-foreground">{flag}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-soft bg-gradient-primary text-primary-foreground border-0">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Book className="h-6 w-6 mr-3" />
                  {t('theoryReference')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 opacity-90">
                  {t('theoryReferenceDesc')}
                </p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  {t('viewReference')}
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-warm border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">{t('professionalResources')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {t('professionalResourcesDesc')}
                </p>
                <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                  {t('findExperts')}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Diagnosis;