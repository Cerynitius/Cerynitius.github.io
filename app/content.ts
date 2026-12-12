// ─────────────────────────────────────────────────────────────
// 所有站点内容都在这个文件里。改内容只需要改这里。
// All site content lives here. Edit this file only to change what the page says.
// ─────────────────────────────────────────────────────────────

export type Lang = "zh" | "en";
export type Bi = { zh: string; en: string };

export const OWNER = {
  name: "张睿修",
  nameEn: "Ruixiu Zhang",
  handle: "Cerynitius",
  art: "/athena.png",
  avatar: "/avatar.svg", 
  siteRepo: "https://github.com/Cerynitius/Cerynitius.github.io",
  github: "https://github.com/Cerynitius",
  huggingface: "https://huggingface.co/Hippocrene",
  instagram: "https://www.instagram.com/cery.nitis/",
  instagramHandle: "cery.nitis",
  email: "ruixiu_zhang@outlook.com",
  wechat: "Zrx2028sdsz",
  location: { zh: "北京", en: "Beijing" } satisfies Bi,
};

export const ui = {
  zh: {
    nav: { about: "关于", research: "研究", projects: "项目", club: "炼丹社", contact: "联系" },
    langButton: "EN",
    langAria: "Switch to English",
    heroLabel: "CERYNITIUS — BEIJING, CN",
    heroTitle: ["Insight", "张睿修"],
    heroSub: "先看懂可解释性，再把推理压到硬件极限。",
    heroText: "北京高中生。用操控向量把语言模型里的概念读出来，再用量化和手写算子把它跑便宜。主理学生 AI 社团炼丹社。",
    heroQuote: "Κεράων δ' ἀπελάμπετο χρυσός.",
    heroQuoteSrc: "Callimachus · Hymn to Artemis",
    heroButtons: { projects: "查看项目", contact: "联系我" },
    spec: {
      title: "SPEC SHEET",
      rows: [
        ["ROLE", "研究 / 工程"],
        ["FOCUS", "可解释性 · 多模态 · 3D 生成 · 推理优化"],
        ["SCHOOL", "SDSZ 国际部"],
        ["CLUB", "炼丹社 · 创始人"],
        ["TRAIN", "PyTorch · Transformers · 原生 FP8 训练 · DPO · RAG"],
        ["SERVE", "vLLM · FreeToken 手搓适配 · NVFP4 / FP8 / MX 量化 · W4A8 MoE · 异构多卡专家并行 · 投机解码 · 延迟感知调度 · sm_120a 手写算子"],
        ["MODELS", "Qwen4 · Qwen3.8 · DeepSeek-V4 · GLM · Llama"],
        ["AGENTS", "多智能体 · FSM · DAG 调度 · MCP · ComfyUI"],
        ["3D / MM", "3D Gaussian Splatting · 3DGS 零样本修复 · 多模态 encoder 对齐"],
        ["WEB", "Next.js · Node.js · Django · FastAPI"],
        ["INFRA", "Proxmox / VFIO · Docker · Tailscale · Cloudflare Tunnel"],
        ["LANG", "Python · JavaScript · TypeScript"],
      ],
    },
    ticker: ["Interpretability", "Activation Steering", "Multimodal", "VLM", "3D Generation", "3D Gaussian Splatting", "World Models", "Inference Optimization", "vLLM", "Quantization"],
    aboutIndex: "01",
    aboutLabel: "ABOUT",
    aboutTitle: "想控制模型，不只是用它。",
    aboutTraits: "有工程能力 · 善于灵活变通 · 热爱挑战自我",
    aboutBlocks: [
      { label: "背景", text: "北京，高中生。跟随高校课题组做研究，做过算法实习，也给音乐公司做过歌词生成模型。" },
      { label: "社群", text: "发起并运营校内 AI 社团炼丹社，活跃成员 10+，持续做技术分享与协作。" },
      { label: "研究", text: "覆盖模型训练、Agent 系统、可解释性、多模态、3D 生成和表征分析。" },
      { label: "代码之外", text: "养近海原生系统，饲养过电鳐、猫鲨、鲷鱼、单棘鲀、石斑等。" },
    ],
    aboutClosing: "从独立开发到开源贡献，这些项目记录了我从应用层到研究层的完整路径。",
    stats: [
      { value: "96", unit: "GB", label: "自维护显存" },
      { value: "36.7", unit: "tok/s", label: "GLM-5.3-Flash · 单卡单流" },
      { value: "2", unit: "", label: "Hugging Face 模型" },
      { value: "3", unit: "", label: "运行中的服务" },
    ],
    researchIndex: "02",
    researchLabel: "RESEARCH",
    researchTitle: "研究方向",
    researchIntro: "四个方向：搞清楚模型内部发生了什么，让它看懂图像和 3D 世界，再用最少的算力把它跑起来。",
    projectsIndex: "03",
    projectsLabel: "PROJECTS",
    projectsTitle: "开源项目",
    viewRepo: "GitHub",
    viewModel: "Hugging Face",
    clubIndex: "04",
    clubLabel: "炼丹社 · Alchemy",
    clubTitle: ["学生社团，自己的显卡，", "免费给同学用。"],
    clubIntro: "炼丹社是 SDSZ 的学生 AI 社团。我们自己维护一张 RTX PRO 6000，算力有限，推理 API 内部邀请制使用。也做校园平台，接 AI 集成外包。",
    online: "ONLINE",
    inviteOnly: "INVITE ONLY",
    interviewLabel: "访谈 · 数字生命卡兹克",
    interviewTitle: "为让同学免费用AI，两个高中生……",
    interviewText: "两位 16 岁的高中生把自己的算力接入社团，只为让更多同学能免费用上 AI。",
    interviewDate: "2026.08.25 · BILIBILI",
    interviewCta: "观看视频",
    interviewPoints: ["用社团自己的算力，让同学免费用上 AI", "GPU 服务器由学生自己搭建和维护", "数字生命卡兹克专题报道"],
    contactIndex: "05",
    contactLabel: "CONTACT",
    contactTitle: ["研究讨论、算力合作、", "项目合作，都欢迎。"],
    contactItems: { email: "EMAIL", github: "GITHUB", hf: "HUGGING FACE", instagram: "INSTAGRAM", wechat: "WECHAT", location: "LOCATION" },
    footerBuilt: "BUILT WITH NEXT.JS · DEPLOYED ON GITHUB PAGES",
    friendLinks: "FRIENDS",
    copyright: "© 2026 张睿修 · Cerynitius",
    backTop: "TOP ↑",
  },
  en: {
    nav: { about: "About", research: "Research", projects: "Projects", club: "Club", contact: "Contact" },
    langButton: "中",
    langAria: "切换到中文",
    heroLabel: "CERYNITIUS — BEIJING, CN",
    heroTitle: ["Insight", "Ruixiu Zhang"],
    heroSub: "Interpretability up front, inference at the hardware limit.",
    heroText: "Beijing high-schooler. I read concepts out of language models with steering vectors, then make them cheap to serve with quantization and hand-written kernels. I run our student AI club, Alchemy.",
    heroQuote: "Κεράων δ' ἀπελάμπετο χρυσός.",
    heroQuoteSrc: "Callimachus · Hymn to Artemis",
    heroButtons: { projects: "Projects", contact: "Contact" },
    spec: {
      title: "SPEC SHEET",
      rows: [
        ["ROLE", "Research / Engineering"],
        ["FOCUS", "Interpretability · Multimodal · 3D Gen · Inference"],
        ["SCHOOL", "SDSZ International"],
        ["CLUB", "Alchemy · Founder"],
        ["TRAIN", "PyTorch · Transformers · native FP8 training · DPO · RAG"],
        ["SERVE", "vLLM · FreeToken hand-rolled support · NVFP4 / FP8 / MX quant · W4A8 MoE · heterogeneous multi-GPU expert parallel · speculative decoding · latency-aware scheduling · sm_120a kernels"],
        ["MODELS", "Qwen4 · Qwen3.8 · DeepSeek-V4 · GLM · Llama"],
        ["AGENTS", "Multi-agent · FSM · DAG scheduling · MCP · ComfyUI"],
        ["3D / MM", "3D Gaussian Splatting · zero-shot 3DGS repair · Multimodal encoder alignment"],
        ["WEB", "Next.js · Node.js · Django · FastAPI"],
        ["INFRA", "Proxmox / VFIO · Docker · Tailscale · Cloudflare Tunnel"],
        ["LANG", "Python · JavaScript · TypeScript"],
      ],
    },
    ticker: ["Interpretability", "Activation Steering", "Multimodal", "VLM", "3D Generation", "3D Gaussian Splatting", "World Models", "Inference Optimization", "vLLM", "Quantization"],
    aboutIndex: "01",
    aboutLabel: "ABOUT",
    aboutTitle: "I want to control the model, not just use it.",
    aboutTraits: "ENGINEERING · ADAPTABLE · LIKES A HARD PROBLEM",
    aboutBlocks: [
      { label: "Background", text: "Beijing, high school. Research with a university lab group, an algorithm internship, and lyric generation models for a music company." },
      { label: "Community", text: "Founded and run Alchemy, the school AI club. 10+ active members, ongoing tech sharing and collaboration." },
      { label: "Research", text: "Model training, agent systems, interpretability, multimodal, 3D generation and representation analysis." },
      { label: "Off the keyboard", text: "A native coastal marine tank. Have kept electric rays, catsharks, sea bream, filefish and grouper." },
    ],
    aboutClosing: "From solo builds to open-source contributions, these projects trace a path from the application layer down to research.",
    stats: [
      { value: "96", unit: "GB", label: "VRAM, self-hosted" },
      { value: "36.7", unit: "tok/s", label: "GLM-5.3-Flash · single stream, one card" },
      { value: "2", unit: "", label: "Models on Hugging Face" },
      { value: "3", unit: "", label: "Running services" },
    ],
    researchIndex: "02",
    researchLabel: "RESEARCH",
    researchTitle: "Research",
    researchIntro: "Four directions: understand what happens inside a model, let it see images and 3D worlds, then run it with as little compute as possible.",
    projectsIndex: "03",
    projectsLabel: "PROJECTS",
    projectsTitle: "Open Source",
    viewRepo: "GitHub",
    viewModel: "Hugging Face",
    clubIndex: "04",
    clubLabel: "Alchemy",
    clubTitle: ["A student club. Our own GPU.", "Free for classmates."],
    clubIntro: "Alchemy is the student AI club at SDSZ. We run our own workstation cards. GPU Share opens that compute to partner projects by invitation. We also build campus platforms and take on AI integration work.",
    online: "ONLINE",
    inviteOnly: "INVITE ONLY",
    interviewLabel: "INTERVIEW",
    interviewTitle: "Two high-schoolers, free AI for their classmates",
    interviewText: "Two 16-year-olds plugged their own compute into a student club so more classmates could use AI for free.",
    interviewDate: "2026.08.25 · BILIBILI",
    interviewCta: "Watch",
    interviewPoints: ["Free AI for classmates, run on the club's own compute", "GPU servers built and maintained by students", "Featured by a Bilibili AI channel"],
    contactIndex: "05",
    contactLabel: "CONTACT",
    contactTitle: ["Research, compute,", "or a project. Say hi."],
    contactItems: { email: "EMAIL", github: "GITHUB", hf: "HUGGING FACE", instagram: "INSTAGRAM", wechat: "WECHAT", location: "LOCATION" },
    footerBuilt: "BUILT WITH NEXT.JS · DEPLOYED ON GITHUB PAGES",
    friendLinks: "FRIENDS",
    copyright: "© 2026 Ruixiu Zhang · Cerynitius",
    backTop: "TOP ↑",
  },
} as const;

