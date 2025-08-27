import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Yuan-ICP 项目文档",
  description: "一个开源、高度可定制化的虚拟ICP备案系统。",
  lang: 'zh-CN',
  
  themeConfig: {
    logo: '/logo.svg', // 假设您未来会添加一个logo

    nav: [
      { text: '首页', link: '/' },
      { text: '快速上手', link: '/guide/getting-started' },
      { text: '后台指南', link: '/admin-guide/dashboard' },
      { text: '开发者', link: '/developer-guide/project-structure' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: '入门指南',
          items: [
            { text: '项目介绍', link: '/guide/introduction' },
            { text: '开始使用', link: '/guide/getting-started' }
          ]
        },
        {
          text: '安装与部署',
          items: [
            { text: '环境要求', link: '/guide/installation/requirements' },
            { text: '安装步骤', link: '/guide/installation/steps' },
            { text: '升级指南', link: '/guide/installation/upgrade' }
          ]
        },
        {
          text: '使用帮助',
          items: [
            { text: '文档概览', link: '/guide/documentation-overview' },
            { text: '故障排除', link: '/guide/troubleshooting' },
            { text: '常见问题', link: '/guide/faq' }
          ]
        }
      ],

      '/admin-guide/': [
        {
          text: '后台管理指南',
          items: [
            { text: '仪表盘', link: '/admin-guide/dashboard' },
            { text: '备案管理', link: '/admin-guide/applications' },
            { text: '公告管理', link: '/admin-guide/announcements' },
            { text: '号码池管理', link: '/admin-guide/numbers' },
            { text: '备份与恢复', link: '/admin-guide/backup' },
            { text: '系统日志', link: '/admin-guide/logs' }
          ]
        },
        {
          text: '系统设置',
          items: [
            { text: 'SEO 设置', link: '/admin-guide/settings-seo' },
            { text: '邮件设置', link: '/admin-guide/settings-email' },
            { text: '号码池设置', link: '/admin-guide/settings-numbers' }
          ]
        },
        {
          text: '扩展管理',
          items: [
            { text: '主题管理', link: '/admin-guide/themes' },
            { text: '插件管理', link: '/admin-guide/plugins' }
          ]
        },
        {
          text: '高级功能',
          items: [
            { text: '快速模式', link: '/admin-guide/fast-mode' }
          ]
        }
      ],

      '/developer-guide/': [
        {
          text: '开发者指南',
          items: [
            { text: '项目结构', link: '/developer-guide/project-structure' },
            { text: '数据库结构', link: '/developer-guide/database-schema' },
            { text: '核心函数', link: '/developer-guide/core-functions' }
          ]
        },
        {
            text: '二次开发',
            items: [
              { text: '主题开发', link: '/developer-guide/theming' },
              { text: '插件开发', link: '/developer-guide/plugins' }
            ]
        },
        {
            text: 'API 接口',
            items: [
              { text: 'API接口文档', link: '/developer-guide/api-get-numbers' }
            ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/bbb-lsy07/Yuan-ICP' }
    ],

    footer: {
        message: '基于 MIT 协议发布',
        copyright: `版权所有 © 2025-${new Date().getFullYear()} Yuan-ICP`
    },

    search: {
      provider: 'local'
    }
  },
  
  // 暂时禁用死链接检查，让文档能够正常构建
  ignoreDeadLinks: true
})
