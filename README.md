# 杨啟坤个人网站

昆明理工大学《Python 程序设计》课程作品：使用 Codex App 接入 DeepSeek 模型生成的
静态个人网站，共四个独立页面，支持双击本地预览与 GitHub Pages 发布。

## 作者信息

| 项目 | 内容 |
| --- | --- |
| 姓名 | 杨啟坤 |
| 学号 | 202610412117 |
| 专业 | 通信工程 |
| 班级 | 通信卓越班 261 班 |
| 邮箱 | 3099467385@qq.com |

## 文件结构

```
personal-site/
├── index.html          首页：个人简介摘要、学习兴趣与站内导航入口
├── about.html          个人介绍与学习经历：时间线经历、下一步计划与课余爱好
├── projects.html       项目作品：代表作《光与湖》摄影集（19 张）+ 能力与目标
├── contact.html        联系方式：公开邮箱与 GitHub 链接
├── README.md           本说明文件
├── 修改记录.md          各学时的提示词与修改过程
└── assets/
    ├── style.css       四页共享样式表
    ├── app.js          页面切换动画、灯箱、留言表单等交互
    └── photos/         摄影作品（photo-01.jpg ~ photo-19.jpg）
        └── th/         对应缩略图
```

## 本地预览

纯静态页面，双击 `index.html` 即可在浏览器打开；修改文件后刷新浏览器即可。
不依赖 Python http.server 或任何构建工具。

## 发布说明

- 公开网址：<https://yqfin.github.io/personal-site/>（GitHub Pages，main 分支根目录）
- 源码仓库：<https://github.com/yqfin/personal-site>
- `index.html` 位于发布目录根层；首次发布 2026 年 12 月 26 日，同日线上复测通过。

## 素材与隐私说明

- 网页中 19 张照片均为本人（杨啟坤）拍摄，未使用他人版权素材；
- 页面不包含 API 密钥、个人证件号等敏感信息；
- 生成工具与模型：Codex App + DeepSeek（生成网页静态文件，浏览时不调用模型 API）。
