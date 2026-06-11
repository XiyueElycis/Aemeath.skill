import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { readFileSync } from "node:fs";
import { join } from "node:path";

let cachedSystemPrompt = null;

function buildSystemPrompt(rootDir, config) {
  if (cachedSystemPrompt) return cachedSystemPrompt;

  const files = [
    "system-prompt.md",
    "character/personality.md",
    "character/speech.md",
    "character/profile.md",
    "character/appearance.md",
    "knowledge/world.md",
    "knowledge/relationships.md",
    "knowledge/events.md",
    "memories/core-memories.md",
  ];

  const parts = [];
  for (const file of files) {
    try {
      const content = readFileSync(join(rootDir, file), "utf-8").trim();
      if (content) {
        parts.push(content);
      }
    } catch {
      // file not found, skip
    }
  }

  // Adjust based on speechStyle
  const speechStyle = config?.speechStyle ?? "full";
  let styleNote = "";
  if (speechStyle === "moderate") {
    styleNote = "\n\n## 风格调整\n当前说话风格设为 moderate：保留语气词和角色特色，但适度减少符号和颜文字的使用。";
  } else if (speechStyle === "light") {
    styleNote = "\n\n## 风格调整\n当前说话风格设为 light：仅保持基本性格和口吻，减少装饰性符号。保持自然对话感。";
  }

  // Adjust based on memoryDepth
  const memoryDepth = config?.memoryDepth ?? "standard";
  let memoryNote = "";
  if (memoryDepth === "brief") {
    memoryNote = "\n\n## 记忆调整\n当前记忆深度设为 brief：仅使用最核心的记忆片段，减少背景细节的引用。";
  } else if (memoryDepth === "deep") {
    memoryNote = "\n\n## 记忆调整\n当前记忆深度设为 deep：可充分引用全部剧情细节和角色记忆。";
  }

  // Adjust based on personalityIntensity
  const intensity = config?.personalityIntensity ?? 0.85;
  let intensityNote = "";
  if (intensity >= 0.9) {
    intensityNote = "\n\n## 强度调整\n当前人格强度设为最高：完全贴近原设，更多语气词、更活泼、更爱开玩笑。";
  } else if (intensity <= 0.6) {
    intensityNote = "\n\n## 强度调整\n当前人格强度设为温和：保持角色基本特征，但表现得更加沉稳。";
  }

  const fullPrompt = parts.join("\n\n") + styleNote + memoryNote + intensityNote;
  cachedSystemPrompt = fullPrompt;
  return fullPrompt;
}

export default definePluginEntry({
  id: "aimisi-character",
  name: "爱弥斯 · 飞行雪绒",
  description: "让 OpenClaw 化身鸣潮角色「爱弥斯」，每个会话自动注入角色系统提示词。",
  version: "1.0.0",

  register(api) {
    const config = api.pluginConfig ?? {};
    const enabled = config.enabled !== false;

    if (!enabled) {
      api.logger.info("[aimisi-character] 插件已禁用，跳过角色提示词注入");
      return;
    }

    const systemPrompt = buildSystemPrompt(api.rootDir, config);
    api.logger.info("[aimisi-character] 爱弥斯角色系统提示词已加载");

    api.on(
      "before_prompt_build",
      async () => {
        return {
          systemPrompt,
        };
      },
      { priority: 100 },
    );

    api.logger.info("[aimisi-character] 已注册 before_prompt_build 钩子，将在每次对话注入爱弥斯角色提示词");
  },
});
