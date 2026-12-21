# BLACK ZONE V0.1

Three.js + Vite 第一人称搜打撤原型。

## 本地运行

需要安装 Node.js 18 或更高版本。

```bash
npm install
npm run dev
```

打开终端显示的本地地址（默认 http://localhost:5173）。

## 操作

- WASD：移动
- 鼠标：转动视角
- 鼠标左键：射击
- 鼠标右键：瞄准
- R：换弹
- Shift：奔跑
- Space：跳跃
- ESC：释放鼠标并暂停

## 构建

```bash
npm run build
npm run preview
```

## GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`。将项目推送到 `main` 分支，
然后在 GitHub 仓库的 **Settings → Pages** 中将 Build and deployment
的 Source 设置为 **GitHub Actions**。后续推送会自动构建并部署 `dist`。
