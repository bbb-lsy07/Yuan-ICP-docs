# 故障排除指南

本文档提供 Yuan-ICP 系统常见问题的解决方案和故障排除方法。

## 🚨 常见问题分类

### 🔧 安装问题
### 📧 邮件问题
### 🗄️ 数据库问题
### 🌐 网站访问问题
### 🔐 权限问题
### 📱 主题显示问题
### 🔌 插件问题

## 🔧 安装问题

### 问题1：安装向导无法访问

**症状**：访问网站时没有自动跳转到安装向导

**可能原因**：
- 系统已经安装过
- 数据库连接正常
- 文件权限问题

**解决方案**：
1. 检查 `install/` 目录是否存在
2. 检查数据库连接状态
3. 删除 `install.lock` 文件（如果存在）
4. 检查 `config.php` 文件配置

**详细步骤**：
```bash
# 检查安装状态
ls -la install/

# 如果存在 install.lock，删除它
rm install/install.lock

# 检查配置文件
cat config/config.php
```

### 问题2：数据库连接失败

**症状**：安装过程中提示数据库连接失败

**可能原因**：
- 数据库服务未启动
- 连接参数错误
- 数据库用户权限不足
- 防火墙阻止连接

**解决方案**：
1. 检查数据库服务状态
2. 验证连接参数
3. 检查用户权限
4. 检查网络连接

**详细步骤**：
```bash
# MySQL 服务状态检查
sudo systemctl status mysql

# PostgreSQL 服务状态检查
sudo systemctl status postgresql

# 测试数据库连接
mysql -u username -p -h hostname
psql -U username -h hostname -d database
```

### 问题3：文件权限错误

**症状**：安装过程中提示文件权限不足

**可能原因**：
- Web服务器用户权限不足
- 目录权限设置错误
- SELinux 限制

**解决方案**：
1. 设置正确的文件权限
2. 检查目录所有权
3. 配置 SELinux 策略

**详细步骤**：
```bash
# 设置目录权限
sudo chown -R www-data:www-data /var/www/yuan-icp
sudo chmod -R 755 /var/www/yuan-icp
sudo chmod -R 777 /var/www/yuan-icp/uploads
sudo chmod -R 777 /var/www/yuan-icp/data

# 检查 SELinux 状态
sudo sestatus
sudo setsebool -P httpd_can_network_connect 1
```

## 📧 邮件问题

### 问题1：邮件发送失败

**症状**：系统无法发送邮件通知

**可能原因**：
- SMTP配置错误
- 邮件服务商限制
- 网络连接问题
- 认证信息错误

**解决方案**：
1. 检查SMTP配置
2. 测试邮件服务连接
3. 验证认证信息
4. 检查网络连接

**详细步骤**：
```php
// 测试邮件配置
<?php
require_once 'includes/functions.php';

$test_result = send_email(
    'test@example.com',
    '测试邮件',
    '这是一封测试邮件',
    'noreply@example.com'
);

if ($test_result) {
    echo "邮件发送成功";
} else {
    echo "邮件发送失败";
}
?>
```

### 问题2：邮件模板显示异常

**症状**：邮件内容格式错误或显示乱码

**可能原因**：
- 字符编码问题
- 模板文件损坏
- 邮件客户端兼容性

**解决方案**：
1. 检查字符编码设置
2. 验证模板文件完整性
3. 测试不同邮件客户端

**详细步骤**：
```php
// 设置正确的字符编码
header('Content-Type: text/html; charset=UTF-8');
mb_internal_encoding('UTF-8');
mb_http_output('UTF-8');
```

## 🗄️ 数据库问题

### 问题1：数据库查询缓慢

**症状**：系统响应缓慢，数据库操作耗时

**可能原因**：
- 缺少索引
- 查询语句优化不足
- 数据库配置不当
- 数据量过大

**解决方案**：
1. 添加必要的索引
2. 优化查询语句
3. 调整数据库配置
4. 实施数据分页

