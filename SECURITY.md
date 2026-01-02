# 🔐 安全指南

## ⚠️ 重要提醒

**您的 API 密钥已被脱敏处理。如需恢复使用，请按照下方步骤操作。**

---

## 🚨 已完成的安全措施

### 1. Git 配置更新
- ✅ `.gitignore` 已添加以下规则：
  ```
  .env
  .env.local
  .env.*.local
  ```
- ✅ 环境变量文件将不再被 Git 跟踪

### 2. 创建了模板文件
- ✅ `.env.example` - 供其他开发者参考的配置模板
- ✅ `.env` - 本地开发配置（包含占位符）

### 3. API 密钥已脱敏
- ✅ 原始密钥 `app-aL9RMHG12jXv2meKI81xcqiA` 已替换为占位符

---

## 🔑 恢复 API 密钥（本地开发）

### 方法一：手动配置

1. **编辑 `.env` 文件**：
   ```bash
   # 打开文件
   notepad .env  # Windows
   # 或
   nano .env     # Linux/Mac
   ```

2. **替换占位符**：
   ```env
   # 将下面这行：
   VITE_DIFY_API_KEY=your_dify_api_key_here

   # 替换为你的真实密钥：
   VITE_DIFY_API_KEY=app-aL9RMHG12jXv2meKI81xcqiA
   ```

3. **保存并重启开发服务器**：
   ```bash
   npm run dev
   ```

### 方法二：命令行快速配置

```bash
# Windows PowerShell
echo "VITE_DIFY_API_KEY=app-aL9RMHG12jXv2meKI81xcqiA" > .env
echo "VITE_DIFY_API_URL=https://api.dify.ai/v1/chat-messages" >> .env

# Linux/Mac
echo "VITE_DIFY_API_KEY=app-aL9RMHG12jXv2meKI81xcqiA" > .env
echo "VITE_DIFY_API_URL=https://api.dify.ai/v1/chat-messages" >> .env
```

---

## 🛡️ Git 历史清理（如已提交）

### ⚠️ 重要：如果你之前已经将 `.env` 文件提交到 Git

#### 检查是否已提交
```bash
git log --all --full-history -- .env
```

#### 如果有输出，说明已提交，需要清理：

##### 方案 A：使用 BFG Repo-Cleaner（推荐）

1. **下载 BFG**：
   ```bash
   # 访问 https://rtyley.github.io/bfg-repo-cleaner/
   # 下载 bfg.jar 文件
   ```

2. **清理历史**：
   ```bash
   java -jar bfg.jar --delete-files .env
   git reflog expire --expire=now --all
   git gc --prune=now --aggressive
   ```

3. **强制推送**（⚠️ 谨慎使用）：
   ```bash
   git push origin --force --all
   git push origin --force --tags
   ```

##### 方案 B：使用 git filter-branch

```bash
# 从历史中移除 .env
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# 清理引用
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# 强制推送（⚠️ 谨慎使用）
git push origin --force --all
git push origin --force --tags
```

##### 方案 C：撤销 API 密钥（最安全）

如果担心密钥已泄露，建议：

1. **登录 Dify 控制台**：https://cloud.dify.ai/
2. **撤销旧密钥**：`app-aL9RMHG12jXv2meKI81xcqiA`
3. **生成新密钥**
4. **更新本地 `.env` 文件**

---

## 🔐 安全最佳实践

### 本地开发
- ✅ 使用 `.env` 文件存储密钥（已在 .gitignore 中）
- ✅ 永远不要提交 `.env` 到 Git
- ✅ 定期轮换 API 密钥

### 团队协作
1. **只提交 `.env.example`** 到代码仓库
2. **在团队文档中说明如何获取密钥**
3. **使用 CI/CD 的 Secrets 功能**（不使用硬编码）

### 生产环境
- 🔒 使用环境变量或密钥管理服务
- 🔒 推荐：AWS Secrets Manager、Azure Key Vault、HashiCorp Vault
- 🔒 不要在客户端代码中暴露密钥

---

## 📋 安全检查清单

- [x] `.gitignore` 已忽略 `.env` 文件
- [x] `.env` 文件中的真实 API key 已替换为占位符
- [x] 创建了 `.env.example` 模板文件
- [ ] 检查并清理 Git 历史（如已提交）
- [ ] 考虑撤销并轮换 API 密钥
- [ ] 配置 pre-commit hook 检测敏感信息
- [ ] 设置 CI/CD 环境变量

---

## 🔍 检测工具推荐

### git-secrets
防止意外提交敏感信息：
```bash
# 安装
brew install git-secrets  # Mac
# 或下载: https://github.com/awslabs/git-secrets

# 配置
git secrets --install
git secrets --register-aws
git secrets --add 'password.*=.*'
```

### truffleHog
扫描已提交的密钥：
```bash
pip install truffleHog
trufflehog --regex --entropy=False /path/to/repo
```

---

## 📞 需要帮助？

如有安全问题，请：
1. 立即撤销已泄露的密钥
2. 查阅 Dify 官方文档：https://docs.dify.ai/
3. 参考本项目的 `.env.example` 文件

---

**文档更新时间**：2026-01-02
**安全级别**：🔴 高优先级
