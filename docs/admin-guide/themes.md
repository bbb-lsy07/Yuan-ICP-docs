# 主题管理

主题管理是 Yuan-ICP 系统的核心功能之一，允许管理员自定义网站的外观和用户体验。系统采用模块化的主题架构，支持多主题切换和自定义开发。

## 📋 功能概览

主题管理模块提供以下核心功能：
- **主题切换**：在多个主题之间快速切换
- **主题预览**：预览主题效果
- **主题配置**：自定义主题参数
- **主题开发**：支持自定义主题开发
- **响应式设计**：确保在各种设备上的显示效果

## 🎨 系统主题架构

### 主题目录结构
```
themes/
├── default/                 # 默认主题
│   ├── theme.json          # 主题配置文件
│   ├── css/                # 样式文件目录
│   │   ├── main.css        # 主样式文件
│   │   ├── responsive.css  # 响应式样式
│   │   └── components.css  # 组件样式
│   ├── js/                 # JavaScript文件
│   │   ├── main.js         # 主脚本文件
│   │   └── utils.js        # 工具函数
│   └── templates/          # 模板文件目录
│       ├── header.php      # 页面头部模板
│       ├── footer.php      # 页面底部模板
│       ├── home.php        # 首页模板
│       ├── apply.php       # 申请页面模板
│       ├── query.php       # 查询页面模板
│       └── result.php      # 结果页面模板
└── custom/                  # 自定义主题目录
```

### 主题配置文件 (theme.json)
每个主题都包含一个 `theme.json` 配置文件，定义主题的基本信息：

```json
{
    "name": "默认主题",
    "version": "1.0.0",
    "description": "Yuan-ICP 系统默认主题",
    "author": "Yuan-ICP Team",
    "license": "MIT",
    "supports": {
        "responsive": true,
        "dark_mode": false,
        "customization": true
    },
    "templates": [
        "header",
        "footer", 
        "home",
        "apply",
        "query",
        "result"
    ]
}
```

## 🔄 主题切换功能

### 访问主题管理
1. 登录后台管理系统
2. 点击侧边栏"主题管理"
3. 查看可用主题列表

### 切换主题步骤
1. **查看主题列表**：系统显示所有可用主题
2. **预览主题效果**：点击"预览"按钮查看效果
3. **选择主题**：点击"启用"按钮激活主题
4. **确认切换**：系统自动应用新主题

### 主题状态说明
- **当前主题**：正在使用的主题，显示"当前使用"标识
- **可用主题**：已安装但未启用的主题
- **主题版本**：显示主题的版本信息
- **兼容性**：显示主题与系统的兼容性状态

## 🎯 默认主题特性

### 响应式设计
- **移动端优化**：完美支持手机和平板设备
- **自适应布局**：根据屏幕尺寸自动调整布局
- **触摸友好**：优化触摸设备的操作体验

### 现代化界面
- **Bootstrap 5**：使用最新的Bootstrap框架
- **Font Awesome**：丰富的图标库
- **CSS Grid & Flexbox**：现代CSS布局技术

### 用户体验
- **直观导航**：清晰的导航结构
- **快速加载**：优化的资源加载
- **无障碍访问**：支持屏幕阅读器

## 🛠️ 主题自定义

### 颜色主题
系统支持自定义颜色主题：

```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    --success-color: #28a745;
    --danger-color: #dc3545;
    --warning-color: #ffc107;
    --info-color: #17a2b8;
    --light-color: #f8f9fa;
    --dark-color: #343a40;
}
```

### 字体设置
支持自定义字体配置：

```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 16px;
    line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.2;
}
```

### 布局调整
支持灵活的布局配置：

```css
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 15px;
}

.sidebar {
    width: 250px;
    position: fixed;
    height: 100vh;
}

.main-content {
    margin-left: 250px;
    padding: 20px;
}
```

## 🔌 主题开发指南

### 创建新主题
1. **创建主题目录**：在 `themes/` 目录下创建新文件夹
2. **编写配置文件**：创建 `theme.json` 配置文件
3. **开发模板文件**：在 `templates/` 目录下创建PHP模板
4. **添加样式文件**：在 `css/` 目录下创建CSS文件
5. **添加脚本文件**：在 `js/` 目录下创建JavaScript文件

### 模板开发规范
模板文件使用PHP语法，支持以下功能：

```php
<?php
// 获取主题数据
$data = $this->getData();

// 渲染页面内容
?>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($data['page_title'] ?? 'Yuan-ICP') ?></title>
    <link rel="stylesheet" href="<?= $this->getAssetUrl('css/main.css') ?>">
</head>
<body>
    <!-- 页面内容 -->
    <?= $this->render('header', $data) ?>
    
    <main class="main-content">
        <?= $this->render('home', $data) ?>
    </main>
    
    <?= $this->render('footer', $data) ?>
    
    <script src="<?= $this->getAssetUrl('js/main.js') ?>"></script>
</body>
</html>
```

### 样式开发规范
CSS文件应遵循以下规范：

```css
/* 使用CSS变量定义主题色彩 */
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
}

/* 组件样式 */
.btn-primary {
    background-color: var(--primary-color);
    border-color: var(--primary-color);
    color: white;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .container {
        padding: 0 10px;
    }
    
    .sidebar {
        width: 100%;
        position: static;
        height: auto;
    }
    
    .main-content {
        margin-left: 0;
    }
}
```

## 📱 响应式设计

### 断点设置
系统使用标准的响应式断点：

