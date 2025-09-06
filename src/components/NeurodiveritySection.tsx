import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Heart, Zap, Shield } from "lucide-react";

const NeurodiveritySection = () => {
  const conditions = [
    {
      icon: Brain,
      title: "自闭症谱系障碍 (ASD)",
      description: "一种神经发育差异，影响社交沟通和行为模式。每个自闭症个体都是独特的，拥有不同的优势和挑战。",
      color: "bg-primary",
    },
    {
      icon: Zap,
      title: "注意缺陷多动障碍 (ADHD)",
      description: "常与自闭症共存，表现为注意力集中困难、多动或冲动行为。这些特质也可能带来创造力和快速思维的优势。",
      color: "bg-warm",
    },
    {
      icon: Heart,
      title: "双相情感障碍 (BD)",
      description: "情绪波动的神经条件，可能与自闭症伴发。理解和支持情绪调节是重要的。",
      color: "bg-secondary",
    },
    {
      icon: Shield,
      title: "回避型依恋",
      description: "一种依恋模式，可能影响社交关系的建立。通过理解和支持，可以建立更健康的人际关系。",
      color: "bg-accent",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            神经多样性教育
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6">
            理解神经多样性谱系
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            神经多样性不是缺陷，而是人类大脑的自然变异。了解这些差异有助于我们创建更包容的社会环境。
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
                      {condition.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {condition.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-warm rounded-2xl p-8 shadow-soft">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              接受教育的重要性
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              优质的特殊教育不仅帮助神经多样性个体发展技能和独立性，更重要的是让他们感受到被理解和接纳。
              每个人都有学习和成长的权利，不应因神经差异而被剥夺教育机会。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="text-sm px-4 py-2">个性化教学</Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">技能发展</Badge>  
              <Badge variant="secondary" className="text-sm px-4 py-2">社交训练</Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">情绪调节</Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">独立生活</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeurodiveritySection;