/**
 * ============================================================
 *  网站的所有内容都在这个文件里 —— 想改文字，只改这里就行
 * ============================================================
 *  标了 TODO 的地方是还没填的信息
 */

export const profile = {
  name: 'Guoda',
  role: 'Java 后端开发',
  tagline: '用 Spring Boot 构建可靠的后端服务，关注接口设计与数据一致性，也在用 AI 加速学习与开发。',
  school: '惠州学院 · 软件工程 · 本科 2028 届',
  intent: '求职意向：Java 后端实习 · 深圳',
  email: '3137671142@qq.com',
  github: 'https://github.com/godda123',
  resume: '', // TODO 可选：简历 PDF 链接，留空则不显示按钮
}

/** 核心亮点：显示在左侧最显眼的位置，建议 3 条，每条一句话 */
export const strengths = [
  { title: 'Java 后端', desc: 'Spring Boot + MyBatis-Plus 开发票务系统后端' },
  { title: '数据与并发', desc: 'MySQL 建模，原子扣减库存与事务防超卖' },
  { title: 'AI 辅助开发', desc: '用 Vibe Coding 从 0 到 1 交付全栈产品' },
]

export const about = [
  '惠州学院软件工程专业在读（2028 届），专注 Java 后端方向。用 Spring Boot 做过票务系统，关注接口设计、数据一致性与并发场景下的库存控制。同时积极使用 AI 编程工具快速搭建全栈产品，把精力放在需求拆解与问题排查上。',
]

export type SkillGroup = { title: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    title: '后端',
    items: ['Java 21', 'Spring Boot', 'Spring MVC', 'MyBatis-Plus', 'Spring Data JPA', 'RESTful API'],
  },
  {
    title: '数据库',
    items: ['MySQL'],
  },
  {
    title: 'AI 辅助开发',
    items: ['Vibe Coding', 'React + TypeScript（AI 辅助）'],
  },
  {
    title: '工具',
    items: ['Git / GitHub', 'Maven', 'IntelliJ IDEA'],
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
      '面向演出售票场景的后端服务，包含活动查询、票档库存与下单流程，由 JPA 初版重构为 MyBatis-Plus，重点解决并发下单的超卖问题。',
    highlights: [
      '条件 UPDATE 原子扣减库存，数据库层面防止超卖',
      '@Transactional 保证扣库存与生成订单的一致性，失败自动回滚',
      '全局异常处理，按业务场景返回统一错误响应',
      '分层架构：Controller / Service / Mapper / DTO',
    ],
    tech: ['Java 21', 'Spring Boot', 'MyBatis-Plus', 'MySQL'],
    github: '', // TODO 仓库创建并推送后填：https://github.com/godda123/ticket-system-plus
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
    github: '', // TODO 仓库设为 Public 后填：https://github.com/godda123/pet
  },
]
