// ============================================
// 站点清单：导航页上有哪些站，全在这里改
//
// 加一个新站：在 sites 里照着加一条，再放一张封面图到 public/art/，
// 然后 npm run build 看效果，npm run deploy 发布。
// ============================================

export const site = {
  title: '云骁的小乐园',
  tagline: '给云骁做的小网站',
  description: '给云骁做的小网站：儿童简笔画、高铁英语等，免费、不用注册，手机平板电脑都能玩。',
  url: 'https://yunxiao.love/',
  github: 'https://github.com/ihrthk/yunxiao-love',
};

export const sites = [
  {
    id: 'stroke-park',
    name: '一笔画',
    nameEn: 'Stroke Park',
    url: '/stroke-park/',
    // 封面左上角的分类角标
    kind: '画画',
    // 适合年龄
    ages: '3-8 岁',
    // 大字：一句话说清这个站是干什么的
    headline: '一笔一笔，把喜欢的东西画出来',
    // 小字：里面有什么
    detail: '172 个作品、1076 个步骤。先看动画，再自己在屏幕上描一描，画完自动打分。',
    tags: ['看着画', '跟着描', '涂一涂', '写汉字'],
    button: '去画画',
    // 这个站的主色，用在角标和按钮上
    color: '#e8a200',
    soft: '#fff3d6',
    // 封面：type 为 inline 时把 SVG 直接写进页面，线条会一笔一笔画出来
    cover: { type: 'inline', src: 'art/stroke-park.svg' },
  },
  {
    id: 'rail-english',
    name: '高铁英语',
    nameEn: 'Rail English',
    url: '/rail-english/',
    kind: '英语',
    ages: '3-10 岁',
    headline: '坐一趟高铁，学一路英语',
    detail: '16 个能点的场景、321 样能点的东西。点一下就听到英语，还有找一找、买票、找座位等玩法。',
    tags: ['点一点会读', '找一找', '买票', '找座位'],
    button: '上车出发',
    color: '#2f6fed',
    soft: '#e7efff',
    // 封面：type 为 image 时当普通图片放
    cover: { type: 'image', src: 'art/rail-english.svg', alt: '高铁站台，停着一列白色的高铁' },
  },
  {
    // 原作者的工程车学英语游戏，fork 后部署在我们自己的域名下
    id: 'little-builders',
    name: 'Little Builders',
    nameEn: '工地小镇',
    url: '/little-builders/',
    kind: '英语',
    ages: '给 4 岁娃做的',
    headline: '开工程车，把英语用起来',
    detail: '开挖掘机挖沙、修路、给小镇居民送货，要听懂英语才能把活干完。不录音、不打分、不显示失败。',
    tags: ['开挖掘机', '3D 小镇', '送货', '不显示失败'],
    button: '去工地',
    color: '#0e8577',
    soft: '#dff4ef',
    cover: { type: 'image', src: 'art/little-builders.webp', alt: '工地上停着黄色挖掘机、红色卡车和一辆蓝色小推土机' },
  },
];
