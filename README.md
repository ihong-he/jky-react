# 极客园后台管理系统

> 基于 **React + Vite + Ant Design** 的后台管理系统，主要用于 **文章内容的管理**。  
> 本项目具备登录鉴权、文章增删改查、分类管理、用户权限控制等常见功能，适合团队协作与二次开发。

---

## 🚀 技术栈

- **前端框架**：React 18 + Vite 5  
- **组件库**：Ant Design 5  
- **路由**：react-router-dom v6  
- **状态管理**：Redux Toolkit（可替换为 Zustand / Recoil）  
- **样式**：Sass (SCSS Modules)  
- **请求工具**：Axios 封装（拦截器支持 token 注入与 401 处理）  
- **构建工具**：Vite + ESBuild  
- **文档**：VitePress

---

## ✨ 核心功能

- **登录鉴权**
  - 支持账号 + 密码登录
  - Token 持久化与自动刷新
  - 路由访问控制（RequireAuth）
- **文章管理**
  - 文章列表分页展示
  - 新增 / 编辑 / 删除文章
  - 分类与标签管理
  - 富文本编辑器支持（Markdown / 富文本）
- **用户与权限**
  - 用户管理（增删改查）
  - 角色与权限分配
- **系统功能**
  - 数据可视化（文章统计、用户活跃度）
  - 全局配置（主题切换、语言设置）

---

## 📂 目录结构（简化版）

```bash
src/
├─ api/              # 接口封装
├─ assets/           # 静态资源
├─ components/       # 公共组件
├─ pages/
│  ├─ Login/         # 登录模块
│  ├─ Article/       # 文章管理模块
│  ├─ Dashboard/     # 仪表盘
├─ router/           # 路由配置
├─ store/            # 全局状态管理
├─ styles/           # 全局样式（SCSS）
├─ utils/            # 工具方法（auth、request 等）
└─ main.jsx          # 应用入口
