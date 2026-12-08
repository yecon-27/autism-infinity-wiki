import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, MessageCircle, Search, Globe, BookOpen } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import Footer from "@/components/Footer";
import { schools } from "@/data/schools";
import { toast } from "@/hooks/use-toast";

const normalizeSearchText = (text: string) => text.normalize("NFKC").toLowerCase().trim();

const Schools = () => {
  const { t, language } = useTranslation();

  const copyWeChat = async (account: string) => {
    try {
      await navigator.clipboard.writeText(account);
      toast({ title: t("wechatNameCopied") });
    } catch {
      toast({ title: t("wechatNameCopyFailed"), description: account });
    }
  };
  const searchInput = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("中国");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const getTypeColor = (type: string) => {
    switch (type) {
      case "综合特教":
        return "bg-primary/10 text-primary border-primary/20";
      case "康复教育":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      case "智力康复":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      case "听力康复":
        return "bg-accent/10 text-accent-foreground border-accent/20";
      case "自闭症专项":
        return "bg-primary/20 text-primary border-primary/30";
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const query = normalizeSearchText(searchTerm);
  const searchTerms = query ? query.split(/\s+/) : [];
  const filteredSchools = schools.filter(school => {
    const searchableFields = [
      school.name, school.nameEn,
      school.address, school.addressEn,
      school.region, school.regionEn,
      school.type, school.typeEn, ...(school.aliases ?? []),
      ...school.services, ...school.servicesEn,
    ].map(normalizeSearchText);
    const matchesSearch = searchTerms.every(term => searchableFields.some(field =>
      field.includes(term) || (term === "特教" && field.includes("特殊教育"))
    ));

    const matchesCountry = school.country === selectedCountry;
    const matchesCity = selectedCity === "all" || school.region === selectedCity;
    
    const matchesType = selectedType === "all" || school.type === selectedType;
    
    return matchesSearch && matchesCountry && matchesCity && matchesType;
  });

  // 构建层级地区数据
  const regionHierarchy = {
    "中国": ["温州", "北京", "上海", "广州"],
    "美国": ["印第安纳州", "北卡罗来纳州"]
  };

  // 地区翻译映射
  const regionTranslations = {
    "温州": "Wenzhou",
    "北京": "Beijing", 
    "上海": "Shanghai",
    "广州": "Guangzhou",
    "印第安纳州": "Indiana",
    "北卡罗来纳州": "North Carolina"
  };

  const countries = Object.keys(regionHierarchy);
  const cities = regionHierarchy[selectedCountry] || [];
  const types = ["all", "综合特教", "康复教育", "智力康复", "听力康复", "自闭症专项", "研究机构"];

  // 当国家改变时，重置城市选择
  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    setSelectedCity("all");
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-primary shadow-glow">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {t('schoolsTitle')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('schoolsSubtitle')}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{t("confirmWithInstitution")}</p>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  ref={searchInput}
                  type="search"
                  aria-label={t('schoolSearchLabel')}
                  placeholder={t('searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              {/* 国家选择 */}
              <Select value={selectedCountry} onValueChange={handleCountryChange}>
                <SelectTrigger>
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="选择国家" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>
                      {language === 'zh' ? country : t(country === '中国' ? 'china' : 'usa')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* 城市选择 */}
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger>
                  <MapPin className="h-4 w-4 mr-2" />
                  <SelectValue placeholder={t(selectedCountry === '美国' ? 'selectState' : 'selectCity')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t(selectedCountry === '美国' ? 'allStates' : 'allCities')}</SelectItem>
                  {cities.map(city => (
                    <SelectItem key={city} value={city}>
                      {language === 'zh' ? city : regionTranslations[city] || city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* 类型选择 */}
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder={t('selectType')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allTypes')}</SelectItem>
                  {types.slice(1).map(type => (
                    <SelectItem key={type} value={type}>
                      {language === 'zh' ? type : t(
                        type === '综合特教' ? 'comprehensiveSpecialEd' :
                        type === '康复教育' ? 'rehabilitationEducation' :
                        type === '智力康复' ? 'intellectualRehab' :
                        type === '听力康复' ? 'hearingRehab' :
                        type === '自闭症专项' ? 'autismSpecialized' :
                        type === '研究机构' ? 'researchInstitution' : 'allTypes'
                      )}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div role="status" className="text-sm text-muted-foreground mb-6">
            {t('foundSchools')} {filteredSchools.length} {t(filteredSchools.length === 1 ? 'schoolCountSingular' : 'schoolsCount')}
          </div>

          {/* Schools Grid */}
          <div className="grid gap-6">
            {filteredSchools.map((school, index) => (
              <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl text-foreground mb-2">
                        {language === 'zh' ? school.name : school.nameEn}
                      </CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <Badge className={getTypeColor(school.type)}>
                          {language === 'zh' ? school.type : school.typeEn}
                        </Badge>
                        <Badge variant="outline" className="border-accent/30">
                          {language === 'zh' ? `${school.region}, ${school.country}` : `${school.regionEn}, ${school.countryEn}`}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">{t('address')}</p>
                          <p className="text-muted-foreground">{language === 'zh' ? school.address : school.addressEn}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Phone className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">{t(school.phoneLabel)}</p>
                          <p className="text-muted-foreground">{school.phone}</p>
                        </div>
                      </div>
                      
                      {school.wechatName && (
                        <div className="flex items-start space-x-3">
                          <MessageCircle className="h-5 w-5 text-warm mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-foreground">{t('wechatPublicName')}</p>
                            <p className="text-muted-foreground">{school.wechatName}</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <p className="font-medium text-foreground mb-3">{t('services')}</p>
                      <div className="space-y-2">
                        {(language === 'zh' ? school.services : school.servicesEn).map((service, serviceIndex) => (
                          <Badge
                            key={serviceIndex}
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10 mr-2 mb-1"
                          >
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4 space-y-2">
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                      {school.sources.map(source => (
                        <li key={source.url}>
                          <a className="text-sm text-teal-800 dark:text-teal-300 underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">
                            {language === "zh" ? source.title : source.titleEn}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-3">
                    <Button asChild className="bg-teal-800 text-white hover:bg-teal-900 shadow-soft">
                      <a href={`tel:${school.phone.replace(/[^+0-9]/g, "")}`}>
                        {t("callInstitution")}
                      </a>
                    </Button>
                    {school.wechatName && (
                      <Button variant="outline" onClick={() => void copyWeChat(school.wechatName!)}>
                        {t("copyWeChatName")}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSchools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {t('noSchoolsFound')}
              </p>
              {searchTerms.length > 0 && (
                <p className="mt-2 text-sm text-muted-foreground">{t("schoolSearchCountryHint")}</p>
              )}
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCountry("中国");
                  setSelectedCity("all");
                  setSelectedType("all");
                  searchInput.current?.focus();
                }}
              >
                {t("clearSchoolFilters")}
              </Button>
            </div>
          )}

          <section className="mt-12 rounded-2xl bg-gradient-warm p-8 text-center shadow-soft" aria-labelledby="school-directory-help">
            <h2 id="school-directory-help" className="mb-3 text-2xl font-bold text-foreground">
              {t("needHelp")}
            </h2>
            <p className="text-muted-foreground">{t("schoolDirectoryPhoneHelp")}</p>
            <p className="mt-2 text-muted-foreground">
              {t("schoolDirectoryFeedback")}{" "}
              <a
                href="mailto:contact@neurodiversity.care"
                aria-describedby="school-directory-email-privacy"
                className="font-medium text-teal-800 dark:text-teal-300 underline underline-offset-4"
              >
                {t("schoolDirectoryEmail")}
              </a>
            </p>
            <p id="school-directory-email-privacy" className="mt-2 text-sm text-muted-foreground">
              {t("schoolDirectoryEmailPrivacy")}
            </p>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Schools;