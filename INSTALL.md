# 🔧 爱弥斯.skill — 安装教程

## 支持平台

- ✅ OpenClaw（推荐 v2.0+）
- ✅ 任何支持自定义 System Prompt 的 OpenAI-compatible 客户端
- ✅ 独立使用（手动将系统提示词注入 AI 对话）

---

## 方法一：OpenClaw 技能安装（推荐）

### 前提条件
- 已安装 OpenClaw 网关
- 已配置 AI 模型（DeepSeek / Anthropic / OpenAI 等）

### 步骤 1：复制技能包

```bash
# 将技能包复制到 OpenClaw 技能目录
cp -r /path/to/爱弥斯.skill ~/.openclaw/skills/aimisi/
```

Windows PowerShell:
```powershell
Copy-Item -Recurse "D:\爱弥斯.skill" "$env:USERPROFILE\.openclaw\skills\aimisi\"
```

### 步骤 2：注册技能

编辑 `~/.openclaw/openclaw.json`，在 `plugins.entries` 中添加：

```json
{
  "plugins": {
    "entries": {
      "aimisi-character": {
        "enabled": true,
        "config": {
          "personalityIntensity": 0.85,
          "speechStyle": "full",
          "memoryDepth": "standard"
        }
      }
    }
  }
}
```

### 步骤 3：重启 OpenClaw 网关

```bash
# 停止
openclaw gateway stop

# 启动
openclaw gateway start
```

或直接双击运行 `OpenClaw 网关启动.bat`

### 步骤 4：在对话中激活

在微信/终端等 OpenClaw 接入的对话渠道中：

```
/aimisi on
```

发送后，AI 将以爱弥斯的身份进行对话。

### 步骤 5：验证

发送一句问候，AI 应该以爱弥斯的口吻回复，例如：

> 用户：你好
> AI：啊，你来啦〜♪ 今天能看得到我吧？——来自星炬学院的电子幽灵，正在待命中☆

---

## 方法二：手动注入 System Prompt

### 适用于 ChatGPT / Claude / 其他 AI 客户端

### 步骤 1：构建完整系统提示词

```bash
# 将核心模块拼接为一个完整的系统提示词
cd /path/to/爱弥斯.skill
cat system-prompt.md \
    character/profile.md \
    character/personality.md \
    character/speech.md \
    character/appearance.md \
    knowledge/world.md \
    knowledge/relationships.md \
    knowledge/events.md \
    memories/core-memories.md > full-system-prompt.txt
```

### 步骤 2：复制到 AI 客户端

1. 打开 `full-system-prompt.txt`
2. 全选复制内容
3. 粘贴到 AI 客户端的 **System Prompt / Custom Instructions** 字段
4. 开始对话

### 步骤 3（可选）：根据场景加载模块

本技能包采用模块化设计，你可以根据当前对话场景选择性地加载模块：

```bash
# 仅日常聊天场景
cat system-prompt.md character/*.md knowledge/world.md knowledge/relationships.md scenarios/daily.md > lite-prompt.txt

# 深度情感场景
cat system-prompt.md character/*.md knowledge/*.md memories/*.md scenarios/emotional.md > deep-prompt.txt

# 冒险战斗场景
cat system-prompt.md character/*.md knowledge/*.md scenarios/adventure.md > action-prompt.txt
```

---

## 方法三：通过 API 使用

### 使用 OpenAI-compatible API

```python
import openai

client = openai.OpenAI(
    base_url="https://api.deepseek.com",
    api_key="your-api-key"
)

# 读取系统提示词
with open("爱弥斯.skill/system-prompt.md", "r", encoding="utf-8") as f:
    system_prompt = f.read()

# 可选：加载额外模块
with open("爱弥斯.skill/character/personality.md", "r", encoding="utf-8") as f:
    system_prompt += "\n\n" + f.read()

response = client.chat.completions.create(
    model="deepseek-v4-pro",
    messages=[
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": "你好，爱弥斯！"}
    ]
)

print(response.choices[0].message.content)
```

---

## 配置调优指南

### 人格强度调整

如果角色表现得过于夸张或过于平淡，调整 `personalityIntensity`：

```yaml
# 更贴近原设（更活泼、更多语气词）
personalityIntensity: 0.95

# 适中的表现
personalityIntensity: 0.85

# 温和一些
personalityIntensity: 0.60
```

### 说话风格浓度

```yaml
# 完全还原：包括所有语气词、符号、颜文字
speechStyle: full

# 适度风格：保留语气词但减少符号
speechStyle: moderate

# 轻量风格：仅保持基本性格和口吻
speechStyle: light
```

### 记忆深度

```yaml
# 完整记忆：包含全部剧情细节（消耗更多 token）
memoryDepth: deep

# 标准记忆：核心+重要记忆（推荐，平衡效果和消耗）
memoryDepth: standard

# 简要记忆：仅最核心的记忆片段（最省 token）
memoryDepth: brief
```

---

## 常见问题

### Q: 角色回复不够"像"爱弥斯？
**A:** 尝试以下步骤：
1. 提高 `personalityIntensity` 到 0.95
2. 将 `speechStyle` 设为 `full`
3. 确保 `system-prompt.md` 和 `character/speech.md` 已被正确加载
4. 检查 AI 模型是否支持长 system prompt

### Q: AI 有时会"出戏"（OOC）？
**A:** 
1. 确保 `allowOOC` 设为 `false`
2. 在 `system-prompt.md` 中查看"核心行为准则"部分是否完整
3. 如果使用的是轻量模型（如 8B 级别），角色一致性可能降低——建议使用 70B+ 或 reasoning 模型

### Q: Token 消耗太大？
**A:** 
1. 将 `memoryDepth` 设为 `brief`
2. 根据场景只加载需要的模块（参见方法二步骤3）
3. 使用支持 prompt caching 的模型（如 DeepSeek V4 系列）

### Q: 如何添加新的角色记忆或事件？
**A:** 编辑 `memories/core-memories.md`，按照 `[核心]`/`[重要]`/`[补充]` 标注分级。新添加的内容会根据 `memoryDepth` 设置自动加载。

### Q: 能否让爱弥斯和其他角色共存？
**A:** 可以。本技能包只注入一个角色的系统提示词。如果需要多角色，可以为每个角色创建独立的 Agent/会话，或在 system prompt 中添加角色切换指令。

---

## 卸载

```bash
# 删除技能目录
rm -rf ~/.openclaw/skills/aimisi/

# 从 openclaw.json 中移除 aimisi-character 条目
# 编辑 ~/.openclaw/openclaw.json，删除 plugins.entries 中的 "aimisi-character"
```

---

## 获取帮助

- 📖 技能说明：[README.md](README.md)
- 📋 更新记录：[CHANGELOG.md](CHANGELOG.md)
- 🐛 问题反馈：请在技能仓库提交 Issue

---

> *"欢迎加入星炬学院！——虽然我现在没法帮你办入学手续就是了〜(笑)"*
