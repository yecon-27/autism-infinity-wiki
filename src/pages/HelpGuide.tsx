import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Heart, Brain, Users, Lightbulb, Calendar, MessageSquare } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const HelpGuide = () => {
  const { t, language } = useTranslation();
  
  const blogPosts = [
    {
      id: 1,
      titleKey: "sensoryProcessingTitle",
      excerptKey: "sensoryProcessingExcerpt",
      authorKey: "drSarahChen",
      date: "2024-01-15",
      readTimeKey: "eightMinRead",
      tagsKeys: ["sensoryProcessing", "dailyLife"],
      categoryKey: "copingStrategies"
    },
    {
      id: 2,
      titleKey: "socialSkillsTitle",
      excerptKey: "socialSkillsExcerpt",
      authorKey: "alexThompson",
      date: "2024-01-10",
      readTimeKey: "twelveMinRead",
      tagsKeys: ["socialSkills", "communication"],
      categoryKey: "socialConnection"
    },
    {
      id: 3,
      titleKey: "dailyStructureTitle",
      excerptKey: "dailyStructureExcerpt",
      authorKey: "teamNeurodiversity",
      date: "2024-01-08",
      readTimeKey: "sixMinRead",
      tagsKeys: ["routines", "organization"],
      categoryKey: "dailyLiving"
    },
    {
      id: 4,
      titleKey: "emotionalRegulationTitle",
      excerptKey: "emotionalRegulationExcerpt",
      authorKey: "drMariaRodriguez",
      date: "2024-01-05",
      readTimeKey: "tenMinRead",
      tagsKeys: ["emotionalRegulation", "anxiety"],
      categoryKey: "mentalHealth"
    },
    {
      id: 5,
      titleKey: "workplaceAccommodationsTitle",
      excerptKey: "workplaceAccommodationsExcerpt",
      authorKey: "employmentSupportTeam",
      date: "2024-01-03",
      readTimeKey: "fifteenMinRead",
      tagsKeys: ["employment", "accommodations"],
      categoryKey: "careerEducation"
    },
    {
      id: 6,
      titleKey: "familySupportTitle",
      excerptKey: "familySupportExcerpt",
      authorKey: "familyCounselorLisa",
      date: "2024-01-01",
      readTimeKey: "nineMinRead",
      tagsKeys: ["family", "support"],
      categoryKey: "familyRelationships"
    }
  ];

  const quickTips = [
    {
      icon: Heart,
      titleKey: "selfCareFirst",
      tipKey: "selfCareFirstTip"
    },
    {
      icon: Brain,
      titleKey: "understandBrain",
      tipKey: "understandBrainTip"
    },
    {
      icon: Users,
      titleKey: "findCommunity",
      tipKey: "findCommunityTip"
    },
    {
      icon: Lightbulb,
      titleKey: "advocateYourself",
      tipKey: "advocateYourselfTip"
    }
  ];

  const categories = [
    { nameKey: "allPosts", count: blogPosts.length },
    { nameKey: "copingStrategies", count: 1 },
    { nameKey: "socialConnection", count: 1 },
    { nameKey: "dailyLiving", count: 1 },
    { nameKey: "mentalHealth", count: 1 },
    { nameKey: "careerEducation", count: 1 },
    { nameKey: "familyRelationships", count: 1 }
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
              {t('helpGuideTitle')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('helpGuideSubtitle')}
            </p>
          </div>

          {/* Quick Tips Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {t('quickTips')}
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
                        {t(tip.titleKey as any)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{t(tip.tipKey as any)}</p>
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
              {t('browseByCategory')}
            </h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <Badge key={index} variant="outline" className="border-primary/30 hover:bg-primary/10 cursor-pointer text-sm px-4 py-2">
                  {t(category.nameKey as any)} ({category.count})
                </Badge>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid gap-8">
            <h2 className="text-2xl font-bold text-foreground">
              {t('latestArticles')}
            </h2>
            
            {blogPosts.map((post) => (
              <Card key={post.id} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-foreground mb-2">
                        {t(post.titleKey as any)}
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <span>{t(post.authorKey as any)}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{t(post.readTimeKey as any)}</span>
                      </div>
                      <Badge variant="outline" className="border-warm/30 text-warm">
                        {t(post.categoryKey as any)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(post.excerptKey as any)}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {post.tagsKeys.map((tagKey, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {t(tagKey as any)}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 pt-4 border-t">
                    <Button className="bg-gradient-primary shadow-soft hover:shadow-glow">
                      {t('readMore')}
                    </Button>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      {t('discuss')}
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
                  {t('stayUpdated')}
                </h3>
                <p className="mb-6 opacity-90">
                  {t('stayUpdatedDesc')}
                </p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  {t('subscribe')}
                </Button>
              </div>
            </div>

            {/* Contact for Contributions */}
            <Card className="shadow-soft bg-gradient-warm border-0 h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold text-foreground mb-4">
                  {t('wantToContribute')}
                </h4>
                <p className="text-muted-foreground mb-6">
                  {t('wantToContributeDesc')}
                </p>
                <Button className="bg-primary shadow-glow hover:shadow-xl">
                  {t('submitArticle')}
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