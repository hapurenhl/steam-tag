# Steam Game Tag

Steam 游戏信息展示标签组件，采用小黑盒风格设计。

## 功能特性

- 🎮 展示游戏封面、名称、实时价格
- 💰 支持折扣显示
- 🔗 点击跳转到 Steam 商店页面
- 📱 响应式设计，支持移动端
- ⚡ 本地缓存，减少 API 请求

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看 Demo。

### 构建生产版本

```bash
npm run build
```

## 集成到博客

### 方式一：iframe 嵌入（推荐，适用于任意博客）

将项目部署到 Vercel/Netlify/GitHub Pages 后，在博客中嵌入：

```html
<iframe 
  src="https://your-domain.com/iframe.html?id=730" 
  width="320" 
  height="90" 
  frameborder="0"
  style="border-radius: 12px; overflow: hidden;"
></iframe>
```

**参数说明：**

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `id` | Steam App ID（必填） | 730 |
| `lang` | 语言，可选 `zh` 或 `en` | zh |

**示例：**

```html
<!-- 展示 CS2 -->
<iframe src="https://your-domain.com/iframe.html?id=730" width="320" height="90" frameborder="0"></iframe>

<!-- 展示 Dota 2（英文） -->
<iframe src="https://your-domain.com/iframe.html?id=570&lang=en" width="320" height="90" frameborder="0"></iframe>
```

### 方式二：React 项目直接使用

```tsx
import { SteamGameTag } from './src/components/SteamGameTag';

<SteamGameTag
  appId={730}
  showDiscountTag={true}
  autoRefresh={false}
  language="zh"
/>
```

### 方式三：WordPress 等 CMS

在文章编辑器的"文本"模式下，直接粘贴 iframe 代码即可。

## 支持的博客平台

| 平台 | 推荐方式 | 说明 |
|------|----------|------|
| Next.js / Gatsby | NPM 包或 iframe | 可全局注册组件 |
| WordPress | iframe | 在文章中粘贴代码 |
| Substack / Dev.to | iframe | 通用性最强 |
| 知乎专栏 | iframe | 支持自定义 HTML |
| 掘金 / CSDN | iframe | 支持自定义 HTML |

## 部署指南

### Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置构建命令：`npm run build`
4. 配置输出目录：`dist`
5. 添加环境变量（如需）

### Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 中导入项目
3. 配置构建命令：`npm run build`
4. 配置发布目录：`dist`

### GitHub Pages

1. 运行 `npm run build`
2. 将 `dist` 目录推送到 `gh-pages` 分支

## API 代理

由于 Steam API 不支持 CORS，项目包含一个 Express 后端代理。部署时需要同时运行后端服务，或配置 Vercel Serverless Functions。

## 配置说明

### 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `appId` | number | - | Steam App ID（必填） |
| `className` | string | '' | 自定义样式类 |
| `showDiscountTag` | boolean | true | 是否显示折扣标签 |
| `autoRefresh` | boolean | false | 是否自动刷新价格 |
| `refreshInterval` | number | 300000 | 刷新间隔（毫秒） |
| `language` | 'zh' \| 'en' | 'zh' | 语言 |

## 项目结构

```
steam-game-tag/
├── api/                  # 后端代理服务
│   └── server.ts
├── src/
│   ├── components/       # React 组件
│   │   └── SteamGameTag/
│   │       ├── index.tsx
│   │       ├── types.ts
│   │       └── hooks/
│   │           └── useSteamGame.ts
│   ├── services/         # API 服务
│   │   └── steamApi.ts
│   ├── utils/            # 工具函数
│   │   └── priceFormatter.ts
│   ├── App.tsx           # 主页面
│   ├── main.tsx          # 入口文件
│   ├── iframe.tsx        # iframe 入口
│   └── index.css         # 全局样式
├── index.html            # 主页面 HTML
├── iframe.html           # iframe HTML
└── package.json
```

## License

MIT