export type Research = { id: string; title: Bi; text: Bi; tags: string[]; status: Bi; href?: string };

export const research: Research[] = [
  {
    id: "01",
    title: { zh: "LLM 可解释性", en: "LLM Interpretability" },
    text: {
      zh: "用操控向量研究抽象方向和高维方向如何分离，以及如何解释它们所编码的概念。",
      en: "Using steering vectors to study how abstract and high-dimensional directions separate, and how to explain the concepts they encode.",
    },
    tags: ["Interpretability", "Activation Steering", "ITI"],
    status: { zh: "论文投稿中", en: "Paper under review" },
  },
  {
    id: "02",
    title: { zh: "多模态与动态特征扩展", en: "Multimodal and Dynamic Feature Expansion" },
    text: {
      zh: "以 Qwen2.5-VL-7B 为骨干做动态特征扩展（DFE），研究输入分辨率对 3D 凹凸拓扑细节识别的影响。",
      en: "Dynamic Feature Expansion (DFE) on a Qwen2.5-VL-7B backbone, studying how input resolution affects recognition of 3D relief and topological detail.",
    },
    tags: ["VLM", "Qwen2.5-VL", "Multimodal"],
    status: { zh: "进行中", en: "In progress" },
  },
  {
    id: "03",
    title: { zh: "3DGS 零样本修复", en: "Zero-shot 3DGS Repair" },
    text: {
      zh: "UltraFix：一个模型在 106 个街景上训练一次，没见过的场景直接修复，不做逐场景优化。只在有证据处补全、不编造内容；比逐场景优化的 Difix3D+ 更稳，蒸馏版 960×540 实时 30 fps。",
      en: "UltraFix: one model trained once on 106 street scenes repairs unseen scenes as they are, with no per-scene optimisation. It fills in only where the footage gives evidence and invents nothing; steadier than per-scene Difix3D+, and a distilled version runs at 30 fps at 960×540.",
    },
    tags: ["3DGS", "Novel View", "Distillation"],
    status: { zh: "论文进行中", en: "Paper in progress" },
  },
  {
    id: "04",
    title: { zh: "推理优化", en: "Inference Optimization" },
    text: {
      zh: "Blackwell 工作站上的大模型推理：先量出瓶颈，再改、融合或手写 sm_120a 算子。Qwen4-35B-A3B 单卡 PRO 6000：单流 228–504 tok/s（原版 vLLM 159），96 路并发合计 2,360 tok/s，单请求 1M 上下文。",
      en: "Large-model inference on Blackwell workstation GPUs: measure the bottleneck, then change, fuse or hand-write sm_120a kernels. Qwen4-35B-A3B on one PRO 6000: 228–504 tok/s single-stream against 159 for stock vLLM, 2,360 tok/s aggregate at 96 concurrent, 1M-token requests.",
    },
    tags: ["vLLM", "CUDA", "Quantization"],
    status: { zh: "持续", en: "Ongoing" },
    href: "https://github.com/TruthAI-HQ/vllm-inference-qwen4-35b",
  },
  {
    id: "05",
    title: { zh: "循环 Transformer", en: "Recurrent Transformers" },
    text: {
      zh: "训练 51M 的序列循环 Transformer-XL 变体和 110M 的 Universal Transformer + ACT，研究深度循环与序列循环的权衡，以及外部记忆能否移动算力质量的 Pareto 前沿。",
      en: "Trained a 51M sequence-recurrent Transformer-XL variant and a 110M Universal Transformer with ACT. Depth versus sequence recurrence, and whether external memory can move the compute-quality Pareto frontier.",
    },
    tags: ["Universal Transformer", "ACT", "Memory"],
    status: { zh: "模型已发布", en: "Models released" },
    href: "https://huggingface.co/Hippocrene/recurrent-transformer-0.1b-e0.4b",
  },
];

