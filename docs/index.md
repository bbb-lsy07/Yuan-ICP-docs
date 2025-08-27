---
layout: home

hero:
  name: "Yuan-ICP"
  text: "开源虚拟ICP备案系统"
  tagline: 一款轻量级、高度可定制的PHP虚拟ICP备案系统，为您提供完整的备案管理体验。支持多数据库、主题化、插件系统，让备案管理变得简单而有趣。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 在 GitHub 上查看
      link: https://github.com/bbb-lsy07/Yuan-ICP

features:
  - title: 🚀 多数据库支持
    details: 支持 MySQL、PostgreSQL、SQLite 多种数据库，灵活适应不同环境需求，默认使用 SQLite 零配置部署。
  - title: 🎨 主题化系统
    details: 完整的主题管理系统，支持自定义前台界面样式，轻松打造个性化的备案申请页面。
  - title: 🔌 插件扩展
    details: 强大的插件系统，支持功能扩展和定制开发，满足各种特殊需求和业务场景。
  - title: 📱 响应式设计
    details: 现代化响应式界面设计，完美支持桌面端和移动端访问，提供一致的用户体验。
  - title: 📊 完整后台管理
    details: 功能完善的后台管理系统，包含仪表盘、备案审核、公告管理、系统设置等全套管理功能。
  - title: 📧 邮件通知
    details: 集成 PHPMailer 邮件系统，支持 SMTP 配置，自动发送审核结果通知邮件。
  - title: 🔒 安全可靠
    details: 内置 CSRF 防护、输入验证、权限控制等安全机制，保障系统安全稳定运行。
  - title: 🎯 靓号管理
    details: 支持靓号识别和管理，可配置靓号规则，提供普通号码和靓号的差异化服务。
  - title: 📈 统计报表
    details: 详细的数据统计功能，实时展示备案申请数量、审核状态等关键指标。

---

## 🌟 项目特色

Yuan-ICP 不仅仅是一个简单的备案管理系统，它是一个完整的、可扩展的解决方案：

### 💡 智能号码管理
- **双模式支持**：支持预设号码池选择和智能自动生成两种模式
- **靓号识别**：自动识别靓号（如连号、对称号等），支持自定义靓号规则
- **号码池管理**：可视化管理可选号码，支持批量导入和状态管理

### 🎛️ 灵活的系统配置
- **多主题切换**：内置默认主题，支持一键切换和自定义主题开发
- **插件生态**：模块化插件架构，支持功能扩展和第三方集成
- **邮件系统**：完整的 SMTP 邮件配置，支持多种邮件服务商

### 📋 完整的业务流程
1. **用户申请**：用户填写网站信息，选择或生成备案号
2. **系统审核**：管理员在后台审核申请，支持通过/驳回操作
3. **邮件通知**：自动发送审核结果邮件通知申请人
4. **备案查询**：提供公开的备案信息查询功能

## 🚀 快速体验

```bash
# 克隆项目
git clone https://github.com/bbb-lsy07/Yuan-ICP.git
cd Yuan-ICP

# 安装依赖
composer install

# 访问网站，系统会自动跳转到安装向导
# 按照引导完成数据库配置和管理员设置
```

## 📦 系统要求

- **PHP**: 7.4 或更高版本
- **数据库**: MySQL 5.7+ / PostgreSQL 9.5+ / SQLite 3.8+
- **Web服务器**: Apache / Nginx
- **PHP扩展**: PDO、GD、cURL、mbstring、OpenSSL

## 🤝 参与贡献

Yuan-ICP 是一个开源项目，我们欢迎各种形式的贡献：

- 🐛 [报告问题](https://github.com/bbb-lsy07/Yuan-ICP/issues)
- 💡 [提出建议](https://github.com/bbb-lsy07/Yuan-ICP/discussions)
- 🔧 [提交代码](https://github.com/bbb-lsy07/Yuan-ICP/pulls)
- 📝 [完善文档](https://github.com/bbb-lsy07/Yuan-ICP-docs)

## 📄 开源协议

本项目采用 [MIT 协议](https://github.com/bbb-lsy07/Yuan-ICP/blob/main/LICENSE) 开源，您可以自由使用、修改和分发。

---

<div style="text-align: center; margin-top: 2rem;">
  <p>如果这个项目对您有帮助，请考虑给我们一个 ⭐️</p>
  <p><a href="https://github.com/bbb-lsy07/Yuan-ICP">https://github.com/bbb-lsy07/Yuan-ICP</a></p>
</div>
