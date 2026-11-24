/**
 * ============================================================
 *  网站的所有内容都在这个文件里 —— 想改文字，只改这里就行
 * ============================================================
 *  标了 TODO 的地方请换成你自己的真实信息
 */

export const profile = {
  name: '你的名字', // TODO
  role: 'Java 后端开发 · 全栈学习中',
  tagline: '用 Spring Boot 构建可靠的后端服务，也在用 AI 加速学习现代前端。',
  location: '中国', // TODO
  email: 'you@example.com', // TODO
  github: 'https://github.com/godda123',
  resume: '', // TODO 可选：简历 PDF 链接，留空则不显示按钮
}

/** 核心亮点：显示在左侧最显眼的位置，建议 3 条，每条一句话 */
export const strengths = [
  { title: 'Java 后端', desc: 'Spring Boot + MyBatis-Plus 开发票务、图库后端' },
  { title: '数据与并发', desc: 'MySQL 建模、Redis 缓存，关注库存扣减与防超卖' },
  { title: 'AI 辅助开发', desc: '用 Vibe Coding 从 0 到 1 交付全栈产品' },
]

export const about = [
  '专注 Java 后端方向，用 Spring Boot 做过票务系统、图库平台等项目，关注接口设计、数据一致性与并发场景下的库存控制。同时积极使用 AI 编程工具快速搭建全栈产品，把精力放在需求拆解与问题排查上。',
]

export type SkillGroup = { title: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    title: '后端',
    items: ['Java 21', 'Spring Boot', 'Spring MVC', 'MyBatis-Plus', 'Spring Data JPA', 'RESTful API'],
  },
  {
    title: '数据 & 中间件',
    items: ['MySQL', 'Redis', 'PostgreSQL (Supabase)'],
  },
  {
    title: '前端',
    items: ['TypeScript', 'React', 'Vue 3', 'Vite', 'Tailwind CSS', 'Ant Design Vue'],
  },
  {
    title: '工具',
    items: ['Git', 'Maven', 'IntelliJ IDEA', 'Knife4j / Swagger', 'AI 辅助编程'],
  },
]

export type Project = {
  name: string
  subtitle: string
  description: string
  highlights: string[]
  tech: string[]
  github?: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'Ticket System Plus',
    subtitle: '演出票务系统 · 后端',
    description:
      '面向演出售票场景的后端服务，包含活动管理、票务库存与下单流程，在初版基础上重构为 MyBatis-Plus + Redis 架构。',
    highlights: [
      '活动查询与下单接口，DTO 参数校验',
      '独立库存表管理票档余量，防止超卖',
      '引入 Redis 支撑热点数据访问',
      '全局异常处理，统一错误响应格式',
    ],
    tech: ['Spring Boot', 'MyBatis-Plus', 'MySQL', 'Redis'],
    github: '', // TODO
    featured: true,
  },
  {
    name: 'Paws & Hearts',
    subtitle: '宠物领养与关怀平台 · AI 辅助开发实践',
    description:
      '一次 AI 辅助编程（Vibe Coding）实践：由我负责需求设计、功能拆解与验收，借助 AI 编程工具从 0 到 1 完成的全栈宠物领养平台，探索用 AI 快速把想法变成可用产品。',
    highlights: [
      '梳理领养业务流程，拆解为检索、申请、日记、社区、私信等功能模块',
      '通过提示词驱动 AI 生成代码，并负责联调、排查问题与迭代优化',
      '接入 Supabase 实现数据存储与 JWT 鉴权',
      '沉淀 API 对接、功能清单等项目文档，管理 AI 开发过程',
    ],
    tech: ['AI 辅助编程', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'Supabase'],
    github: '', // TODO 填仓库地址
  },
  {
    name: '云图库平台',
    subtitle: '图片管理平台 · 前后端分离（学习项目）',
    description:
      '跟随教程完成的前后端分离图库项目，用于系统学习企业级后端工程规范。',
    highlights: [
      '统一响应封装、业务异常与错误码体系',
      '分页请求、跨域配置、AOP 切面',
      'Knife4j 生成在线接口文档',
    ],
    tech: ['Spring Boot', 'MyBatis-Plus', 'Vue 3', 'Ant Design Vue', 'Pinia'],
    github: '', // TODO
  },
]