export type Project = {
  id: string;
  slug: string;
  name: string;
  text: Bi;
  stack: string[];
  href: string;
  kind?: "repo" | "model";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "vllm-inference-qwen4-35b",
    name: "vllm-inference-qwen4-35b",
    text: {
      zh: "Qwen4-35B-A3B NVFP4 跑在 RTX PRO Blackwell 上，每个请求最长 1M 上下文：混合投机解码、sm_120a 手写算子、配置热更新。PRO 6000 单流 228–504 tok/s（原版 vLLM 159），96 路并发合计 2,360 tok/s。",
      en: "Qwen4-35B-A3B NVFP4 on RTX PRO Blackwell, up to 1M tokens of context per request: hybrid speculative decoding, sm_120a kernels, hot configuration. 228–504 tok/s single-stream on a PRO 6000 (stock vLLM: 159), 2,360 tok/s aggregate at 96 concurrent.",
    },
    stack: ["vLLM", "CUDA", "NVFP4"],
    href: "https://github.com/TruthAI-HQ/vllm-inference-qwen4-35b",
  },
  {
    id: "02",
    slug: "moe-w4a8-sm120",
    name: "moe-w4a8-sm120",
    text: {
      zh: "Blackwell sm_120 上 NVFP4 MoE 的 W4A8 解码算子，以插件接入 vLLM 0.30，不改 vLLM。权重用检查点自带的 NVFP4，激活用 MXFP8：Qwen4-35B-A3B 单流 181 → 187 tok/s，MoE 输出误差比 W4A4 低 3.4 倍。",
      en: "A W4A8 decode kernel for NVFP4 MoE on Blackwell sm_120, plugged into vLLM 0.30 without patching it. The checkpoint's own NVFP4 weights with MXFP8 activations: 181 → 187 tok/s single-stream on Qwen4-35B-A3B, and 3.4× lower MoE error than W4A4.",
    },
    stack: ["CUDA", "MoE", "vLLM"],
    href: "https://github.com/Cerynitius/moe-w4a8-sm120",
  },
  {
    id: "03",
    slug: "heterogeneous-inference-dsv4",
    name: "hetero-inference-dsv4",
    text: {
      zh: "DeepSeek-V4-Flash 跑在 PRO 6000 + PRO 5000 上：跨卡专家并行，2M token KV 池全在显存，两路 1M 上下文同时跑。单流解码 102 tok/s。",
      en: "DeepSeek-V4-Flash across a PRO 6000 + PRO 5000: expert parallelism over unequal cards, a 2M-token KV pool fully in VRAM, two 1M-token contexts at once. 102 tok/s single-stream decode.",
    },
    stack: ["FreeToken", "CUDA", "MoE"],
    href: "https://github.com/Cerynitius/heterogeneous-inference-dsv4",
  },  {
    id: "04",
    slug: "vllm-inference-qwen38-flash",
    name: "vllm-inference-qwen38-flash",
    text: {
      zh: "Qwen3.8-Flash-Next NVFP4 单卡 PRO 6000：投机解码、sm_120a 手写算子、延迟感知 prefill 调度。单流代码 419 tok/s，32 并发 1244 tok/s。",
      en: "Qwen3.8-Flash-Next NVFP4 on one PRO 6000: speculative decoding, sm_120a kernels, latency-aware prefill scheduling. 419 tok/s single-stream on code, 1244 tok/s at 32 concurrent.",
    },
    stack: ["vLLM", "CUDA", "NVFP4"],
    href: "https://github.com/Cerynitius/vllm-inference-qwen38-flash",
  },  {
    id: "05",
    slug: "mlx-inference-qwen38-flash",
    name: "mlx-inference-qwen38-flash",
    text: {
      zh: "Qwen3.8-Flash-Next 的 Apple Silicon MLX 引擎：Metal 算子、MTP 投机解码、256K 上下文、多模态。M4 Max 单流解码约 81 tok/s，约为原移植的两倍。",
      en: "An MLX engine for Qwen3.8-Flash-Next on Apple Silicon: Metal kernels, MTP decoding, 256K context, multimodal. ~81 tok/s single-stream decode on an M4 Max, about twice the port it started from.",
    },
    stack: ["MLX", "Metal", "MTP"],
    href: "https://github.com/Cerynitius/mlx-inference-qwen38-flash",
  },  {
    id: "06",
    slug: "sm120-lowlat-gemm",
    name: "sm120-lowlat-gemm",
    text: {
      zh: "Blackwell SM120 低延迟 GEMM，BF16 到 NVFP4 全精度、任意 M。Qwen3.8-Flash 解码一步（M ≤ 4）比 cuBLAS 快 1.08–1.20×。",
      en: "Low-latency GEMM for Blackwell SM120, BF16 down to NVFP4, any M. Qwen3.8-Flash decode step (M ≤ 4) 1.08–1.20× faster than cuBLAS.",
    },
    stack: ["CUDA", "PTX", "GEMM"],
    href: "https://github.com/Cerynitius/sm120-lowlat-gemm",
  },  {
    id: "07",
    slug: "freetoken-ox-boost",
    name: "freetoken-ox-boost",
    text: {
      zh: "FreeToken 的 GLM-5.3-Flash 适配与 offload 补丁。单卡单流 17.8 → 36.7 tok/s。",
      en: "GLM-5.3-Flash support and offload patches for FreeToken. 17.8 → 36.7 tok/s single-stream on one card.",
    },
    stack: ["Python", "CUDA", "Offload"],
    href: "https://github.com/Cerynitius/freetoken-ox-boost",
  },  {
    id: "08",
    slug: "3dgen",
    name: "3dgen",
    text: {
      zh: "边走边生成的无限街道小镇，给轻度认知障碍老人做路线训练：Qwen-Image 生成街景，3DGS 渲染，FastFix3D 实时修复，960×540 下 21–22 fps。",
      en: "An endless street town generated as you walk, for route practice by older adults with mild cognitive impairment: Qwen-Image streetscapes, 3DGS rendering, live FastFix3D repair, 21–22 fps at 960×540.",
    },
    stack: ["3DGS", "Image Gen", "WebGL"],
    href: "https://github.com/Cerynitius/3dgen",
  },];

