import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NeuroInclusiveGame from "@/components/NeuroInclusiveGame";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Gamepad2,
  Calendar,
  Users,
  GraduationCap,
  Target,
  Heart,
  Download,
  Star,
  Brain,
} from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const GameSpace = () => {
  const { t, language } = useTranslation();
  const gameCategories = [
    {
      icon: Calendar,
      titleKey: "habitTrackingGames",
      descriptionKey: "habitTrackingDesc",
      color: "bg-primary",
      games: [
        {
          nameKey: "dailyTaskHelper",
          descriptionKey: "dailyTaskHelperDesc",
          rating: 4.8,
          downloads: "10K+",
          statusKey: "inDevelopment",
        },
        {
          nameKey: "habitAdventure",
          descriptionKey: "habitAdventureDesc",
          rating: 4.6,
          downloads: "5K+",
          statusKey: "comingSoon",
        },
      ],
    },
    {
      icon: Users,
      titleKey: "socialSkillsGames",
      descriptionKey: "socialSkillsGamesDesc",
      color: "bg-secondary",
      games: [
        {
          nameKey: "expressionMaster",
          descriptionKey: "expressionMasterDesc",
          rating: 4.7,
          downloads: "15K+",
          statusKey: "released",
        },
        {
          nameKey: "conversationPractice",
          descriptionKey: "conversationPracticeDesc",
          rating: 4.5,
          downloads: "8K+",
          statusKey: "released",
        },
      ],
    },
    {
      icon: GraduationCap,
      titleKey: "educationalGames",
      descriptionKey: "educationalGamesDesc",
      color: "bg-warm",
      games: [
        {
          nameKey: "cognitiveTraining",
          descriptionKey: "cognitiveTrainingDesc",
          rating: 4.9,
          downloads: "20K+",
          statusKey: "released",
        },
        {
          nameKey: "mathGarden",
          descriptionKey: "mathGardenDesc",
          rating: 4.4,
          downloads: "12K+",
          statusKey: "released",
        },
      ],
    },
    {
      icon: Target,
      titleKey: "strategyGames",
      descriptionKey: "strategyGamesDesc",
      color: "bg-accent",
      games: [
        {
          nameKey: "logicChallenge",
          descriptionKey: "logicChallengeDesc",
          rating: 4.3,
          downloads: "7K+",
          statusKey: "released",
        },
        {
          nameKey: "strategyGames",
          descriptionKey: "strategyGamesDesc",
          rating: 4.6,
          downloads: "9K+",
          statusKey: "inDevelopment",
        },
      ],
    },
    {
      icon: Heart,
      titleKey: "emotionalRegulationGames",
      descriptionKey: "emotionalRegulationGamesDesc",
      color: "bg-muted",
      games: [
        {
          nameKey: "emotionManager",
          descriptionKey: "emotionManagerDesc",
          rating: 4.8,
          downloads: "18K+",
          statusKey: "released",
        },
        {
          nameKey: "meditationGarden",
          descriptionKey: "meditationGardenDesc",
          rating: 4.7,
          downloads: "11K+",
          statusKey: "released",
        },
      ],
    },
  ];

  const getStatusColor = (statusKey: string) => {
    switch (statusKey) {
      case "released":
        return "bg-primary/10 text-primary border-primary/20";
      case "inDevelopment":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      case "comingSoon":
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
              {t('gameSpaceTitle')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('gameSpaceSubtitle')}
            </p>
          </div>

          {/* Interactive Demo Game */}
          <div className="mb-16">
            <div className="flex items-center mb-6">
              <div className="p-3 rounded-full bg-gradient-primary shadow-soft mr-4">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {t('neuroInclusiveMemoryGame')}
                </h2>
                <p className="text-muted-foreground">
                  {t('memoryGameDesc')}
                </p>
              </div>
            </div>
            <NeuroInclusiveGame />
          </div>

          <div className="space-y-12">
            {gameCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <div key={categoryIndex}>
                  <div className="flex items-center mb-6">
                    <div
                      className={`p-3 rounded-full ${category.color} shadow-soft mr-4`}
                    >
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">
                        {t(category.titleKey as any)}
                      </h2>
                      <p className="text-muted-foreground">
                        {t(category.descriptionKey as any)}
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {category.games.map((game, gameIndex) => (
                      <Card
                        key={gameIndex}
                        className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur"
                      >
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-xl text-foreground">
                              {t(game.nameKey as any)}
                            </CardTitle>
                            <Badge className={getStatusColor(game.statusKey)}>
                              {t(game.statusKey as any)}
                            </Badge>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <p className="text-muted-foreground">
                            {t(game.descriptionKey as any)}
                          </p>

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
                            {game.statusKey === "released" ? (
                              <>
                                <Button className="bg-gradient-primary shadow-soft hover:shadow-glow">
                                  <Download className="mr-2 h-4 w-4" />
                                  {t("download")}
                                </Button>
                                <Button
                                  variant="outline"
                                  className="border-primary text-primary hover:bg-primary/10"
                                >
                                  {t("moreDetails")}
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button
                                  disabled
                                  className="bg-muted text-muted-foreground"
                                >
                                  {t("inDevelopment")}
                                </Button>
                                <Button
                                  variant="outline"
                                  className="border-primary text-primary hover:bg-primary/10"
                                >
                                  {t("notifyWhenReady")}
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
                  {t("developerPartnership")}
                </h3>
                <p className="mb-6 opacity-90">
                  {t("developerPartnershipDesc")}
                </p>
                <div className="flex flex-col gap-3">
                  <Button variant="secondary" size="lg" className="shadow-soft">
                    {t("becomePartner")}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/40 text-white bg-white/10 hover:bg-white/20 hover:border-white/60 backdrop-blur-sm"
                  >
                    {t("submitIdea")}
                  </Button>
                </div>
              </div>
            </div>

            {/* Custom Products */}
            <Card className="shadow-soft bg-gradient-warm border-0 h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold text-foreground mb-4">
                  {t("needCustomProducts")}
                </h4>
                <p className="text-muted-foreground mb-6">
                  {t("needCustomProductsDesc")}
                </p>
                <Button className="bg-primary shadow-glow hover:shadow-xl">
                  {t("contactUs")}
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

export default GameSpace;
