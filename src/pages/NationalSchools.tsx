import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; 
import { Input } from "@/components/ui/input";
import { MapPin, Search, Phone, Globe, Users } from "lucide-react";
import { useState } from "react";

const NationalSchools = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const provinces = [
    {
      name: "浙江省",
      schools: [
        {
          name: "杭州市启智学校",
          city: "杭州市",
          address: "杭州市西湖区文三路",
          phone: "0571-87654321",
          type: "综合特教",
          capacity: "300人"
        },
        {
          name: "宁波市特殊教育中心学校",
          city: "宁波市", 
          address: "宁波市海曙区中山路",
          phone: "0574-87123456",
          type: "康复教育",
          capacity: "450人"
        }
      ]
    },
    {
      name: "江苏省",
      schools: [
        {
          name: "南京市盲人学校",
          city: "南京市",
          address: "南京市玄武区中央路",
          phone: "025-83456789",
          type: "视障教育",
          capacity: "200人"
        },
        {
          name: "苏州市特殊教育学校",
          city: "苏州市",
          address: "苏州市姑苏区人民路",
          phone: "0512-65987321",
          type: "综合特教",
          capacity: "380人"
        }
      ]
    },
    {
      name: "上海市",
      schools: [
        {
          name: "上海市第四聋校",
          city: "上海市",
          address: "上海市黄浦区南京东路",
          phone: "021-63456789",
          type: "听障教育",
          capacity: "250人"
        },
        {
          name: "上海市辅读学校",
          city: "上海市",
          address: "上海市徐汇区衡山路",
          phone: "021-54987654",
          type: "智障教育",
          capacity: "320人"
        }
      ]
    },
    {
      name: "广东省",
      schools: [
        {
          name: "广州市启聪学校",
          city: "广州市",
          address: "广州市天河区天河路",
          phone: "020-87654321",
          type: "听障教育",
          capacity: "400人"
        },
        {
          name: "深圳元平特殊教育学校",
          city: "深圳市",
          address: "深圳市龙岗区布吉街道",
          phone: "0755-28123456",
          type: "综合特教",
          capacity: "600人"
        }
      ]
    }
  ];

  const filteredProvinces = provinces.map(province => ({
    ...province,
    schools: province.schools.filter(school => 
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.type.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(province => province.schools.length > 0);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "综合特教":
        return "bg-primary/10 text-primary border-primary/20";
      case "康复教育":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      case "听障教育":
        return "bg-warm/10 text-warm-foreground border-warm/20";
      case "视障教育":
        return "bg-accent/10 text-accent-foreground border-accent/20";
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
              <div className="p-4 rounded-full bg-secondary shadow-glow">
                <Globe className="h-8 w-8 text-secondary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              全国特殊教育学校信息
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              汇集全国各地特殊教育资源，为每个家庭找到最适合的教育选择
            </p>
          </div>

          <div className="mb-8">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="搜索学校名称、城市或类型..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card/80 backdrop-blur"
              />
            </div>
          </div>

          <div className="space-y-8">
            {filteredProvinces.map((province, provinceIndex) => (
              <div key={provinceIndex}>
                <div className="flex items-center mb-6">
                  <h2 className="text-2xl font-bold text-foreground">{province.name}</h2>
                  <Badge className="ml-4 bg-primary/10 text-primary border-primary/20">
                    {province.schools.length} 所学校
                  </Badge>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {province.schools.map((school, schoolIndex) => (
                    <Card key={schoolIndex} className="shadow-soft hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <CardTitle className="text-xl text-foreground">
                            {school.name}
                          </CardTitle>
                          <Badge className={getTypeColor(school.type)}>
                            {school.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div className="grid gap-3">
                          <div className="flex items-start space-x-3">
                            <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-foreground text-sm">地址</p>
                              <p className="text-muted-foreground text-sm">{school.address}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start space-x-3">
                            <Phone className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-foreground text-sm">联系电话</p>
                              <p className="text-muted-foreground text-sm">{school.phone}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start space-x-3">
                            <Users className="h-4 w-4 text-warm mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-foreground text-sm">办学规模</p>
                              <p className="text-muted-foreground text-sm">{school.capacity}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-3 pt-4 border-t">
                          <Button size="sm" className="bg-gradient-primary shadow-soft hover:shadow-glow">
                            电话咨询
                          </Button>
                          <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                            了解详情
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredProvinces.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                没有找到匹配的学校信息
              </div>
              <Button onClick={() => setSearchTerm("")} variant="outline">
                清除搜索
              </Button>
            </div>
          )}

          <div className="mt-12 bg-gradient-warm rounded-2xl p-8 shadow-soft">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                信息持续更新中
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                我们正在不断收集和更新全国各地的特殊教育学校信息。如果您知道其他优质的特教学校，
                欢迎提供信息帮助我们完善数据库。
              </p>
              <Button size="lg" className="bg-primary shadow-glow hover:shadow-xl">
                提交学校信息
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NationalSchools;