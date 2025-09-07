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
      title: "义务教育模块",
      description: "整合本土特教资源，提供可视化学习进度追踪",
      features: ["温州/中国特教学校数据库", "学习目标可视化追踪", "ASD x ADHD习惯养成工具"]
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "高等教育衔接",
      description: "从义务教育到大学的平滑过渡指导",
      features: ["过渡策略指南", "适应性支持方案", "大学生活准备"]
    },
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: "智能资源搜索",
      description: "AI驱动的教育资源搜索引擎",
      features: ["ASD友好内容过滤", "政策和奖学金信息", "个性化推荐系统"]
    }
  ];

  const searchCategories = [
    {
      category: "教育政策",
      description: "最新的特殊教育政策和法规",
      examples: ["特教补贴申请", "入学政策变化", "权益保障"]
    },
    {
      category: "学校资源",
      description: "全国特殊教育学校和机构信息",
      examples: ["特教学校查询", "康复中心目录", "师资评价"]
    },
    {
      category: "升学指导",
      description: "从小学到大学的升学路径规划",
      examples: ["升学准备", "专业选择", "适应性支持"]
    },
    {
      category: "奖学金信息",
      description: "针对神经多样性学生的资助项目",
      examples: ["政府奖学金", "公益基金", "企业赞助"]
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
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                学习桥梁
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                连接义务教育与高等教育，为神经多样性学生提供个性化的学习路径指导
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="text-lg px-8">
                  探索资源
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  升学规划
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Modules */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">核心模块</h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                作为"桥梁"工具，我们不是全资源提供者，而是帮助用户高效查找和连接合适的教育资源
              </p>
              
              <div className="grid lg:grid-cols-3 gap-8">
                {modules.map((module, index) => (
                  <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        {module.icon}
                      </div>
                      <CardTitle className="text-xl">{module.title}</CardTitle>
                      <CardDescription className="text-base">
                        {module.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {module.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Search Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">资源搜索分类</h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                通过AI驱动的搜索引擎，快速找到最相关和最新的教育资源信息
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {searchCategories.map((category, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <Search className="h-5 w-5 text-primary" />
                        {category.category}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">搜索示例：</p>
                        <div className="flex flex-wrap gap-2">
                          {category.examples.map((example, exampleIndex) => (
                            <span 
                              key={exampleIndex} 
                              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                            >
                              {example}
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
              <h2 className="text-3xl font-bold text-center mb-12">目标用户</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">ASD学生和家长</h3>
                    <p className="text-muted-foreground">
                      寻求合适教育资源和升学路径的学生及其家庭
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">教育工作者</h3>
                    <p className="text-muted-foreground">
                      需要了解特殊教育资源和政策的教师和咨询师
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="text-center p-6">
                  <CardContent className="pt-6">
                    <Map className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">政策制定者</h3>
                    <p className="text-muted-foreground">
                      关注特殊教育发展现状和需求的相关机构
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
              <h2 className="text-3xl font-bold text-center mb-8">我们的价值</h2>
              <Card className="p-8">
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        提高效率
                      </h3>
                      <p className="text-muted-foreground">
                        通过整合和过滤，帮助用户快速找到最相关的教育资源，避免多平台切换的困扰。
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        减少误诊风险
                      </h3>
                      <p className="text-muted-foreground">
                        提供规范化的信息和专业指导，帮助用户做出更准确的教育选择。
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-center pt-6">
                    <p className="text-muted-foreground mb-4">
                      我们强调<strong>包容性教育</strong>的重要性，确保每个神经多样性个体都能获得适合的教育机会，
                      同时避免过度曝光带来的负面影响。
                    </p>
                    <Button size="lg" className="text-lg px-8">
                      开始探索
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