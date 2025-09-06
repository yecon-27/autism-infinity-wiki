import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Users, Globe, Heart, ExternalLink, UserPlus } from "lucide-react";

const Community = () => {
  const platforms = [
    {
      icon: MessageCircle,
      name: "家长交流论坛",
      description: "专门为自闭症儿童家长建立的交流平台，分享育儿经验和教育资源",
      type: "论坛",
      members: "15,000+",
      activity: "很活跃",
      features: ["经验分享", "专家答疑", "资源推荐", "情感支持"],
      link: "#",
      bgColor: "bg-primary/5"
    },
    {
      icon: Users,
      name: "温州家长QQ群",
      description: "本地家长实时交流群，便于分享本地资源和组织线下活动",
      type: "QQ群",
      members: "500+",
      activity: "活跃",
      features: ["实时聊天", "本地资源", "线下聚会", "紧急求助"],
      link: "#",
      bgColor: "bg-secondary/5"
    },
    {
      icon: Globe,
      name: "Reddit - Autism Community",
      description: "国际自闭症社区，可以了解全球的经验和研究进展",
      type: "Reddit",
      members: "200,000+",
      activity: "非常活跃",
      features: ["全球视野", "研究分享", "多元文化", "英文交流"],
      link: "https://reddit.com/r/autism",
      bgColor: "bg-warm/5"
    },
    {
      icon: Heart,
      name: "神经多样性支持群",
      description: "包容各种神经多样性群体的支持社区，提供理解和接纳的环境",
      type: "微信群", 
      members: "800+",
      activity: "活跃",
      features: ["多元包容", "心理支持", "资源共享", "活动组织"],
      link: "#",
      bgColor: "bg-accent/5"
    }
  ];

  const guidelines = [
    {
      title: "尊重差异",
      description: "每个人的经历和需求都不同，请保持开放和理解的态度"
    },
    {
      title: "保护隐私",
      description: "分享经验时注意保护个人和家庭隐私信息"
    },
    {
      title: "建设性交流",
      description: "提供有价值的信息和建议，避免负面或攻击性言论"
    },
    {
      title: "专业建议",
      description: "记住社群交流不能替代专业医疗建议"
    }
  ];

  const getActivityColor = (activity: string) => {
    switch (activity) {
      case "非常活跃":
        return "bg-primary/10 text-primary border-primary/20";
      case "很活跃":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      case "活跃":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      default:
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
              交流平台与社区
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              连接全球的家长和支持者，在理解与包容的社区中分享经验，共同成长
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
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
                            {platform.name}
                          </CardTitle>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {platform.type}
                            </Badge>
                            <Badge className={getActivityColor(platform.activity)}>
                              {platform.activity}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {platform.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <UserPlus className="h-4 w-4" />
                        <span>{platform.members} 成员</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium text-foreground mb-3">平台特色</p>
                      <div className="flex flex-wrap gap-2">
                        {platform.features.map((feature, featureIndex) => (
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
                            访问社区
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </>
                        ) : (
                          <>
                            加入交流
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

          <Card className="shadow-soft border-0 bg-card/80 backdrop-blur mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground flex items-center">
                <Heart className="h-6 w-6 text-warm mr-3" />
                社区交流指南
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {guidelines.map((guideline, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-semibold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{guideline.title}</h4>
                      <p className="text-muted-foreground text-sm">{guideline.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Card className="shadow-soft bg-gradient-warm border-0 inline-block">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  建立新的社区
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md">
                  如果您想建立新的交流群体或者有其他想法，欢迎与我们联系。
                </p>
                <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                  联系我们
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Community;