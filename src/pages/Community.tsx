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
      nameKey: "parentForum",
      descriptionKey: "parentForumDesc",
      typeKey: "forum",
      members: "15,000+",
      activityKey: "veryActive",
      featuresKeys: ["experienceSharing", "expertQA", "resourceRecommendations", "emotionalSupport"],
      link: "#",
      bgColor: "bg-primary/5"
    },
    {
      icon: Users,
      nameKey: "wenzhouQQGroup",
      descriptionKey: "wenzhouQQGroupDesc",
      typeKey: "qqGroup",
      members: "500+",
      activityKey: "active",
      featuresKeys: ["realtimeChat", "localResources", "offlineMeetups", "emergencyHelp"],
      link: "#",
      bgColor: "bg-secondary/5"
    },
    {
      icon: Globe,
      nameKey: "redditCommunity",
      descriptionKey: "redditCommunityDesc",
      typeKey: "reddit",
      members: "200,000+",
      activityKey: "veryActive",
      featuresKeys: ["globalPerspective", "researchSharing", "multicultural", "englishCommunication"],
      link: "https://reddit.com/r/autism",
      bgColor: "bg-warm/5"
    },
    {
      icon: Heart,
      nameKey: "neurodiversitySupport",
      descriptionKey: "neurodiversitySupportDesc",
      typeKey: "wechatGroup",
      members: "800+",
      activityKey: "active",
      featuresKeys: ["inclusive", "psychologicalSupport", "resourceSharing", "eventOrganization"],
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

  const getActivityColor = (activityKey: string) => {
    if (activityKey === "veryActive") {
      return "bg-primary/10 text-primary border-primary/20";
    } else if (activityKey === "active") {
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
                            {t(platform.nameKey as any)}
                          </CardTitle>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {t(platform.typeKey as any)}
                            </Badge>
                            <Badge className={getActivityColor(platform.activityKey)}>
                              {t(platform.activityKey as any)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {t(platform.descriptionKey as any)}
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
                        {platform.featuresKeys.map((featureKey, featureIndex) => (
                          <Badge
                            key={featureIndex}
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10"
                          >
                            {t(featureKey as any)}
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