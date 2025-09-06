# 🚀 Vercel 部署指南

## 方法一：通过 Vercel CLI（推荐）

### 1. 安装 Vercel CLI
```bash
npm install -g vercel
```

### 2. 登录 Vercel
```bash
vercel login
```

### 3. 部署项目
在项目根目录运行：
```bash
vercel
```

第一次部署时会询问一些配置：
- **Set up and deploy?** → Yes
- **Which scope?** → 选择你的账户
- **Link to existing project?** → No
- **What's your project's name?** → 输入项目名称（如：autism-support-platform）
- **In which directory is your code located?** → ./

### 4. 生产部署
```bash
vercel --prod
```

## 方法二：通过 GitHub 集成（自动部署）

### 1. 将代码推送到 GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. 在 Vercel 网站操作
1. 访问 [vercel.com](https://vercel.com)
2. 点击 "New Project"
3. 选择你的 GitHub 仓库
4. 配置项目设置：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### 3. 部署
点击 "Deploy" 按钮，Vercel 会自动构建和部署

## 环境变量配置（如果需要）

如果项目使用了环境变量，在 Vercel 项目设置中添加：
- 进入项目 Dashboard
- 点击 "Settings" → "Environment Variables"
- 添加所需的环境变量

## 自定义域名（可选）

1. 在 Vercel 项目 Dashboard 中
2. 点击 "Settings" → "Domains"
3. 添加你的自定义域名
4. 按照提示配置 DNS 记录

## 部署后的 URL

部署成功后，你会得到：
- **预览 URL**: `https://your-project-name.vercel.app`
- **生产 URL**: `https://your-project-name-git-main-username.vercel.app`

## 常见问题

### 路由问题
项目使用 React Router，已在 `vercel.json` 中配置了重写规则，确保所有路由都指向 `index.html`。

### 构建失败
如果构建失败，检查：
1. 所有依赖是否正确安装
2. TypeScript 类型错误
3. 构建命令是否正确

### 更新部署
- **CLI 方式**: 运行 `vercel --prod`
- **GitHub 集成**: 推送代码到 main 分支会自动触发部署

## 项目特性确认

✅ Vite + React + TypeScript
✅ Tailwind CSS
✅ React Router (SPA)
✅ 响应式设计
✅ 黑夜模式萤火虫特效
✅ 多语言支持
✅ 层级化地区筛选

部署完成后，你的自闭症支持平台就可以在线访问了！🎉