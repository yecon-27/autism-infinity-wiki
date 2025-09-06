import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gamepad2, Calendar, Users, GraduationCap, Target, Heart, Download, Star } from "lucide-react";

const Products = () => {
  const gameCategories = [
    {
      icon: Calendar,
      title: "习惯记录游戏",
      description: "帮助建立和维持日常习惯的游戏化应用",
      color: "bg-primary",
      games: [
        {
          name: "每日任务小助手",
          description: "通过游戏化的方式帮助完成日常任务和建立习惯",
          rating: 4.8,
          downloads: "10K+",
          status: "开发中"
        },
        {
          name: "习惯养成冒险",
          description: "将习惯养成包装成RPG冒险游戏，增加趣味性",
          rating: 4.6,
          downloads: "5K+",
          status: "即将发布"
        }
      ]
    },
    {
      icon: Users,
      title: "社交技能游戏",
      description: "在安全的虚拟环境中练习社交技能",
      color: "bg-secondary",
      games: [
        {
          name: "表情识别大师",
          description: "通过识别和学习各种表情来提升社交理解能力",
          rating: 4.7,
          downloads: "15K+",
          status: "已发布"
        },
        {
          name: "对话练习室",
          description: "模拟各种社交场景，练习对话技巧",
          rating: 4.5,
          downloads: "8K+",
          status: "已发布"
        }
      ]
    },
    {
      icon: GraduationCap,
      title: "教学辅助游戏",
      description: "支持特殊教育的互动学习工具",
      color: "bg-warm",
      games: [
        {
          name: "认知训练游戏包",
          description: "包含注意力、记忆力、逻辑思维等认知能力训练",
          rating: 4.9,
          downloads: "20K+",
          status: "已发布"
        },
        {
          name: "数学启蒙乐园",
          description: "用游戏的方式学习基本数学概念",
          rating: 4.4,
          downloads: "12K+",
          status: "已发布"
        }
      ]
    },
    {
      icon: Target,
      title: "策略思维游戏",
      description: "培养逻辑思维和问题解决能力",
      color: "bg-accent",
      games: [
        {
          name: "逻辑推理大挑战",
          description: "通过各种逻辑谜题提升推理能力",
          rating: 4.3,
          downloads: "7K+",
          status: "已发布"
        },
        {
          name: "策略棋类游戏",
          description: "简化版的策略游戏，培养计划和预测能力",
          rating: 4.6,
          downloads: "9K+",
          status: "开发中"
        }
      ]
    },
    {
      icon: Heart,
      title: "情绪调节游戏",
      description: "帮助识别、理解和管理情绪",
      color: "bg-muted",
      games: [
        {
          name: "情绪小管家",
          description: "学习识别情绪并找到合适的应对方法",
          rating: 4.8,
          downloads: "18K+",
          status: "已发布"
        },
        {
          name: "冥想花园",
          description: "通过虚拟园艺活动练习正念和放松技巧",
          rating: 4.7,
          downloads: "11K+",
          status: "已发布"
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已发布":
        return "bg-primary/10 text-primary border-primary/20";
      case "开发中":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      case "即将发布":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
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
              <div className="p-4 rounded-full bg-primary shadow-glow">
                <Gamepad2 className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              教育游戏与产品
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              专为神经多样性群体设计的教育游戏和辅助工具，让学习变得更有趣、更有效
            </p>
          </div>

          <div className="space-y-12">
            {gameCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <div key={categoryIndex}>
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-full ${category.color} shadow-soft mr-4`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {category.games.map((game, gameIndex) => (
                      <Card key={gameIndex} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-xl text-foreground">
                              {game.name}
                            </CardTitle>
                            <Badge className={getStatusColor(game.status)}>
                              {game.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <p className="text-muted-foreground">{game.description}</p>
                          
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span>{game.rating}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Download className="h-4 w-4" />
                                <span>{game.downloads}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 pt-4 border-t">
                            {game.status === "已发布" ? (
                              <>
                                <Button className="bg-gradient-primary shadow-soft hover:shadow-glow">
                                  <Download className="mr-2 h-4 w-4" />
                                  下载
                                </Button>
                                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                                  了解详情
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button disabled className="bg-muted text-muted-foreground">
                                  {game.status === "开发中" ? "开发中" : "敬请期待"}
                                </Button>
                                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                                  预约通知
                                </Button>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Developer Partnership and Custom Products Section */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8 items-start">
            {/* Developer Partnership */}
            <div className="bg-gradient-primary rounded-2xl p-8 shadow-soft text-primary-foreground">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">
                  开发者合作计划
                </h3>
                <p className="mb-6 opacity-90">
                  我们欢迎更多开发者加入，共同创造适合神经多样性群体的教育产品。
                  无论您是独立开发者、教育工作者还是技术团队，都可以与我们合作。
                </p>
                <div className="flex flex-col gap-3">
                  <Button variant="secondary" size="lg" className="shadow-soft">
                    成为开发伙伴
                  </Button>
                  <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                    提交产品创意
                  </Button>
                </div>
              </div>
            </div>

            {/* Custom Products */}
            <Card className="shadow-soft bg-gradient-warm border-0 h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold text-foreground mb-4">
                  需要定制化产品？
                </h4>
                <p className="text-muted-foreground mb-6">
                  我们可以根据特定需求开发定制化的教育游戏和工具
                </p>
                <Button className="bg-primary shadow-glow hover:shadow-xl">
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

export default Products;