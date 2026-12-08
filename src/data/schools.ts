type SchoolSource = { url: string; title: string; titleEn: string };
type School = {
  name: string;
  nameEn: string;
  address: string;
  addressEn: string;
  phone: string;
  phoneLabel: "admissionsPhone" | "institutionPhone" | "administrationPhone" | "hearingDepartmentPhone";
  wechatName?: string;
  aliases?: string[];
  type: string;
  typeEn: string;
  region: string;
  regionEn: string;
  country: string;
  countryEn: string;
  services: string[];
  servicesEn: string[];
  sources: SchoolSource[];
};

// Date the linked public documents were checked, not a guarantee that a phone line is operational.
export const directorySourcesChecked = "2026-12-08";

export const schools: School[] = [
  {
    name: "温州市特殊教育学校",
    nameEn: "Wenzhou Special Education School",
    address: "温州市永嘉县瓯北镇和二村舟山路418号",
    addressEn: "418 Zhoushan Road, He'er Village, Oubei, Yongjia County, Wenzhou",
    phone: "0577-57677901",
    phoneLabel: "admissionsPhone",
    type: "综合特教", typeEn: "Comprehensive Special Education",
    region: "温州", regionEn: "Wenzhou", country: "中国", countryEn: "China",
    services: ["听障教育", "视障教育", "智力障碍教育"],
    servicesEn: ["Education for students who are deaf or hard of hearing", "Education for students with visual disabilities", "Education for students with intellectual disabilities"],
    sources: [
      { url: "https://www.ohedu.cn/Art/Art_10/Art_10_111826.aspx", title: "瓯海区教育局：2026 年招生文件", titleEn: "Ouhai Education Bureau: 2026 admissions policy" },
      { url: "https://jyyjy.lcedu.net.cn/art/2026/12/7/art_10796_493509.html", title: "鹿城区教育研究院：校址", titleEn: "Lucheng Education Research Institute: campus address" },
    ],
  },
  {
    name: "温州市瓯海区特殊教育学校",
    nameEn: "Ouhai District Special Education School, Wenzhou",
    address: "温州市瓯海区丽岙街道泊岙村育才路432号（公开报名地址）",
    addressEn: "432 Yucai Road, Bo'ao Village, Li'ao, Ouhai, Wenzhou (published registration address)",
    phone: "0577-85391911",
    phoneLabel: "admissionsPhone",
    wechatName: "温州市瓯海区特殊教育学校",
    type: "康复教育", typeEn: "Rehabilitation Education",
    region: "温州", regionEn: "Wenzhou", country: "中国", countryEn: "China",
    services: ["特殊教育", "康复训练", "感统训练"],
    servicesEn: ["Special education", "Rehabilitation training", "Sensory integration training"],
    sources: [
      { url: "https://www.ohedu.cn/Art/Art_10/Art_10_111826.aspx", title: "瓯海教育局：2026 年招生通知", titleEn: "Ouhai Education Bureau: 2026 admissions notice" },
      { url: "https://www.ohedu.cn/Art/Art_9/Art_9_111238.aspx", title: "学校公告：报名地址", titleEn: "School notice: registration address" },
    ],
  },
  {
    name: "北京市健翔学校（人大校区）",
    nameEn: "Beijing Jianxiang School (Renmin University Campus)",
    address: "北京市海淀区人大南路6号",
    addressEn: "6 Renmin University South Road, Haidian, Beijing",
    phone: "010-62561849",
    phoneLabel: "institutionPhone",
    aliases: ["海淀区培智中心学校", "海淀区培智学校"],
    type: "综合特教", typeEn: "Comprehensive Special Education",
    region: "北京", regionEn: "Beijing", country: "中国", countryEn: "China",
    services: ["特殊教育"], servicesEn: ["Special education"],
    sources: [
      { url: "https://map.beijing.gov.cn/place?categoryId=xx&placeId=684a7986f8f52a79c0ac7d91", title: "北京 12345 服务导图", titleEn: "Beijing 12345 public service directory" },
    ],
  },
  {
    name: "上海市浦东新区特殊教育学校",
    nameEn: "Pudong New Area Special Education School, Shanghai",
    address: "上海市浦东新区羽山路1890号",
    addressEn: "1890 Yushan Road, Pudong New Area, Shanghai",
    phone: "021-68561915",
    phoneLabel: "admissionsPhone",
    type: "综合特教", typeEn: "Comprehensive Special Education",
    region: "上海", regionEn: "Shanghai", country: "中国", countryEn: "China",
    services: ["自闭症学生教育", "智力障碍教育", "脑瘫学生教育", "听障教育"],
    servicesEn: ["Education for autistic students", "Education for students with intellectual disabilities", "Education for students with cerebral palsy", "Education for students who are deaf or hard of hearing"],
    sources: [
      { url: "https://www.pudong.gov.cn/zwgk/ywjy/2026/97/354046.html", title: "浦东新区教育局：2026 年特教招生公示", titleEn: "Pudong Education Bureau: 2026 special education admissions" },
    ],
  },
  {
    name: "广州市启聪学校",
    nameEn: "Guangzhou Qicong School",
    address: "广州市白云区黄石北路199号",
    addressEn: "199 Huangshi North Road, Baiyun, Guangzhou",
    phone: "020-31529464",
    phoneLabel: "institutionPhone",
    type: "听力康复", typeEn: "Hearing Rehabilitation",
    region: "广州", regionEn: "Guangzhou", country: "中国", countryEn: "China",
    services: ["听障教育", "融合教育"],
    servicesEn: ["Education for students who are deaf or hard of hearing", "Inclusive education"],
    sources: [
      { url: "https://jyj.gz.gov.cn/gk/zfxxgkml/zzjg/jgzn/content/post_11102938.html", title: "广州市教育局：直属单位名录", titleEn: "Guangzhou Education Bureau: institutions directory" },
      { url: "https://jyj.gz.gov.cn/yw/jyxtdt/content/post_10915463.html", title: "广州市教育局：办学介绍", titleEn: "Guangzhou Education Bureau: school profile" },
    ],
  },
  {
    name: "卡梅尔高中（特殊教育）",
    nameEn: "Carmel High School (Special Education)",
    address: "520 E Main Street, Carmel, IN 46032, USA",
    addressEn: "520 E Main Street, Carmel, IN 46032, USA",
    phone: "+1-317-846-7721",
    phoneLabel: "institutionPhone",
    aliases: ["Carmel Clay Schools"],
    type: "综合特教", typeEn: "Comprehensive Special Education",
    region: "印第安纳州", regionEn: "Indiana", country: "美国", countryEn: "United States",
    services: ["特殊教育", "功能性学科学习", "过渡教育"],
    servicesEn: ["Special education", "Functional academics", "Transition program"],
    sources: [
      { url: "https://www.ccs.k12.in.us/chs/academics/special-education", title: "卡梅尔高中：特殊教育与校方联系方式", titleEn: "Carmel High School: special education and school contact" },
    ],
  },
  {
    name: "UNC TEACCH 自闭症项目（总部）",
    nameEn: "UNC TEACCH Autism Program (Headquarters)",
    address: "100 Renee Lynne Court, Carrboro, NC 27510, USA",
    addressEn: "100 Renee Lynne Court, Carrboro, NC 27510, USA",
    phone: "+1-919-966-2174",
    phoneLabel: "administrationPhone",
    type: "研究机构", typeEn: "Research Institution",
    region: "北卡罗来纳州", regionEn: "North Carolina", country: "美国", countryEn: "United States",
    services: ["自闭症项目", "培训与研究"], servicesEn: ["Autism program", "Training and research"],
    sources: [
      { url: "https://teacch.com/about-us/contact-us/", title: "UNC TEACCH：总部联系方式", titleEn: "UNC TEACCH: headquarters contact" },
    ],
  },
];