**详细步骤**：
```sql
-- 检查表索引
SHOW INDEX FROM icp_applications;

-- 添加索引
CREATE INDEX idx_status_created ON icp_applications(status, created_at);
CREATE INDEX idx_user_id ON icp_applications(user_id);

-- 分析查询性能
EXPLAIN SELECT * FROM icp_applications WHERE status = 'pending';
```

### 问题2：数据库连接超时

**症状**：数据库连接经常超时或断开

**可能原因**：
- 连接池配置不当
- 网络不稳定
- 数据库负载过高
- 超时设置过短

**解决方案**：
1. 调整连接超时设置
2. 配置连接池
3. 优化数据库性能
4. 实施重连机制

**详细步骤**：
```php
// 设置数据库连接参数
$options = [
    PDO::ATTR_TIMEOUT => 30,
    PDO::ATTR_PERSISTENT => true,
    PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
];

$pdo = new PDO($dsn, $username, $password, $options);
```

## 🌐 网站访问问题

### 问题1：网站无法访问

**症状**：浏览器无法访问网站

**可能原因**：
- Web服务器未启动
- 端口配置错误
- 防火墙阻止
- DNS解析问题

**解决方案**：
1. 检查Web服务状态
2. 验证端口配置
3. 检查防火墙设置
4. 测试网络连接

**详细步骤**：
```bash
# 检查 Apache 状态
sudo systemctl status apache2

# 检查 Nginx 状态
sudo systemctl status nginx

# 检查端口监听
sudo netstat -tlnp | grep :80
sudo netstat -tlnp | grep :443

# 检查防火墙
sudo ufw status
sudo firewall-cmd --list-all
```

### 问题2：HTTPS证书问题

**症状**：HTTPS访问显示证书错误

**可能原因**：
- 证书过期
- 证书不匹配
- 中间证书缺失
- 配置错误

**解决方案**：
1. 更新SSL证书
2. 检查证书配置
3. 验证证书链
4. 重新配置HTTPS

**详细步骤**：
```bash
# 检查证书状态
openssl x509 -in /path/to/certificate.crt -text -noout

# 验证证书链
openssl verify -CAfile /path/to/ca-bundle.crt /path/to/certificate.crt

# 测试SSL连接
openssl s_client -connect example.com:443 -servername example.com
```

## 🔐 权限问题

### 问题1：管理员无法登录

**症状**：管理员账号无法登录后台

**可能原因**：
- 密码错误
- 账号被禁用
- 数据库连接问题
- 会话配置错误

**解决方案**：
1. 重置管理员密码
2. 检查账号状态
3. 验证数据库连接
4. 检查会话配置

**详细步骤**：
```sql
-- 重置管理员密码
UPDATE admin_users SET password = '新密码哈希' WHERE username = 'admin';

-- 检查账号状态
SELECT * FROM admin_users WHERE username = 'admin';
```

### 问题2：文件上传失败

**症状**：无法上传文件或图片

**可能原因**：
- 目录权限不足
- 文件大小限制
- 文件类型限制
- 磁盘空间不足

**解决方案**：
1. 设置正确的目录权限
2. 调整文件上传限制
3. 配置允许的文件类型
4. 检查磁盘空间

**详细步骤**：
```bash
# 设置上传目录权限
sudo chown -R www-data:www-data /var/www/yuan-icp/uploads
sudo chmod -R 755 /var/www/yuan-icp/uploads

# 检查磁盘空间
df -h

# 检查PHP上传设置
php -i | grep upload
```

## 📱 主题显示问题

### 问题1：主题无法切换

**症状**：后台切换主题后前台没有变化

**可能原因**：
- 主题文件损坏
- 缓存未清理
- 权限问题
- 配置未保存

**解决方案**：
1. 检查主题文件完整性
2. 清理系统缓存
3. 验证文件权限
4. 重新配置主题