```css
/* 超小设备 (手机, 576px 及以下) */
@media (max-width: 575.98px) { }

/* 小设备 (平板, 576px 及以上) */
@media (min-width: 576px) and (max-width: 767.98px) { }

/* 中等设备 (桌面, 768px 及以上) */
@media (min-width: 768px) and (max-width: 991.98px) { }

/* 大设备 (大桌面, 992px 及以上) */
@media (min-width: 992px) and (max-width: 1199.98px) { }

/* 超大设备 (超大桌面, 1200px 及以上) */
@media (min-width: 1200px) { }
```

### 移动端优化
- **触摸友好**：按钮和链接适合触摸操作
- **字体大小**：移动端适合的字体大小
- **导航简化**：移动端简化的导航结构
- **图片优化**：响应式图片加载

## 🎨 主题定制选项

### 颜色定制
支持自定义以下颜色：

```css
/* 主色调 */
--primary-color: #007bff;
--primary-hover: #0056b3;

/* 辅助色 */
--secondary-color: #6c757d;
--success-color: #28a745;
--danger-color: #dc3545;
--warning-color: #ffc107;
--info-color: #17a2b8;

/* 中性色 */
--light-color: #f8f9fa;
--dark-color: #343a40;
--white: #ffffff;
--black: #000000;
```

### 字体定制
支持自定义字体配置：

```css
/* 字体族 */
--font-family-sans-serif: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
--font-family-monospace: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;

/* 字体大小 */
--font-size-base: 1rem;
--font-size-lg: 1.25rem;
--font-size-sm: 0.875rem;

/* 行高 */
--line-height-base: 1.6;
--line-height-sm: 1.25;
--line-height-lg: 2;
```

### 间距定制
支持自定义间距系统：

```css
/* 间距变量 */
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 3rem;

/* 组件间距 */
.card {
    padding: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
}

.btn {
    padding: var(--spacing-sm) var(--spacing-md);
    margin: var(--spacing-xs);
}
```

## 🔧 主题管理操作

### 主题安装
1. **上传主题文件**：将主题文件上传到 `themes/` 目录
2. **检查兼容性**：系统自动检查主题兼容性
3. **安装主题**：点击"安装"按钮完成安装
4. **启用主题**：安装完成后可以启用主题

### 主题更新
1. **检查更新**：系统自动检查主题更新
2. **下载更新**：下载最新版本的主题文件
3. **备份当前**：自动备份当前主题配置
4. **应用更新**：应用更新到最新版本

### 主题删除
1. **选择主题**：在主题列表中选择要删除的主题
2. **确认删除**：点击"删除"按钮
3. **备份数据**：系统自动备份主题配置
4. **完成删除**：主题文件被完全移除

## 🚨 故障排除

### 常见问题

#### 1. 主题切换失败
**问题**：无法切换到新主题
**解决方案**：
- 检查主题文件是否完整
- 确认主题兼容性
- 检查文件权限设置
- 查看系统错误日志

#### 2. 主题显示异常
**问题**：主题显示不正确或样式缺失
**解决方案**：
- 检查CSS文件路径
- 确认资源文件存在
- 清除浏览器缓存
- 检查文件权限

#### 3. 响应式问题
**问题**：移动端显示异常
**解决方案**：
- 检查CSS媒体查询
- 确认viewport设置
- 测试不同设备
- 验证响应式代码

#### 4. 性能问题
**问题**：主题加载缓慢
**解决方案**：
- 压缩CSS和JS文件
- 优化图片资源
- 启用浏览器缓存
- 使用CDN加速

## 💡 最佳实践

### 主题设计原则
1. **一致性**：保持整个主题的设计风格一致
2. **可用性**：确保用户界面易于使用
3. **可访问性**：支持不同用户的需求
4. **性能**：优化加载速度和响应时间

### 开发建议
1. **模块化设计**：将功能分解为独立模块
2. **代码复用**：避免重复代码
3. **文档完善**：为每个主题提供详细文档
4. **测试充分**：在不同环境下测试主题

### 维护建议
1. **定期更新**：保持主题与系统同步
2. **版本控制**：使用版本控制系统管理代码
3. **用户反馈**：收集用户反馈并持续改进
4. **性能监控**：监控主题性能指标

## 📋 主题检查清单

### 基础功能检查
- [ ] 主题切换功能正常
- [ ] 所有页面模板正确显示
- [ ] CSS样式文件正常加载
- [ ] JavaScript功能正常工作
- [ ] 响应式设计正常

### 兼容性检查
- [ ] 支持主流浏览器
- [ ] 移动端显示正常
- [ ] 与系统功能兼容
- [ ] 插件系统支持
- [ ] 数据库兼容性

### 性能检查
- [ ] 页面加载速度合理
- [ ] 资源文件已压缩
- [ ] 缓存机制正常
- [ ] 图片资源优化
- [ ] 代码结构合理

## 📚 相关文档

- [基本设置](./settings-basic) - 网站基础信息配置
- [SEO设置](./settings-seo) - 搜索引擎优化配置
- [主题开发指南](../../developer-guide/theming) - 详细的主题开发教程
- [项目结构](../../developer-guide/project-structure) - 了解项目组织方式

## 🎯 总结

主题管理系统为 Yuan-ICP 提供了强大的外观定制能力：

1. **灵活定制**：支持多种主题风格和布局
2. **响应式设计**：确保在各种设备上的最佳体验
3. **易于开发**：提供完整的主题开发框架
4. **用户友好**：简单的主题切换和管理操作

通过合理使用主题管理功能，您可以为用户提供个性化、美观的网站体验，同时保持系统的功能性和易用性。
