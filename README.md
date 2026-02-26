# Robert Demo

React Native + Expo 演示项目。

## 功能特性

- 课程列表展示与搜索
- 用户登录/注册（示例）
- 地图展示（示例）
- Flexbox 布局演示
- 常用组件演示（FlatList, ScrollView, Image, etc.）

## 环境要求

- Node.js (推荐 v18+)
- npm 或 yarn
- Expo Go App (用于真机调试)

## 安装步骤

1. 克隆仓库：

   ```bash
   git clone <your-repo-url>
   cd robert-clwy-app
   ```

2. 安装依赖：

   ```bash
   npm install
   # 或者
   yarn install
   ```

3. 配置环境变量：
   复制 `.env.example` 为 `.env` 并根据需要修改：
   ```bash
   cp .env.example .env
   ```
   _注意：如果在 Android 模拟器运行，API 地址可能需要设置为 `http://10.0.2.2:3000`；真机调试请使用局域网 IP。_

## 运行项目

启动开发服务器：

```bash
npx expo start
```

- 按 `a` 打开 Android 模拟器
- 按 `i` 打开 iOS 模拟器
- 扫描二维码在手机上预览

## 目录结构

- `/app`: Expo Router 页面路由
- `/components`: 可复用组件
- `/hooks`: 自定义 Hooks
- `/utils`: 工具函数
- `/assets`: 静态资源

## 贡献

欢迎提交 Issue 和 Pull Request。

## 许可证

MIT
