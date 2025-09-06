import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const WenzhouSchools = () => {
  const schools = [
    {
      name: "温州市特殊教育学校",
      address: "温州市鹿城区车站大道717号",
      phone: "0577-88363863",
      wechat: "wztsjy",
      type: "综合特教",
      services: ["听力康复", "智力康复", "自闭症康复", "职业教育"],
    },
    {
      name: "温州市瓯海区特殊教育学校",
      address: "温州市瓯海区梧田街道",
      phone: "0577-86570123",
      wechat: "ohtsjy",
      type: "康复教育",
      services: ["早期干预", "感统训练", "言语治疗", "行为矫正"],
    },
    {
      name: "温州市龙湾区特殊教育中心",
      address: "温州市龙湾区永兴街道",
      phone: "0577-86966789",
      wechat: "lwtsjzx",
      type: "综合服务",
      services: ["特殊教育", "康复训练", "家长培训", "社会融合"],
    },
    {
      name: "乐清市特殊教育学校",
      address: "乐清市城南街道",
      phone: "0577-62566321",
      wechat: "yqtsjy",
      type: "特殊教育",
      services: ["认知训练", "生活技能", "艺术治疗", "运动康复"],
    },
    {
      name: "瑞安市特殊教育学校",
      address: "瑞安市安阳街道",
      phone: "0577-65806543",
      wechat: "ratsjy",
      type: "康复教育",
      services: ["个别化教育", "职业培训", "心理疏导", "家庭支持"],
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "综合特教":
        return "bg-primary/10 text-primary border-primary/20";
      case "康复教育":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      case "综合服务":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      default:
        return "bg-accent/10 text-accent-foreground border-accent/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              温州地区特殊教育学校
            </h1>
            <p className="text-xl text-muted-foreground">
              为您汇集温州地区优质的特殊教育资源，助力每个孩子的成长之路
            </p>
          </div>

          <div className="grid gap-6">
            {schools.map((school, index) => (
              <Card key={index} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl text-foreground mb-2">
                        {school.name}
                      </CardTitle>
                      <Badge className={getTypeColor(school.type)}>
                        {school.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">地址</p>
                          <p className="text-muted-foreground">{school.address}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Phone className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">联系电话</p>
                          <p className="text-muted-foreground">{school.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <MessageCircle className="h-5 w-5 text-warm mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">微信公众号</p>
                          <p className="text-muted-foreground">{school.wechat}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium text-foreground mb-3">提供服务</p>
                      <div className="flex flex-wrap gap-2">
                        {school.services.map((service, serviceIndex) => (
                          <Badge
                            key={serviceIndex}
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10"
                          >
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                    <Button className="bg-gradient-primary shadow-soft hover:shadow-glow">
                      电话咨询
                    </Button>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      关注公众号
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-gradient-warm rounded-2xl p-8 shadow-soft">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                需要更多帮助？
              </h3>
              <p className="text-muted-foreground mb-6">
                如果您需要其他地区的特教学校信息，或者有任何疑问，欢迎联系我们。
              </p>
              <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                联系我们
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WenzhouSchools;