export type Service = { name: Bi; url: string; href?: string; label?: string; text: Bi; points: { zh: string[]; en: string[] }; tags: string[]; inviteOnly?: boolean };

export const interview = {
  href: "https://www.bilibili.com/video/BV12hhG6bEJw/",
  channel: "数字生命卡兹克",
};

export const services: Service[] = [
  {
    name: { zh: "Free Chat", en: "Free Chat" },
    url: "freechat",
    href: "https://ruixiuzhang.com/freechat/",
    label: "OPEN ACCESS",
    text: {
      zh: "打开网页就能和 Qwen4-35B-A3B 对话，模型跑在我们自己的 PRO 6000 上。不用注册，聊天记录只存在你自己的浏览器里。",
      en: "Chat with Qwen4-35B-A3B right in the browser, served from our own PRO 6000. No sign-up; your conversations stay in your own browser.",
    },
    points: {
      zh: ["思考过程、代码高亮、公式，能看图，能搜网页、读网页", "会话本地保存，可搜索，可导出 Markdown / JSON 备份", "免费开放，每个 IP 同时一路生成"],
      en: ["Visible reasoning, code highlighting, math; it can see pictures, search and read the web", "Conversations kept locally, searchable, exportable as Markdown or a JSON backup", "Free and open, one running generation per IP"],
    },
    tags: ["Qwen4", "Chat", "Free"],
  },
  {
    name: { zh: "GPU Share", en: "GPU Share" },
    url: "internal",
    text: {
      zh: "把我们的工作站 GPU 共享给合作伙伴，并提供计算优化支持，帮项目更快推进。",
      en: "We share our workstation GPUs with partner projects and back them with compute optimisation, so their work moves faster.",
    },
    points: {
      zh: ["RTX PRO 6000、5000、4000 工作站 GPU 时间", "量出瓶颈，改、融合或手写 CUDA 算子", "推理与训练调优：vLLM、NVFP4 / FP8 量化"],
      en: ["GPU time on RTX PRO 6000, 5000 and 4000 workstation cards", "Profiling bottlenecks, then changing, fusing or hand-writing CUDA kernels", "Inference and training tuning: vLLM, NVFP4 / FP8 quantisation"],
    },
    tags: ["GPU", "Optimisation", "Partners"],
    inviteOnly: true,
  },
  {
    name: { zh: "Surplus", en: "Surplus" },
    url: "surplusdsz",
    href: "https://github.com/Cerynitius/surplusdsz",
    label: "PLATFORM",
    text: {
      zh: "把同学手里闲着的机器变成按需开的 GPU 实例，用法参考 AutoDL：选卡、开机、SSH 或 Jupyter 进去，用积分计费。",
      en: "Turns classmates' idle machines into on-demand GPU instances, AutoDL-style: pick a card, start it, get in over SSH or Jupyter, pay in credits.",
    },
    points: {
      zh: ["任意大小的 GPU 切片：显存和算力份额都可选，一张卡最多 8 人", "定时关机、存成镜像、分享给指定同学", "闲着的 CPU 核和内存借给忙的实例，需要时立刻收回"],
      en: ["GPU slices of any size: pick memory and compute share, up to 8 tenants per card", "Scheduled stop, save as an image, share with chosen classmates", "Idle CPU cores and memory lent to busy instances, reclaimed on demand"],
    },
    tags: ["HAMi", "Docker", "FastAPI"],
    inviteOnly: true,
  },
];

export const friendLinks = [
  { name: "Diankun Gao", href: "https://github.com/ChromiteCr" },
  { name: "Zhiwei Li", href: "https://github.com/lzwjava" },
  { name: "Alumin-Hydro", href: "https://github.com/Alumin-Hydro" },
];
