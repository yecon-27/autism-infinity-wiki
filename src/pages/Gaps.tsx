import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Users, Cpu, Heart, TrendingUp } from "lucide-react";

const Gaps = () => {
  const challenges = [
    {
      icon: Users,
      title: "教育人才短缺",
      severity: "严重",
      problems: [
        "特教教师数量不足，难以满足日益增长的需求",
        "教师专业水平参差不齐，缺乏系统性培训",
        "师资流失率高，职业发展路径不明确",
        "对自闭症等神经多样性的理解有限"
      ],
      solutions: [
        "加强特教专业人才培养",
        "提供定期专业培训和认证",
        "改善薪酬待遇和职业前景",
        "建立导师制度和经验分享平台"
      ]
    },
    {
      icon: Cpu,
      title: "技术手段落后",
      severity: "中等",
      problems: [
        "缺乏针对性的教学辅助工具",
        "现有技术产品实用性差",
        "个性化教学工具开发不足",
        "家校沟通平台功能单一"
      ],
      solutions: [
        "开发AI辅助教学工具",
        "设计个性化学习应用",
        "建立综合管理平台",
        "推广虚拟现实训练技术"
      ]
    },
    {
      icon: Heart,
      title: "特殊需求支持不足",
      severity: "严重",
      problems: [
        "感官敏感性问题得不到充分考虑",
        "社交技能训练资源有限",
        "情绪调节支持体系不完善",
        "家庭支持服务缺乏"
      ],
      solutions: [
        "创建感官友好的学习环境",
        "开发社交技能训练程序",
        "建立情绪支持网络",
        "提供家庭指导和咨询服务"
      ]
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "严重":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "中等":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      default:
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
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
                <AlertTriangle className="h-8 w-8 text-warm-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              现有需求与短板分析
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              深入分析当前特殊教育领域面临的挑战，为改进和发展指明方向
            </p>
          </div>

          <div className="space-y-8">
            {challenges.map((challenge, index) => {
              const IconComponent = challenge.icon;
              return (
                <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-full bg-primary shadow-soft">
                          <IconComponent className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <CardTitle className="text-2xl text-foreground">
                          {challenge.title}
                        </CardTitle>
                      </div>
                      <Badge className={getSeverityColor(challenge.severity)}>
                        {challenge.severity}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
                          存在问题
                        </h4>
                        <ul className="space-y-3">
                          {challenge.problems.map((problem, problemIndex) => (
                            <li key={problemIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                              <p className="text-muted-foreground">{problem}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 text-primary mr-2" />
                          改进方案
                        </h4>
                        <ul className="space-y-3">
                          {challenge.solutions.map((solution, solutionIndex) => (
                            <li key={solutionIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                              <p className="text-muted-foreground">{solution}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <Card className="shadow-soft bg-gradient-primary text-primary-foreground border-0">
              <CardHeader>
                <CardTitle className="text-2xl">行动倡议</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-6 opacity-90">
                  我们呼吁社会各界共同关注特殊教育发展，为神经多样性群体创造更好的教育环境。
                </p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  参与行动
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-warm border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">技术支持</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  我们正在开发创新的教育技术产品，为特殊教育提供更多可能性。
                </p>
                <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                  了解产品
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Gaps;