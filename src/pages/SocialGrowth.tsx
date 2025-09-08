import { useTranslation } from "@/hooks/useTranslation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Users, MessageCircle, Brain, Video, Target } from "lucide-react";

const SocialGrowth = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      titleKey: "eyeContactTraining",
      descriptionKey: "eyeContactTrainingDesc",
      status: "开发中"
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      titleKey: "socialConversationSim",
      descriptionKey: "socialConversationSimDesc",
      status: "开发中"
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      titleKey: "socialCuesRecognition",
      descriptionKey: "socialCuesRecognitionDesc",
      status: "计划中"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      titleKey: "communityPractice",
      descriptionKey: "communityPracticeDesc",
      status: "计划中"
    },
    {
      icon: <Video className="h-8 w-8 text-primary" />,
      titleKey: "interactiveVideoTraining",
      descriptionKey: "interactiveVideoTrainingDesc",
      status: "开发中"
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      titleKey: "personalizedTrainingPlan",
      descriptionKey: "personalizedTrainingPlanDesc",
      status: "计划中"
    }
  ];

  const targetUsers = [
    "highFunctioningASDTeens",
    "neurodiverseIndividuals",
    "parentsAndCaregivers",
    "specialEdEducators"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                {t('socialGrowthTitle')}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                {t('socialGrowthSubtitle')}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="text-lg px-8">
                  {t('startSocialTraining')}
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  {t('learnMore')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">{t('coreFunctions')}</h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                {t('socialGrowthPlatformDesc')}
              </p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        {feature.icon}
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          feature.status === '已发布' ? 'bg-green-100 text-green-800' :
                          feature.status === '开发中' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {t(feature.status === '开发中' ? 'inDevelopment' : feature.status === '计划中' ? 'comingSoon' : 'released')}
                        </span>
                      </div>
                      <CardTitle className="text-xl">{t(feature.titleKey as any)}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {t(feature.descriptionKey as any)}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Target Users Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">{t('targetUsers')}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {targetUsers.map((user, index) => (
                  <Card key={index} className="text-center p-6">
                    <CardContent className="pt-6">
                      <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                      <p className="text-lg font-medium">{t(user as any)}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Research Background */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">{t('researchBackground')}</h2>
              <Card className="p-8">
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{t('targetedDesign')}</h3>
                    <p className="text-muted-foreground">
                      我们的社交训练模块特别针对ASD个体常见的社交挑战进行设计，包括：
                    </p>
                    <ul className="mt-3 space-y-2 text-muted-foreground">
                      <li>• <strong>回避型依恋：</strong>通过渐进式的互动减少社交焦虑</li>
                      <li>• <strong>过度思考习惯：</strong>提供结构化的对话框架</li>
                      <li>• <strong>感官敏感：</strong>可调节的虚拟环境设置</li>
                      <li>• <strong>非语言沟通：</strong>专门的表情和肢体语言识别训练</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{t('technicalInnovation')}</h3>
                    <p className="text-muted-foreground">
                      结合最新的AI技术和计算机视觉，我们创造了一个安全、可控的社交学习环境，
                      让用户能够在没有现实世界压力的情况下练习和提升社交技能。
                    </p>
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

export default SocialGrowth;