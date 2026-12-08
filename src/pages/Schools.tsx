import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, MessageCircle, Search, Globe, BookOpen } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";

const Schools = () => {
  const { t, language } = useTranslation();

  const copyWeChat = async (account: string) => {
    try {
      await navigator.clipboard.writeText(account);
      toast({ title: t("wechatCopied") });
    } catch {
      toast({ title: t("wechatCopyFailed"), description: account });
    }
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("中国");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const schools = [
    {
      name: "温州市特殊教育学校",
      nameEn: "Wenzhou Special Education School",
      address: "温州市鹿城区车站大道717号",
      addressEn: "717 Chegzhan Avenue, Lucheng District, Wenzhou",
      phone: "0577-88363863",
      wechat: "wztsjy",
      type: "综合特教",
      typeEn: "Comprehensive Special Education",
      region: "温州",
      regionEn: "Wenzhou",
      country: "中国",
      countryEn: "China",
      services: ["听力康复", "智力康复", "自闭症康复", "职业教育"],
      servicesEn: ["Hearing Rehabilitation", "Intellectual Rehabilitation", "Autism Rehabilitation", "Vocational Education"],
    },
    {
      name: "温州市瓯海区特殊教育学校",
      nameEn: "Wenzhou Ouhai Special Education School",
      address: "温州市瓯海区梧田街道",
      addressEn: "Wutian Street, Ouhai District, Wenzhou",
      phone: "0577-86570123",
      wechat: "ohtsjy",
      type: "康复教育",
      typeEn: "Rehabilitation Education",
      region: "温州",
      regionEn: "Wenzhou",
      country: "中国",
      countryEn: "China",
      services: ["早期干预", "感统训练", "言语治疗", "行为矫正"],
      servicesEn: ["Early Intervention", "Sensory Integration", "Speech Therapy", "Behavior Modification"],
    },
    {
      name: "北京市海淀区培智学校",
      nameEn: "Beijing Haidian School for Intellectual Disabilities",
      address: "北京市海淀区万寿路西街11号",
      addressEn: "11 West Wanshou Road, Haidian District, Beijing",
      phone: "010-68165432",
      wechat: "bjhdpz",
      type: "智力康复",
      typeEn: "Intellectual Rehabilitation",
      region: "北京",
      regionEn: "Beijing",
      country: "中国",
      countryEn: "China",
      services: ["认知训练", "生活技能", "社会适应", "职业预备"],
      servicesEn: ["Cognitive Training", "Life Skills", "Social Adaptation", "Vocational Preparation"],
    },
    {
      name: "上海市浦东新区特殊教育学校",
      nameEn: "Shanghai Pudong Special Education School",
      address: "上海市浦东新区华夏西路5288号",
      addressEn: "5288 West Huaxia Road, Pudong New District, Shanghai",
      phone: "021-58855678",
      wechat: "shpdtsjy",
      type: "综合特教",
      typeEn: "Comprehensive Special Education",
      region: "上海",
      regionEn: "Shanghai", 
      country: "中国",
      countryEn: "China",
      services: ["多重障碍教育", "自闭症干预", "艺术治疗", "家庭支持"],
      servicesEn: ["Multiple Disabilities Education", "Autism Intervention", "Art Therapy", "Family Support"],
    },
    {
      name: "广州市越秀区启聪学校",
      nameEn: "Guangzhou Yuexiu School for the Deaf",
      address: "广州市越秀区建设大马路8号",
      addressEn: "8 Jianshe Main Road, Yuexiu District, Guangzhou",
      phone: "020-83336789",
      wechat: "gzyxqc",
      type: "听力康复",
      typeEn: "Hearing Rehabilitation",
      region: "广州",
      regionEn: "Guangzhou",
      country: "中国",
      countryEn: "China",
      services: ["听力语言康复", "人工耳蜗康复", "手语教学", "融合教育"],
      servicesEn: ["Auditory-Verbal Rehabilitation", "Cochlear Implant Rehabilitation", "Sign Language", "Inclusive Education"],
    },
    {
      name: "Carmel Clay Schools - Autism Program",
      nameEn: "Carmel Clay Schools - Autism Program", 
      address: "520 E Main St, Carmel, IN 46032, USA",
      addressEn: "520 E Main St, Carmel, IN 46032, USA",
      phone: "+1-317-844-9961",
      wechat: "N/A",
      type: "自闭症专项",
      typeEn: "Autism Specialized",
      region: "印第安纳州",
      regionEn: "Indiana",
      country: "美国",
      countryEn: "United States",
      services: ["应用行为分析", "社交技能训练", "感觉统合", "过渡规划"],
      servicesEn: ["Applied Behavior Analysis", "Social Skills Training", "Sensory Integration", "Transition Planning"],
    },
    {
      name: "TEACCH Autism Program",
      nameEn: "TEACCH Autism Program",
      address: "100 Renee Lynne Ct, Carrboro, NC 27510, USA",
      addressEn: "100 Renee Lynne Ct, Carrboro, NC 27510, USA",
      phone: "+1-919-966-2174",
      wechat: "N/A",
      type: "研究机构",
      typeEn: "Research Institution",
      region: "北卡罗来纳州",
      regionEn: "North Carolina",
      country: "美国",
      countryEn: "United States",
      services: ["结构化教学", "评估诊断", "家长培训", "专业培训"],
      servicesEn: ["Structured Teaching", "Assessment & Diagnosis", "Parent Training", "Professional Training"],
    }
  ];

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

  const filteredSchools = schools.filter(school => {
    const matchesSearch = searchTerm === "" || 
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    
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
          </div>

          {/* Search and Filter Section */}
          <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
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
                  <SelectValue placeholder={t('selectCity')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allCities')}</SelectItem>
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

          <div className="text-sm text-muted-foreground mb-6">
            {t('foundSchools')} {filteredSchools.length} {t('schoolsCount')}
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
                          <p className="font-medium text-foreground">{t('contact')}</p>
                          <p className="text-muted-foreground">{school.phone}</p>
                        </div>
                      </div>
                      
                      {school.wechat !== "N/A" && (
                        <div className="flex items-start space-x-3">
                          <MessageCircle className="h-5 w-5 text-warm mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-foreground">{t('wechatPublic')}</p>
                            <p className="text-muted-foreground">{school.wechat}</p>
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
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                    <Button asChild className="bg-gradient-primary shadow-soft hover:shadow-glow">
                      <a href={`tel:${school.phone.replace(/[^+0-9]/g, "")}`}>
                        {t("callInstitution")}
                      </a>
                    </Button>
                    {school.wechat !== "N/A" && (
                      <Button variant="outline" onClick={() => void copyWeChat(school.wechat)}>
                        {t("copyWeChat")}
                      </Button>
                    )}
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      {t('moreInfo')}
                    </Button>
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
            </div>
          )}

          <div className="mt-12 bg-gradient-warm rounded-2xl p-8 shadow-soft">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {t('needHelp')}
              </h3>
              <p className="text-muted-foreground mb-6">
                {t('needHelpDesc')}
              </p>
              <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                {t('contactUs')}
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Schools;