import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Heart, Brain, Users, Lightbulb, Calendar, MessageSquare } from "lucide-react";

const HelpGuide = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Sensory Processing in Autism",
      titleCn: "理解自闭症中的感觉处理",
      excerpt: "Learn practical strategies for managing sensory overload and creating sensory-friendly environments.",
      excerptCn: "学习管理感觉超载和创造感觉友好环境的实用策略。",
      author: "Dr. Sarah Chen",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["Sensory Processing", "Daily Life", "感觉处理", "日常生活"],
      category: "Coping Strategies"
    },
    {
      id: 2,
      title: "Building Social Skills: A Step-by-Step Guide",
      titleCn: "建立社交技能：循序渐进指南",
      excerpt: "Practical approaches to developing social connections and communication skills for neurodivergent individuals.",
      excerptCn: "为神经分化个体发展社交联系和沟通技能的实用方法。",
      author: "Alex Thompson",
      date: "2024-01-10",
      readTime: "12 min read",
      tags: ["Social Skills", "Communication", "社交技能", "沟通"],
      category: "Social Connection"
    },
    {
      id: 3,
      title: "Creating Structure in Daily Life",
      titleCn: "在日常生活中创造结构",
      excerpt: "How routines and visual schedules can provide comfort and predictability for autistic individuals.",
      excerptCn: "例行程序和视觉时间表如何为自闭症个体提供舒适感和可预测性。",
      author: "Team Neurodiversity Infinity",
      date: "2024-01-08",
      readTime: "6 min read",
      tags: ["Routines", "Organization", "例行程序", "组织"],
      category: "Daily Living"
    },
    {
      id: 4,
      title: "Emotional Regulation Techniques",
      titleCn: "情绪调节技巧",
      excerpt: "Evidence-based strategies for managing emotions and reducing anxiety in autism spectrum individuals.",
      excerptCn: "基于证据的策略，用于管理自闭症谱系个体的情绪和减少焦虑。",
      author: "Dr. Maria Rodriguez",
      date: "2024-01-05",
      readTime: "10 min read",
      tags: ["Emotional Regulation", "Anxiety", "情绪调节", "焦虑"],
      category: "Mental Health"
    },
    {
      id: 5,
      title: "Workplace Accommodations Guide",
      titleCn: "工作场所适应指南",
      excerpt: "How to request and implement workplace accommodations for neurodivergent employees.",
      excerptCn: "如何为神经分化员工申请和实施工作场所适应。",
      author: "Employment Support Team",
      date: "2024-01-03",
      readTime: "15 min read",
      tags: ["Employment", "Accommodations", "就业", "适应"],
      category: "Career & Education"
    },
    {
      id: 6,
      title: "Family Support Strategies",
      titleCn: "家庭支持策略",
      excerpt: "Building understanding and support within families affected by autism.",
      excerptCn: "在受自闭症影响的家庭中建立理解和支持。",
      author: "Family Counselor Lisa Wang",
      date: "2024-01-01",
      readTime: "9 min read",
      tags: ["Family", "Support", "家庭", "支持"],
      category: "Family & Relationships"
    }
  ];

  const quickTips = [
    {
      icon: Heart,
      title: "Self-Care First",
      titleCn: "首先照顾自己",
      tip: "Remember that taking care of yourself is not selfish—it's necessary for helping others.",
      tipCn: "记住，照顾自己并不自私——这是帮助他人的必要条件。"
    },
    {
      icon: Brain,
      title: "Understand Your Brain",
      titleCn: "了解你的大脑",
      tip: "Learn about your unique neurological wiring to better advocate for your needs.",
      tipCn: "了解你独特的神经连接，以便更好地为你的需求发声。"
    },
    {
      icon: Users,
      title: "Find Your Community",
      titleCn: "找到你的社区",
      tip: "Connect with others who understand your experiences and can provide mutual support.",
      tipCn: "与那些理解你经历并能提供相互支持的人建立联系。"
    },
    {
      icon: Lightbulb,
      title: "Advocate for Yourself",
      titleCn: "为自己发声",
      tip: "Learn to communicate your needs clearly and don't hesitate to ask for accommodations.",
      tipCn: "学会清楚地表达你的需求，不要犹豫请求适应。"
    }
  ];

  const categories = [
    { name: "All Posts", nameCn: "所有文章", count: blogPosts.length },
    { name: "Coping Strategies", nameCn: "应对策略", count: 1 },
    { name: "Social Connection", nameCn: "社交联系", count: 1 },
    { name: "Daily Living", nameCn: "日常生活", count: 1 },
    { name: "Mental Health", nameCn: "心理健康", count: 1 },
    { name: "Career & Education", nameCn: "职业与教育", count: 1 },
    { name: "Family & Relationships", nameCn: "家庭与关系", count: 1 }
  ];

  return (
    <div className="min-h-screen bg-gradient-calm flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-primary shadow-glow">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Self-Help Guide 自救指南
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Practical insights and strategies for navigating life as a neurodivergent individual.
              <br />
              为神经分化个体导航生活的实用见解和策略。
            </p>
          </div>

          {/* Quick Tips Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              Quick Tips 快速提示
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickTips.map((tip, index) => {
                const IconComponent = tip.icon;
                return (
                  <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur text-center">
                    <CardHeader>
                      <div className="flex justify-center mb-3">
                        <div className="p-3 rounded-full bg-primary/10">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <CardTitle className="text-lg">
                        {tip.title}
                        <br />
                        <span className="text-base font-medium text-muted-foreground">{tip.titleCn}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">{tip.tip}</p>
                      <p className="text-sm text-muted-foreground">{tip.tipCn}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <Separator className="my-12" />

          {/* Blog Categories */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Browse by Category 按类别浏览
            </h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <Badge key={index} variant="outline" className="border-primary/30 hover:bg-primary/10 cursor-pointer text-sm px-4 py-2">
                  {category.name} {category.nameCn} ({category.count})
                </Badge>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid gap-8">
            <h2 className="text-2xl font-bold text-foreground">
              Latest Articles 最新文章
            </h2>
            
            {blogPosts.map((post) => (
              <Card key={post.id} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-foreground mb-2">
                        {post.title}
                      </CardTitle>
                      <p className="text-lg text-muted-foreground mb-3">{post.titleCn}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <Badge variant="outline" className="border-warm/30 text-warm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-muted-foreground leading-relaxed mb-2">
                      {post.excerpt}
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {post.excerptCn}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 pt-4 border-t">
                    <Button className="bg-gradient-primary shadow-soft hover:shadow-glow">
                      Read More 阅读更多
                    </Button>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Discuss 讨论
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Newsletter and Contribution Section */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8 items-start">
            {/* Newsletter Signup */}
            <div className="bg-gradient-primary rounded-2xl p-8 shadow-soft text-primary-foreground">
              <div className="text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h3 className="text-2xl font-bold mb-4">
                  Stay Updated 保持更新
                </h3>
                <p className="mb-6 opacity-90">
                  Subscribe to our newsletter for the latest self-help articles and insights.
                  <br />
                  订阅我们的新闻通讯，获取最新的自助文章和见解。
                </p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  Subscribe 订阅
                </Button>
              </div>
            </div>

            {/* Contact for Contributions */}
            <Card className="shadow-soft bg-gradient-warm border-0 h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold text-foreground mb-4">
                  Want to Contribute? 想要贡献文章？
                </h4>
                <p className="text-muted-foreground mb-6">
                  Share your experiences and insights to help others in the community.
                  <br />
                  分享您的经验和见解，帮助社区中的其他人。
                </p>
                <Button className="bg-primary shadow-glow hover:shadow-xl">
                  Submit Article 提交文章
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

export default HelpGuide;