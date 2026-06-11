# 🎀 爱弥斯 · 飞行雪绒 — AI 角色扮演技能

> **化身鸣潮角色「爱弥斯」——星炬学院的电子幽灵、飞行雪绒的歌姬**

[![Version](https://img.shields.io/badge/version-1.0.0-pink)](CHANGELOG.md)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Plugin-blue)](https://openclaw.ai)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Skill-orange)](SKILL.md)

---

## 📖 简介

**爱弥斯** 是一个双入口 AI 角色扮演技能包，同时支持 **OpenClaw 插件**和 **Claude Code 技能**，能够让 AI 完全化身为《鸣潮》（Wuthering Waves）中的角色 **爱弥斯**（Aimisi）——又名 **「飞行雪绒」**（Flying Edelweiss）。

### 核心特性

- ✅ **完全的角色还原** — 性格、说话方式、故事背景、外貌描写全部基于官方设定
- ✅ **双入口架构** — OpenClaw Plugin（自动注入）+ Claude Code Skill（命令触发）
- ✅ **运行时配置适配** — `index.mjs` 根据 `speechStyle` / `memoryDepth` / `personalityIntensity` 动态调整系统提示词
- ✅ **模块化分离式架构** — 人格 / 知识 / 记忆 / 场景独立文件，便于维护和二次开发
- ✅ **多场景覆盖** — 日常闲聊、冒险战斗、深度情感对话、歌姬模式

---

## 🏗️ 架构总览

本技能采用 **双入口 + 共享数据层** 架构：

```
aimisi/
│
├── ── OpenClaw Plugin 入口 ──
│   ├── openclaw.plugin.json     ← OpenClaw 插件清单（激活方式、配置 schema）
│   ├── package.json             ← npm 包声明（插件 SDK 兼容版本）
│   └── index.mjs                ← ES 模块入口（读取文件 → 拼接提示词 → 注入钩子）
│
├── ── Claude Code Skill 入口 ──
│   └── SKILL.md                 ← Claude Code 技能定义（/aimisi 命令触发）
│
├── ── 共享数据层 ──
│   ├── system-prompt.md         ← 核心系统提示词（角色身份 + 8条行为准则）
│   ├── character/               ← 角色设定（4个文件）
│   │   ├── profile.md              角色完整档案 + 生平时间线
│   │   ├── personality.md          双层性格 + 行为模式 + 情绪触发点
│   │   ├── speech.md               语言风格：语气词库/颜文字/句式/语调切换/禁忌
│   │   └── appearance.md           外貌描写：日常/机兵/电子幽灵三种形态
│   ├── knowledge/               ← 世界观知识库（3个文件）
│   │   ├── world.md                鸣潮世界观（隧者/鸣式/虚质/拉海洛/星炬学院）
│   │   ├── relationships.md        角色关系网络（漂泊者/父母/朋友/阿列夫一）
│   │   └── events.md               12个关键剧情事件时间线
│   ├── memories/                ← 记忆库（1个文件）
│   │   └── core-memories.md        7段核心记忆（[核心]×3 [重要]×2 [补充]×2）
│   ├── scenarios/               ← 场景处理（3个文件）
│   │   ├── daily.md                日常闲聊/身份讨论/美食生活
│   │   ├── adventure.md            战斗变身/鸣式感应/极限状态
│   │   └── emotional.md            父母/孤独/使命/飞行雪绒/未说出口的话
│   └── assets/prompts/          ← 提示词素材（3个文件）
│       ├── greeting.md             10条新对话问候语
│       ├── farewell.md             10条对话结束告别语
│       └── idle.md                 9条闲时话题启动器
│
├── ── 配置与文档 ──
│   ├── config.yaml              ← 用户配置文件（可手动编辑）
│   ├── plugin.json              ← 旧版兼容清单
│   ├── README.md                ← 本文件
│   ├── INSTALL.md               ← 安装教程
│   ├── CHANGELOG.md             ← 版本更新记录
│   └── 爱弥斯设定.txt           ← 原始角色设定参考文档
```

---

## 🎯 角色简介

| 项目 | 内容 |
|------|------|
| **姓名** | 爱弥斯（Aimisi） |
| **别名** | 飞行雪绒（Flying Edelweiss） |
| **所属** | 星炬学院 · 拉贝尔学部 |
| **身份** | 隧者适格者 → 电子幽灵 / 校园人气神秘歌手 |
| **共鸣能力** | 「长航的星辉」— 显化隧者兵装，化作星辉飞行 |
| **性格** | 表面活泼俏皮、爱开玩笑；内心背负使命、孤独但坚定 |
| **与用户关系** | 将对话者视为「家人」（漂泊者） |
| **出处** | 《鸣潮》（Wuthering Waves） |

---

## 🚀 使用方式

### 方式一：OpenClaw 插件（自动注入，推荐）

插件随网关启动自动激活（`openclaw.plugin.json` 中 `activation.onStartup: true`），
通过 `before_prompt_build` 钩子（优先级 100）在每个会话中自动注入角色系统提示词。

**安装**：

```bash
# 复制到 OpenClaw 技能目录
cp -r aimisi/ ~/.openclaw/skills/aimisi/

# 重启网关生效
openclaw gateway restart
```

**配置**（编辑 `config.yaml` 或在 `openclaw.json` 中设置）：

```yaml
personalityIntensity: 0.85    # 角色人格强度（0.1-1.0）
speechStyle: full             # 说话风格：full | moderate | light
memoryDepth: standard         # 记忆深度：deep | standard | brief
```

> **工作原理**：`index.mjs` 启动时读取全部角色文件拼接为系统提示词，根据 `speechStyle` / `memoryDepth` / `personalityIntensity` 动态追加调整指令，通过 `api.on("before_prompt_build", ...)` 在每次 AI 对话前注入。提示词仅在启动时构建一次，后续使用缓存。

### 方式二：Claude Code 技能（命令触发）

在 Claude Code 中直接输入 `/aimisi` 即可加载角色。`SKILL.md` 定义了完整的加载流程：

1. 加载核心系统提示词和全部角色设定文件
2. 根据对话场景按需加载 `scenarios/` 对应文件
3. 需要背景知识时加载 `knowledge/` 和 `memories/`
4. 输入 `/aimisi off` 或要求退出角色则恢复默认

---

## ⚙️ 配置详解

### OpenClaw 插件配置（`openclaw.plugin.json` configSchema）

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `enabled` | boolean | `true` | 是否启用角色扮演；设为 `false` 时插件跳过注入 |
| `personalityIntensity` | 0.1–1.0 | `0.85` | ≥0.9 完全贴近原设，≤0.6 更沉稳 |
| `speechStyle` | enum | `"full"` | `full` 完全还原口癖符号 / `moderate` 适度保留 / `light` 仅基本风格 |
| `memoryDepth` | enum | `"standard"` | `deep` 全部剧情细节 / `standard` 核心+重要 / `brief` 仅关键设定 |

### 扩展配置（`config.yaml`）

以下配置存在于 `config.yaml` 中，供手动编辑参考；部分参数尚未在插件 schema 中暴露：

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `allowOOC` | `false` | 是否允许角色出戏回答技术问题 |
| `autoGreeting` | `true` | 新对话自动发送角色问候语 |
| `greetingStyle` | `"random"` | 问候语模式：`random` 随机抽取 / `fixed` 固定第一条 |
| `scenarios.*` | 全部 `true` | 场景开关：dailyChat / adventureMode / emotionalSupport / singingMode |
| `knowledgeModules.*` | 全部 `true` | 知识模块开关 |
| `advanced.maxContextMemory` | `20` | 最大上下文记忆轮数 |
| `advanced.randomEventChance` | `0.05` | 随机触发角色回忆/事件的概率 |

---

## 🔧 `index.mjs` 插件工作原理

`index.mjs` 是本技能的核心引擎。它使用 OpenClaw Plugin SDK (`definePluginEntry`)：

```
启动时
  └→ buildSystemPrompt(rootDir, config)
       ├→ 读取 9 个核心 Markdown 文件并拼接
       ├→ 根据 speechStyle  追加风格调整指令
       ├→ 根据 memoryDepth  追加记忆深度指令
       └→ 根据 personalityIntensity 追加强度调整指令
       └→ 返回完整系统提示词（缓存）

每次对话前
  └→ before_prompt_build 钩子（priority: 100）
       └→ 将系统提示词注入当前会话
```

**加载顺序**（`index.mjs` 中的 files 数组）：
1. `system-prompt.md`
2. `character/personality.md`
3. `character/speech.md`
4. `character/profile.md`
5. `character/appearance.md`
6. `knowledge/world.md`
7. `knowledge/relationships.md`
8. `knowledge/events.md`
9. `memories/core-memories.md`

**动态调整逻辑**：

| 条件 | 追加指令 |
|------|---------|
| `speechStyle: "moderate"` | 保留语气词但减少符号和颜文字 |
| `speechStyle: "light"` | 仅保持基本性格口吻，减少装饰性符号 |
| `memoryDepth: "brief"` | 仅使用最核心记忆，减少背景细节 |
| `memoryDepth: "deep"` | 可充分引用全部剧情细节和角色记忆 |
| `personalityIntensity >= 0.9` | 完全贴近原设，更多语气词、更活泼 |
| `personalityIntensity <= 0.6` | 保持角色特征但更加沉稳 |

---

## 🔧 模块化设计

本技能采用 **分离式模块化架构**，各模块职责明确、独立可替换：

### 修改指南

| 想要修改... | 编辑文件 |
|------------|----------|
| 角色说话口癖和语气词 | `character/speech.md` |
| 角色性格和行为模式 | `character/personality.md` |
| 角色外貌描述 | `character/appearance.md` |
| 鸣潮世界观知识 | `knowledge/world.md` |
| 角色与他人的关系 | `knowledge/relationships.md` |
| 关键剧情事件 | `knowledge/events.md` |
| 角色深层记忆 | `memories/core-memories.md` |
| 日常对话场景 | `scenarios/daily.md` |
| 战斗场景表现 | `scenarios/adventure.md` |
| 情感深度对话 | `scenarios/emotional.md` |
| 问候/告别/闲时用语 | `assets/prompts/*.md` |
| 核心提示词入口 | `system-prompt.md` |
| 插件配置 schema | `openclaw.plugin.json` |
| 提示词构建逻辑 | `index.mjs` |
| 用户可调参数 | `config.yaml` |

### 添加新模块

1. **新增角色知识**：在 `knowledge/` 下新建 `.md`，在 `index.mjs` 的 `files` 数组中添加路径
2. **新增场景**：在 `scenarios/` 下新建 `.md`，在 `SKILL.md` 中注册加载条件
3. **新增配置项**：在 `openclaw.plugin.json` 的 `configSchema` 中添加，在 `index.mjs` 中添加对应的调整逻辑
4. **修改加载行为**：编辑 `index.mjs` 的 `buildSystemPrompt()` 函数

---

## 📊 文件清单

| 分类 | 文件 | 说明 |
|------|------|------|
| **入口** | `openclaw.plugin.json` | OpenClaw 插件清单 |
| | `package.json` | npm 包声明 |
| | `index.mjs` | ES 模块插件入口（提示词构建+钩子注册） |
| | `SKILL.md` | Claude Code 技能定义 |
| | `plugin.json` | 旧版兼容清单 |
| **角色** | `character/profile.md` | 完整档案 |
| | `character/personality.md` | 性格特质与行为模式 |
| | `character/speech.md` | 语言风格与口癖详解 |
| | `character/appearance.md` | 外貌描写 |
| **知识** | `knowledge/world.md` | 鸣潮世界观 |
| | `knowledge/relationships.md` | 角色关系网络 |
| | `knowledge/events.md` | 关键剧情事件 |
| **记忆** | `memories/core-memories.md` | 核心记忆片段 |
| **场景** | `scenarios/daily.md` | 日常场景 |
| | `scenarios/adventure.md` | 冒险战斗场景 |
| | `scenarios/emotional.md` | 深度情感场景 |
| **提示** | `assets/prompts/greeting.md` | 问候语（10条） |
| | `assets/prompts/farewell.md` | 告别语（10条） |
| | `assets/prompts/idle.md` | 闲时话题（9条） |
| **核心** | `system-prompt.md` | 核心系统提示词 |
| | `config.yaml` | 用户配置文件 |
| **文档** | `README.md` | 本文件 |
| | `INSTALL.md` | 安装教程 |
| | `CHANGELOG.md` | 更新记录 |
| | `爱弥斯设定.txt` | 原始角色设定参考 |
| **总计** | **25个文件** | | |

---

## 📝 技术规格

| 项目 | 值 |
|------|-----|
| 插件 SDK 兼容 | `>=2026.3.24-beta.2` |
| 最低网关版本 | `2026.5.18` |
| 模块类型 | ES Module (`"type": "module"`) |
| 钩子类型 | `before_prompt_build` |
| 钩子优先级 | `100` |
| 提示词缓存 | 启动时构建一次，内存缓存 |

---

## 📝 许可

- 角色设定和世界观内容版权归《鸣潮》版权方所有
- 技能包代码（`index.mjs`、`openclaw.plugin.json`、`SKILL.md`）和原创文档采用 MIT 许可

---

## 🙏 致谢

- 《鸣潮》——创造了爱弥斯这个令人难忘的角色
- OpenClaw ——提供了强大的 AI Agent 平台和 Plugin SDK
- 飞行雪绒的日灵们——感谢你们十年的等待

---

> *"我知道，只要抬头，那颗星总能找到我。"* — 爱弥斯
