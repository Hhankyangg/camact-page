// Paper Table 2. Tokens are cumulative input + output tokens in millions.
// Use null for any unreported value. Ties retain this source order.
window.CamActResults = {
  model: "DeepSeek-V4.1-Flash",
  methods: [
    {
      name: "Self-RAG", family: "Retrieval-augmented generation", logo: "self-rag-initials.svg",
      logoTitle: "Self-RAG initials (leaderboard placeholder)",
      pass: { Overall: 27.75, "Single-turn": 30.60, "History-dependent": 26.32, "Multi-turn": 26.32 },
      stepReward: 39.88, tokensM: 64.37, requests: 5382
    },
    {
      name: "HippoRAG2", family: "Retrieval-augmented generation", logo: "hipporag2.png",
      pass: { Overall: 40.25, "Single-turn": 49.25, "History-dependent": 42.86, "Multi-turn": 28.57 },
      stepReward: 58.92, tokensM: 38.15, requests: 3706
    },
    {
      name: "LightMem", family: "Memory layer", logo: "lightmem.png",
      pass: { Overall: 46.75, "Single-turn": 57.46, "History-dependent": 46.61, "Multi-turn": 36.10 },
      stepReward: 61.19, tokensM: 45.83, requests: 4098
    },
    {
      name: "Mem0", family: "Memory layer", logo: "mem0.svg",
      pass: { Overall: 48.75, "Single-turn": 63.43, "History-dependent": 43.61, "Multi-turn": 39.10 },
      stepReward: 64.76, tokensM: 47.17, requests: 4632
    },
    {
      name: "Claude Code", family: "Agent harness", logo: "claude-code.svg",
      pass: { Overall: 32.50, "Single-turn": 32.09, "History-dependent": 32.33, "Multi-turn": 33.08 },
      stepReward: 47.03, tokensM: 343.63, requests: 12619
    },
    {
      name: "Codex", family: "Agent harness", logo: "codex.svg",
      pass: { Overall: 58.50, "Single-turn": 53.73, "History-dependent": 57.89, "Multi-turn": 63.91 },
      stepReward: 68.43, tokensM: 494.23, requests: 13051
    },
    {
      name: "Deepseek Hermes", family: "Agent harness", logo: "deepseek-harness.svg",
      logoTitle: "DeepSeek Harness (dsh)",
      pass: { Overall: 34.50, "Single-turn": 32.84, "History-dependent": 32.33, "Multi-turn": 38.35 },
      stepReward: 41.64, tokensM: 439.51, requests: 12797
    },
    {
      name: "OpenClaw", family: "Agent harness", logo: "openclaw.svg",
      pass: { Overall: 42.50, "Single-turn": 33.58, "History-dependent": 42.86, "Multi-turn": 51.13 },
      stepReward: 56.24, tokensM: 673.73, requests: 14332
    },
    {
      name: "CamRoll", family: "Agent harness", logo: "camroll.svg",
      pass: { Overall: 52.25, "Single-turn": 57.46, "History-dependent": 56.39, "Multi-turn": 42.86 },
      stepReward: 78.53, tokensM: 175.32, requests: 20130
    },
    {
      name: "CamAct-CLAR", family: "Agent harness", logo: "camact-clar.png", ours: true,
      pass: { Overall: 69.25, "Single-turn": 58.96, "History-dependent": 74.44, "Multi-turn": 74.44 },
      stepReward: 87.32, tokensM: 167.70, requests: 5722
    }
  ]
};
