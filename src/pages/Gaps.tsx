import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Users, Cpu, Heart, TrendingUp } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const Gaps = () => {
  const { t, language } = useTranslation();

  const challenges = [
    {
      icon: Users,
      titleKey: "educationTalentShortage",
      severityKey: "severe",
      problemsKeys: [
        "teacherShortage",
        "unevenTeacherQuality",
        "highTurnoverRate",
        "limitedUnderstanding",
      ],
      solutionsKeys: [
        "strengthenTalentTraining",
        "provideProfessionalTraining",
        "improveSalaryProspects",
        "establishMentorSystem",
      ],
    },
    {
      icon: Cpu,
      titleKey: "technologyLagging",
      severityKey: "moderate",
      problemsKeys: [
        "lackTargetedTools",
        "poorPracticality",
        "insufficientPersonalization",
        "limitedCommunicationPlatform",
      ],
      solutionsKeys: [
        "developAITools",
        "designPersonalizedApps",
        "establishManagementPlatform",
        "promoteVRTraining",
      ],
    },
    {
      icon: Heart,
      titleKey: "specialNeedsSupport",
      severityKey: "severe",
      problemsKeys: [
        "sensoryIssuesIgnored",
        "limitedSocialTraining",
        "imperfectEmotionalSupport",
        "lackFamilySupport",
      ],
      solutionsKeys: [
        "createSensoryFriendlyEnvironment",
        "developSocialTrainingPrograms",
        "establishEmotionalSupportNetwork",
        "provideFamilyGuidance",
      ],
    },
  ];

  const getSeverityColor = (severityKey: string) => {
    switch (severityKey) {
      case "severe":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "moderate":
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
              {t("gapsTitle")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t("gapsSubtitle")}
            </p>
          </div>

          <div className="space-y-8">
            {challenges.map((challenge, index) => {
              const IconComponent = challenge.icon;
              return (
                <Card
                  key={index}
                  className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-full bg-primary shadow-soft">
                          <IconComponent className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <CardTitle className="text-2xl text-foreground">
                          {t(challenge.titleKey as any)}
                        </CardTitle>
                      </div>
                      <Badge
                        className={getSeverityColor(challenge.severityKey)}
                      >
                        {t(challenge.severityKey as any)}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
                          {t("existingProblems")}
                        </h4>
                        <ul className="space-y-3">
                          {challenge.problemsKeys.map(
                            (problemKey, problemIndex) => (
                              <li
                                key={problemIndex}
                                className="flex items-start space-x-3"
                              >
                                <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                                <p className="text-muted-foreground">
                                  {t(problemKey as any)}
                                </p>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 text-primary mr-2" />
                          {t("improvementSolutions")}
                        </h4>
                        <ul className="space-y-3">
                          {challenge.solutionsKeys.map(
                            (solutionKey, solutionIndex) => (
                              <li
                                key={solutionIndex}
                                className="flex items-start space-x-3"
                              >
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                                <p className="text-muted-foreground">
                                  {t(solutionKey as any)}
                                </p>
                              </li>
                            )
                          )}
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
                <CardTitle className="text-2xl">
                  {t("actionInitiative")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-6 opacity-90">{t("actionInitiativeDesc")}</p>
                <Button variant="secondary" size="lg" className="shadow-soft">
                  {t("participateAction")}
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-gradient-warm border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">
                  {t("technicalSupport")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  {t("technicalSupportDesc")}
                </p>
                <Button
                  size="lg"
                  className="bg-primary shadow-glow hover:shadow-xl"
                >
                  {t("learnProducts")}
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

export default Gaps;
