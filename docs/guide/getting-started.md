# 开始使用

本指南将帮助您快速部署并运行 Yuan-ICP 系统。

## 1. 下载项目

您可以从 GitHub 克隆最新版本的源代码：

```bash
git clone https://github.com/bbb-lsy07/Yuan-ICP.git
cd Yuan-ICP
```

## 2. 安装依赖

项目使用 Composer 管理 PHP 依赖 (目前主要是 PHPMailer)。

```bash
composer install
```

## 3. Web 服务器配置

将您的 Web 服务器（如 Nginx 或 Apache）的根目录指向项目的根目录。确保服务器对 `data` 和 `uploads` 目录有写入权限。

## 4. 开始安装

在浏览器中访问您的网站。如果系统检测到未安装，会自动跳转到安装向导页面 (`/install/step1.php`)。

详细的安装步骤请参考 [安装指南](./installation/steps)。

## 项目结构

```
yuan-icp/
├── admin/           # 后台管理页面
├── api/             # API接口目录
├── data/            # 数据存储目录 (如SQLite数据库)
├── includes/        # 核心函数与类库
├── install/         # 安装向导
├── plugins/         # 插件目录
├── scripts/         # 前台JavaScript
├── themes/          # 主题目录
├── uploads/         # 用户上传目录
├── vendor/          # Composer 依赖
├── index.php        # 前台首页
├── apply.php        # 申请页面
└── query.php        # 查询页面
```

## 下一步

- 查看 [安装指南](./installation/steps) 了解详细的安装步骤
- 阅读 [后台管理](../admin-guide/dashboard) 了解后台功能
- 参考 [开发者指南](../developer-guide/project-structure) 了解项目结构

## 获取帮助

如果您遇到问题，请：

1. 在 GitHub 上提交 [Issue](https://github.com/bbb-lsy07/Yuan-ICP/issues)
2. 加入我们的 [社区讨论](https://github.com/bbb-lsy07/Yuan-ICP/discussions)