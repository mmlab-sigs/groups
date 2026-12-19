import type { Topic } from "./publications";

export const group = "智能体与具身大模型训练小组";
export const affiliation = "清华大学深圳国际研究生院";
export const nav: Record<string, string> = {
  "About us": "关于我们",
  "Research Directions": "研究方向",
  Publications: "论文成果",
  Team: "团队成员",
  "Join us": "加入我们",
  "Page not found.": "页面未找到",
  "Page not found": "页面未找到",
};
export const topics: Record<Topic, string> = {
  agents: "智能体",
  embodied: "具身智能",
  training: "分布式训练",
  decision: "大模型决策",
};
export const directions = {
  agents: {
    summary:
      "我们研究智能体如何从理解目标到完成任务，包括制定计划、使用工具、操作图形界面，以及与其他智能体协作。",
    tags: ["工具调用", "图形界面交互", "多智能体协作"],
    caption: "MobileGen 图 1：根据智能体的能力调整手机界面操作任务的难度。",
  },
  embodied: {
    summary:
      "让机器人学会感知、移动和操作物体。我们将视觉、语言与动作结合，让智能体能在真实环境中做出决策。",
    tags: ["视觉语言动作模型的强化学习", "世界模型辅助训练", "空间感知与推理"],
    caption: "IGen 图 6：从一张照片生成训练轨迹，再将策略应用到真实机器人。",
  },
  training: {
    summary:
      "我们研究跨集群、跨数据中心的大模型训练，让不同硬件在网络带宽和延迟受限时也能高效协同。",
    tags: ["跨数据中心训练", "通信优化", "梯度压缩"],
    caption:
      "分布式训练综述图 1：通过局域网和广域网连接服务器、集群和数据中心。",
  },
};
export const summaries: Record<string, string> = {
  igen: "从真实世界的图像生成结构化三维场景和机器人轨迹，扩充机器人学习的训练数据。",
  geomind:
    "通过 54 种桌面操作任务，评估机器人在物体和场景变化时的空间推理与记忆能力。",
  seekvln: "让导航智能体在决定下一步行动前，主动寻找证据来判断当前任务进度。",
  evta0:
    "从策略交互经验和稀疏的任务结果中学习基于成功概率的稠密奖励，无需人工示范。",
  "deco-sgd":
    "根据通信条件动态调整梯度压缩和更新延迟，提高跨数据中心训练效率。",
  mobilegen: "根据手机图形界面智能体的能力，动态调整生成的交互轨迹难度。",
  trailblazer:
    "用大语言模型学习可跨任务、跨环境迁移的通用网络控制策略，并在抖音真实场景中验证。",
  "cobel-world":
    "对环境和协作者意图建模，让多智能体更好地协调行动，减少冗余通信。",
  "catp-llm":
    "通过强化学习优化工具调用计划，在规划质量和执行成本之间取得平衡。",
  "decentralized-survey":
    "从计算资源的角度，梳理跨集群、数据中心和地区的去中心化大语言模型训练方法。",
  netllm: "将大语言模型用于网络决策，涵盖视口预测、码率自适应和集群调度。",
};
export const resources: Record<string, string> = {
  Paper: "论文",
  Project: "项目主页",
  Code: "代码",
};
