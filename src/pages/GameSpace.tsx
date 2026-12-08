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
            <Button asChild className="mt-6 bg-teal-800 text-white hover:bg-teal-900 shadow-soft">
              <a href="#memory-game">{t("playMemoryGame")}</a>
            </Button>
          </div>

          {/* Interactive Demo Game */}
          <div id="memory-game" tabIndex={-1} className="mb-16 scroll-mt-20">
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
                            <Badge variant="secondary">
                              {t(game.statusKey === "released" ? "notPlayableHere" : game.statusKey === "comingSoon" ? "featurePlanned" : "inDevelopment")}
                            </Badge>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <p className="text-muted-foreground">
                            {t(game.descriptionKey as any)}
                          </p>

                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <section className="mt-12 rounded-2xl bg-gradient-primary p-8 text-center shadow-soft text-primary-foreground" aria-labelledby="developerPartnership-title">
            <h2 id="developerPartnership-title" className="mb-3 text-2xl font-bold">
              {t("developerPartnership")}
            </h2>
            <p className="mx-auto max-w-2xl opacity-90">
              {t("developerPartnershipDesc")}
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GameSpace;
