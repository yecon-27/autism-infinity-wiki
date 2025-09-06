@echo off
echo 🚀 开始部署到 Vercel...
echo.

echo 📦 安装依赖...
call npm install

echo 🔨 构建项目...
call npm run build

echo 📤 部署到 Vercel...
call npx vercel --prod

echo.
echo ✅ 部署完成！
echo 🌐 你的网站现在可以在线访问了
pause