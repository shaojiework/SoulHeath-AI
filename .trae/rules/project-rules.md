# TRAE 项目规则（精简版）

## 1. 技术栈约束
- 框架：Vue 3 + Vite，强制 `<script setup>` 语法，禁用 Options API
- 状态管理：Pinia，按业务模块拆分 Store
- 网络请求：使用封装后的 axios，禁止直接调用 XHR/fetch
- UI 库：按需引入 Element Plus / Vant，不全局注册
- 包管理：pnpm，禁止混用 npm/yarn
- 代码校验：ESLint + Prettier，提交前自动格式化

## 2. 代码风格
- 缩进：2 空格，禁用 Tab
- 引号：单引号，模板字符串用反引号
- 结尾：不加分号
- 命名：变量/方法小驼峰，组件/类大驼峰，文件/路由短横线
- 变量：禁用 var，优先 const/let 和解构
- 异步：统一 async/await + try/catch

## 3. Vue 组件规范
- 结构：`<template>` → `<script setup>` → `<style scoped>`
- Props：必须声明 type/required，可选值设 default
- 事件：用 defineEmits，事件名小驼峰
- 模板：仅写视图逻辑，复杂逻辑用计算属性
- 样式：scoped 必须，禁止行内样式

## 4. 其他约束
- Git 提交：`feat:/fix:/refactor:/style:/docs:/chore:/perf:` 格式
- 禁止：eval()、with()、操作原生 DOM、硬编码常量