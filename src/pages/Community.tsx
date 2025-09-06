import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Users, Globe, Heart, ExternalLink, UserPlus } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import Footer from "@/components/Footer";

const Community = () => {
  const { t, language } = useTranslation();
  
  const platforms = [
    {
      icon: MessageCircle,
      nameZh: "家长交流论坛",
      nameEn: "Parent Discussion Forum",
      descriptionZh: "专门为自闭症儿童家长建立的交流平台，分享育儿经验和教育资源",
      descriptionEn: "A dedicated platform for parents of autistic children to share parenting experiences and educational resources",
      typeZh: "论坛",
      typeEn: "Forum",
      members: "15,000+",
      activityZh: "很活跃",
      activityEn: "Very Active",
      featuresZh: ["经验分享", "专家答疑", "资源推荐", "情感支持"],
      featuresEn: ["Experience Sharing", "Expert Q&A", "Resource Recommendations", "Emotional Support"],
      link: "#",
      bgColor: "bg-primary/5"
    },
    {
      icon: Users,
      nameZh: "温州家长QQ群",
      nameEn: "Wenzhou Parents QQ Group",
      descriptionZh: "本地家长实时交流群，便于分享本地资源和组织线下活动",
      descriptionEn: "Local parent real-time chat group for sharing local resources and organizing offline activities",
      typeZh: "QQ群",
      typeEn: "QQ Group",
      members: "500+",
      activityZh: "活跃",
      activityEn: "Active",
      featuresZh: ["实时聊天", "本地资源", "线下聚会", "紧急求助"],
      featuresEn: ["Real-time Chat", "Local Resources", "Offline Meetups", "Emergency Help"],
      link: "#",
      bgColor: "bg-secondary/5"
    },
    {
      icon: Globe,
      nameZh: "Reddit - 自闭症社区",
      nameEn: "Reddit - Autism Community",
      descriptionZh: "国际自闭症社区，可以了解全球的经验和研究进展",
      descriptionEn: "International autism community to learn about global experiences and research progress",
      typeZh: "Reddit",
      typeEn: "Reddit",
      members: "200,000+",
      activityZh: "非常活跃",
      activityEn: "Very Active",
      featuresZh: ["全球视野", "研究分享", "多元文化", "英文交流"],
      featuresEn: ["Global Perspective", "Research Sharing", "Multicultural", "English Communication"],
      link: "https://reddit.com/r/autism",
      bgColor: "bg-warm/5"
    },
    {
      icon: Heart,
      nameZh: "神经多样性支持群",
      nameEn: "Neurodiversity Support Group",
      descriptionZh: "包容各种神经多样性群体的支持社区，提供理解和接纳的环境",
      descriptionEn: "An inclusive support community for various neurodiverse groups, providing understanding and acceptance",
      typeZh: "微信群",
      typeEn: "WeChat Group", 
      members: "800+",
      activityZh: "活跃",
      activityEn: "Active",
      featuresZh: ["多元包容", "心理支持", "资源共享", "活动组织"],
      featuresEn: ["Inclusive", "Psychological Support", "Resource Sharing", "Event Organization"],
      link: "#",
      bgColor: "bg-accent/5"
    }
  ];

  const guidelines = [
    {
      titleKey: "respectDifferences",
      descriptionKey: "respectDifferencesDesc"
    },
    {
      titleKey: "protectPrivacy",
      descriptionKey: "protectPrivacyDesc"
    },
    {
      titleKey: "constructiveComm",
      descriptionKey: "constructiveCommDesc"
    },
    {
      titleKey: "professionalAdvice",
      descriptionKey: "professionalAdviceDesc"
    }
  ];

  const getActivityColor = (activity: string) => {
    const activityLower = activity.toLowerCase();
    if (activity === "非常活跃" || activityLower.includes("very active")) {
      return "bg-primary/10 text-primary border-primary/20";
    } else if (activity === "很活跃") {
      return "bg-secondary/10 text-secondary-foreground border-secondary/20";
    } else if (activity === "活跃" || activityLower.includes("active")) {
      return "bg-warm/10 text-warm-foreground border-warm/20";
    } else {
      return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-warm shadow-glow">
                <Users className="h-8 w-8 text-warm-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {t('communityTitle')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('communitySubtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-start">
            {platforms.map((platform, index) => {
              const IconComponent = platform.icon;
              return (
                <Card key={index} className={`shadow-soft hover:shadow-glow transition-all duration-300 border-0 ${platform.bgColor} backdrop-blur`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-full bg-primary shadow-soft">
                          <IconComponent className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-foreground mb-1">
                            {language === 'zh' ? platform.nameZh : platform.nameEn}
                          </CardTitle>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {language === 'zh' ? platform.typeZh : platform.typeEn}
                            </Badge>
                            <Badge className={getActivityColor(language === 'zh' ? platform.activityZh : platform.activityEn)}>
                              {language === 'zh' ? platform.activityZh : platform.activityEn}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {language === 'zh' ? platform.descriptionZh : platform.descriptionEn}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <UserPlus className="h-4 w-4" />
                        <span>{platform.members} {t('members')}</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium text-foreground mb-3">{t('platformFeatures')}</p>
                      <div className="flex flex-wrap gap-2">
                        {(language === 'zh' ? platform.featuresZh : platform.featuresEn).map((feature, featureIndex) => (
                          <Badge
                            key={featureIndex}
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <Button className="w-full bg-gradient-primary shadow-soft hover:shadow-glow">
                        {platform.link.startsWith('http') ? (
                          <>
                            {t('visitCommunity')}
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </>
                        ) : (
                          <>
                            {t('joinDiscussion')}
                            <MessageCircle className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Community Guidelines and Create New Community Section */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Community Guidelines */}
            <Card className="shadow-soft border-0 bg-card/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground flex items-center">
                  <Heart className="h-6 w-6 text-warm mr-3" />
                  {t('communityGuidelines')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {guidelines.map((guideline, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-primary font-semibold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{t(guideline.titleKey as any)}</h4>
                        <p className="text-muted-foreground text-sm">{t(guideline.descriptionKey as any)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Create New Community */}
            <Card className="shadow-soft bg-gradient-warm border-0 h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {t('createNewCommunity')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('createNewCommunityDesc')}
                </p>
                <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                  {t('contactUs')}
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

export default Community;