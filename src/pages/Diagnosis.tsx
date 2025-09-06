import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, Book, Brain, Shield } from "lucide-react";

const Diagnosis = () => {
  const assessmentTools = [
    {
      title: "ADOS-2 (自闭症诊断观察量表)",
      description: "国际标准的自闭症诊断工具，通过结构化观察评估社交沟通能力",
      reliability: "高",
      ageRange: "12个月-成人",
      type: "专业诊断"
    },
    {
      title: "ADI-R (自闭症诊断访谈量表)",
      description: "基于发育史的标准化访谈，评估早期发育和当前行为",
      reliability: "高", 
      ageRange: "2岁-成人",
      type: "专业诊断"
    },
    {
      title: "AQ (自闭症谱系商数)",
      description: "自评量表，用于初步筛查自闭症特质",
      reliability: "中等",
      ageRange: "16岁-成人",
      type: "自我筛查"
    },
    {
      title: "RAADS-R (成人自闭症诊断量表)",
      description: "专门为成人设计的自闭症特质评估工具",
      reliability: "中等",
      ageRange: "18岁-成人", 
      type: "自我筛查"
    }
  ];

  const redFlags = [
    "避免眼神接触或眼神接触异常",
    "语言发育迟缓或异常的语言模式",
    "重复性行为或对特定事物的强烈兴趣",
    "对感官刺激过度敏感或反应不足",
    "社交互动困难，难以理解社交暗示",
    "对日常变化表现出极度不适"
  ];

  const getReliabilityColor = (reliability: string) => {
    switch (reliability) {
      case "高":
        return "bg-primary/10 text-primary border-primary/20";
      case "中等":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      default:
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
    }
  };

  const getTypeColor = (type: string) => {
    return type === "专业诊断" 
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
              自我诊断规范化指南
            </h1>
            <p className="text-xl text-muted-foreground">
              科学的诊断方法，减少误诊风险，为理解自己提供可靠参考
            </p>
          </div>

          <Alert className="mb-8 border-warm bg-warm/5">
            <AlertTriangle className="h-4 w-4 text-warm-foreground" />
            <AlertDescription className="text-base">
              <strong>重要提醒：</strong>任何自我评估都不能替代专业医生的诊断。如果您有相关担忧，
              请寻求专业的心理健康服务或神经发育专家的帮助。
            </AlertDescription>
          </Alert>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <CheckCircle className="h-6 w-6 text-primary mr-3" />
              常见评估工具
            </h2>
            <div className="grid gap-6">
              {assessmentTools.map((tool, index) => (
                <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <CardTitle className="text-xl text-foreground">
                        {tool.title}
                      </CardTitle>
                      <div className="flex gap-2">
                        <Badge className={getReliabilityColor(tool.reliability)}>
                          可靠性: {tool.reliability}
                        </Badge>
                        <Badge className={getTypeColor(tool.type)}>
                          {tool.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{tool.description}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="font-medium mr-2">适用年龄:</span>
                      <span>{tool.ageRange}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <Shield className="h-6 w-6 text-warm mr-3" />
              早期识别信号
            </h2>
            <Card className="shadow-soft border-0 bg-card/80 backdrop-blur">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-6">
                  以下特征可能提示存在自闭症谱系特质，但需要注意的是，每个人的表现都是独特的：
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {redFlags.map((flag, index) => (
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
                  心理理论参考
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 opacity-90">
                  了解心理理论在自闭症诊断中的重要作用，以及相关的科学研究进展。
                </p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  查看参考资料
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-warm border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">专业诊断资源</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  寻找您所在地区的专业诊断机构和有资质的医疗专家。
                </p>
                <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                  查找专家
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Diagnosis;