**详细步骤**：
```bash
# 检查主题目录
ls -la themes/

# 清理缓存
rm -rf data/cache/*

# 检查主题配置
cat themes/default/theme.json
```

### 问题2：主题样式异常

**症状**：主题显示样式错误或布局混乱

**可能原因**：
- CSS文件损坏
- 浏览器兼容性
- 主题文件缺失
- 缓存问题

**解决方案**：
1. 检查CSS文件完整性
2. 测试不同浏览器
3. 重新安装主题
4. 清理浏览器缓存

**详细步骤**：
```bash
# 检查CSS文件
ls -la themes/default/css/

# 验证文件完整性
file themes/default/css/style.css

# 重新安装主题
cp -r themes/default themes/default_backup
rm -rf themes/default
# 重新上传主题文件
```

## 🔌 插件问题

### 问题1：插件无法安装

**症状**：插件上传后无法正常安装

**可能原因**：
- 插件包损坏
- 文件权限问题
- 依赖不满足
- 版本不兼容

**解决方案**：
1. 检查插件包完整性
2. 设置正确的文件权限
3. 验证系统依赖
4. 检查版本兼容性

**详细步骤**：
```bash
# 检查插件目录权限
sudo chown -R www-data:www-data /var/www/yuan-icp/plugins
sudo chmod -R 755 /var/www/yuan-icp/plugins

# 验证插件文件
unzip -t plugin.zip

# 检查插件依赖
cat plugins/plugin-name/plugin.php
```

### 问题2：插件功能异常

**症状**：插件安装后功能不正常

**可能原因**：
- 钩子注册失败
- 数据库表缺失
- 配置错误
- 与其他插件冲突

**解决方案**：
1. 检查钩子注册
2. 验证数据库结构
3. 检查插件配置
4. 测试插件兼容性

**详细步骤**：
```php
// 检查钩子注册
$hooks = PluginHooks::getAll();
var_dump($hooks);

// 检查插件配置
$config = config('plugin_name_setting');
var_dump($config);
```

## 🛠️ 系统维护

### 定期检查项目

1. **日志监控**
   - 检查错误日志
   - 监控系统性能
   - 分析访问统计

2. **数据备份**
   - 定期备份数据库
   - 备份配置文件
   - 备份上传文件

3. **安全更新**
   - 更新系统依赖
   - 检查安全漏洞
   - 更新SSL证书

4. **性能优化**
   - 清理临时文件
   - 优化数据库查询
   - 压缩静态资源

### 预防性维护

1. **监控系统资源**
   - CPU使用率
   - 内存使用情况
   - 磁盘空间
   - 网络带宽

2. **定期测试**
   - 功能测试
   - 性能测试
   - 安全测试
   - 兼容性测试

## 📞 获取帮助

### 自助解决

1. **查看日志文件**
   - 系统错误日志
   - 访问日志
   - 错误日志

2. **检查文档**
   - 官方文档
   - 常见问题
   - 用户手册

3. **搜索解决方案**
   - GitHub Issues
   - 社区论坛
   - 技术博客

### 社区支持

1. **GitHub Issues**
   - 报告Bug
   - 功能请求
   - 技术讨论

2. **社区论坛**
   - 用户交流
   - 经验分享
   - 问题解答

3. **技术支持**
   - 官方支持
   - 付费服务
   - 培训服务

## 🎯 总结

通过本故障排除指南，您可以：

1. **快速定位问题**：根据症状找到可能的原因
2. **有效解决问题**：按照步骤逐步解决
3. **预防问题发生**：了解维护要点
4. **获取专业帮助**：知道何时寻求支持

记住，大多数问题都有解决方案，关键是要：
- 保持冷静，仔细分析
- 按照步骤，逐步排查
- 记录过程，积累经验
- 及时求助，避免拖延

如果您遇到本指南未覆盖的问题，欢迎通过 GitHub Issues 与我们联系，我们会及时更新指南内容。
