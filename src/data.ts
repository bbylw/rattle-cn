export const REPO = "https://github.com/anthropics/rattle";

const blob = (path: string): string => `${REPO}/blob/main/${path}`;
const tree = (path: string): string => `${REPO}/tree/main/${path}`;

export const links = {
  repo: REPO,
  readme: blob("README.md"),
  rattle: blob("rattle/README.md"),
  rattleBuild: blob("rattle/README.md#building-from-source"),
  rattleBootstrap: blob("rattle/README.md#bootstrapping"),
  rattleGuide: blob("rattle/docs/GUIDE.md"),
  threatModel: blob("rattle/docs/THREAT_MODEL.md"),
  threatMachine: blob("rattle/docs/THREAT_MODEL.md#the-machine"),
  claimLinux: blob("x86-model/x86-user/docs/CLAIM.md"),
  claimProcessor: blob("x86-model/x86/docs/CLAIM.md"),
  antt: blob("antt/README.md"),
  anttTrustedBase: blob("antt/README.md#trusted-base"),
  anttPrimer: blob("antt/docs/primer.md"),
  anttSources: blob("antt/docs/sources.md"),
  anttMathlib: blob("antt/mathlib/README.md"),
  x86Model: blob("x86-model/README.md"),
  x86Build: blob("x86-model/README.md#building"),
  x86Examples: blob("x86-model/x86-examples/README.md"),
  x86Demo: blob("x86-model/x86-demo/README.md"),
  exprc: blob("rattle/examples/exprc/README.md"),
  zlib: blob("rattle/examples/zlib/README.md"),
  rayTracer: blob("rattle/examples/ray_tracer/README.md"),
  vecSource: blob("rattle/tests/programs/vec/vec/src/lib.rt"),
  skills: tree("skills"),
  relatedWork: blob("rattle/RELATED_WORK.md"),
  notice: blob("NOTICE"),
  license: blob("LICENSE"),
} as const;

export const navItems = [
  { id: "goals", label: "设计目标" },
  { id: "overview", label: "语言概览" },
  { id: "artifacts", label: "仓库组成" },
  { id: "demos", label: "演示" },
  { id: "start", label: "快速开始" },
  { id: "security", label: "安全性" },
  { id: "questions", label: "开放问题" },
  { id: "acknowledgments", label: "致谢" },
] as const;

export interface Stat {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  note: string;
}

export const stats: Stat[] = [
  {
    prefix: "",
    value: 10,
    decimals: 0,
    suffix: "×",
    label: "调试构建提速目标",
    note: "相较 Rust · 设计目标",
  },
  {
    prefix: "<",
    value: 100,
    decimals: 0,
    suffix: "ms",
    label: "从一次编辑到产出二进制",
    note: "增量模式 · 设计目标",
  },
  {
    prefix: "≈",
    value: 1.5,
    decimals: 1,
    suffix: "×",
    label: "经验证 zlib 的解压速度",
    note: "对比 libdeflate · 初步基准",
  },
  {
    prefix: "",
    value: 230000,
    decimals: 0,
    suffix: "+",
    label: "已翻译并检查的 Mathlib 定理",
    note: "AnTT 库",
  },
];

export interface Goal {
  no: string;
  en: string;
  title: string;
  icon: "shield" | "bolt" | "cpu";
  desc: string;
  chips: string[];
}

export const goals: Goal[] = [
  {
    no: "01",
    en: "Correctness",
    title: "正确性",
    icon: "shield",
    desc: "Rattle 支持对通用程序进行端到端验证，一路覆盖到目标处理器上运行的可执行文件字节。它默认提供内存安全，同时可扩展到大型系统的函数正确性证明，并清晰陈述它对运行环境的假设。",
    chips: ["端到端验证", "默认内存安全", "函数正确性证明", "显式环境假设"],
  },
  {
    no: "02",
    en: "Fast compilation",
    title: "快速的编译",
    icon: "bolt",
    desc: "目标是调试构建比 Rust 快 10 倍，并具备快速的增量构建——在增量模式下，从一次编辑到产出二进制不到 100 毫秒。",
    chips: ["10× 调试构建 · 目标", "<100 ms 增量 · 目标"],
  },
  {
    no: "03",
    en: "Fast binaries",
    title: "快速的二进制",
    icon: "cpu",
    desc: "Rattle 与 Rust 一样富有表现力，适合底层系统编程——从操作系统内核、驱动，到语言运行时，再到分布式系统。它拥有一个完全经过验证、自托管的 O3 后端，性能可与 LLVM O3 竞争。",
    chips: ["自托管 O3 后端", "对标 LLVM O3", "内核 · 驱动 · 运行时 · 分布式"],
  },
];

export interface Annotation {
  no: string;
  code: string | null;
  title: string;
  body: string;
}

export const annotations: Annotation[] = [
  {
    no: "1",
    code: "requires",
    title: "前置条件",
    body: "调用者必须证明 <code>index &lt; length self.now</code>：索引小于 Vec 当前的长度。契约以 AnTT 表达，每一位调用者都要证明这一条件。",
  },
  {
    no: "2",
    code: "ensures",
    title: "后置条件",
    body: "<code>specs.IsAt self.now index result.now</code>：返回的引用恰好指向原 Vec 中索引 <code>index</code> 处的元素。",
  },
  {
    no: "3",
    code: null,
    title: "函数体 · 无需边界检查",
    body: "<code>unsafe { &amp;*self.buffer.as_ptr().add(index) }</code> 通过裸指针直接访问元素；因为契约已经保证索引有效，这里不需要任何运行时边界检查。",
  },
];

export interface PipelineStep {
  no: string;
  tag: string;
  tone: "amber" | "green" | "neutral";
  title: string;
  desc: string;
  core?: boolean;
}

export const pipelineSteps: PipelineStep[] = [
  {
    no: "01",
    tag: "前端 · 可信",
    tone: "amber",
    title: "Rattle 源码",
    desc: "表层语言目前尚未定义形式语义，因此前端把 Rattle 源码编译到 MIR 的过程属于可信部分。",
  },
  {
    no: "02",
    tag: "形式语义已定义",
    tone: "green",
    title: "MIR 中间表示",
    desc: "Rattle 为 MIR 定义了完整的形式语义；函数的契约被提升为关于其 MIR 的证明义务。",
    core: true,
  },
  {
    no: "03",
    tag: "已验证后端",
    tone: "green",
    title: "已验证后端",
    desc: "编译器将 MIR 降级为 x86 Linux 可执行文件；每个后端都必须证明自己保持了原程序的语义。",
  },
  {
    no: "04",
    tag: "最终产物",
    tone: "neutral",
    title: "x86-64 Linux 可执行文件",
    desc: "证明一直延伸到目标处理器上实际运行的字节。编译器本身直接从 AnTT 自举。",
  },
];

export interface Artifact {
  path: string;
  title: string;
  en: string;
  desc: string;
  tags: string[];
  href: string;
  linkLabel: string;
}

export const artifacts: Artifact[] = [
  {
    path: "rattle/",
    title: "Rattle 语言",
    en: "The Rattle language",
    desc: "语言本体：它的编译器、程序逻辑、标准库与示例。",
    tags: ["编译器", "程序逻辑", "标准库", "示例"],
    href: links.rattle,
    linkLabel: "浏览 rattle/",
  },
  {
    path: "antt/",
    title: "AnTT",
    en: "Dependent type theory & proof assistant",
    desc: "依值类型论与证明助手——契约与证明正是在其中书写的。",
    tags: ["依值类型论", "证明助手", "契约与证明"],
    href: links.antt,
    linkLabel: "浏览 antt/",
  },
  {
    path: "x86-model/",
    title: "x86 形式化模型",
    en: "Formal model of x86 & Linux",
    desc: "x86 处理器与 Linux 进程的形式化模型，同时提供 Lean 与 AnTT 两个版本。",
    tags: ["x86 处理器模型", "Linux 进程模型", "Lean & AnTT"],
    href: links.x86Model,
    linkLabel: "浏览 x86-model/",
  },
];

export interface DemoCard {
  kicker: string;
  metric: string;
  metricText?: boolean;
  title: string;
  desc: string;
  badges: { label: string; tone: "ok" | "warn" }[];
  href: string;
  linkLabel: string;
}

export interface DemoTab {
  id: string;
  label: string;
  count: number;
  cards: DemoCard[];
}

export const demoTabs: DemoTab[] = [
  {
    id: "rattle",
    label: "Rattle 语言",
    count: 3,
    cards: [
      {
        kicker: "EXPRC",
        metric: "expr → x86",
        metricText: true,
        title: "经过验证的编译器",
        desc: "从一门小型表达式语言编译到 x86 可执行文件。它的规约就是一个解释器，而定理只有一句话：当 Linux 加载并运行它生成的字节时，打印出的结果与解释器返回的一致。",
        badges: [{ label: "已验证", tone: "ok" }],
        href: links.exprc,
        linkLabel: "查看 exprc 示例",
      },
      {
        kicker: "ZLIB",
        metric: "≈1.5×",
        title: "经过验证的 zlib",
        desc: "解压整个文件的速度约为 libdeflate 的 1.5 倍——后者是我们初步基准中最快的未验证库。三个实现都满足同一份 500 行的规约，甚至连内联的 AVX-512 汇编也经过了证明。",
        badges: [
          { label: "已验证", tone: "ok" },
          { label: "初步基准", tone: "warn" },
        ],
        href: links.zlib,
        linkLabel: "查看 zlib 示例",
      },
      {
        kicker: "RAY TRACER",
        metric: "ℝ → 浮点 · SIMD",
        metricText: true,
        title: "经过验证的光线追踪器",
        desc: "从实数上的物理规律一路证明到浮点数、SIMD 与线程。其规约被证明收敛到渲染方程，而在数百万个形体的场景下，其性能可与业界光线追踪器竞争。",
        badges: [
          { label: "已验证", tone: "ok" },
          { label: "初步结果", tone: "warn" },
        ],
        href: links.rayTracer,
        linkLabel: "查看光线追踪器示例",
      },
    ],
  },
  {
    id: "antt",
    label: "AnTT 证明助手",
    count: 2,
    cards: [
      {
        kicker: "MATHLIB",
        metric: "230,000+",
        title: "几乎整个 Lean Mathlib",
        desc: "作为 AnTT 库：超过 230,000 条定理已经完成翻译并通过检查。",
        badges: [{ label: "已检查", tone: "ok" }],
        href: links.anttMathlib,
        linkLabel: "查看 Mathlib 库",
      },
      {
        kicker: "RIEMANN HYPOTHESIS",
        metric: "1.4 GB",
        title: "广义黎曼假设的 Lean 证明",
        desc: "基于 Levent Alpöge 与 Claude 完成的证明，被翻译成 1.4 GB 的 AnTT 证明项并通过检查。验证 Rattle 程序的同一个检查器，同样能扩展到研究级数学。",
        badges: [{ label: "尚未同行评审", tone: "warn" }],
        href: links.anttMathlib,
        linkLabel: "查看证明详情",
      },
    ],
  },
  {
    id: "x86",
    label: "x86 形式化模型",
    count: 3,
    cards: [
      {
        kicker: "LINUX BOOT",
        metric: "4 个处理器",
        metricText: true,
        title: "Linux 在模型上启动",
        desc: "从复位（reset）一路走到四个处理器上的 shell，它还能在虚拟机中再启动一个 Linux。模型可在 Lean 中执行，完整程度足以运行真实内核。",
        badges: [{ label: "可执行模型", tone: "ok" }],
        href: links.x86Examples,
        linkLabel: "查看 x86 示例",
      },
      {
        kicker: "USER SPACE",
        metric: "GCC · Python · Doom",
        metricText: true,
        title: "完整的用户态应用",
        desc: "GCC、Python、带 JIT 的 Java、nginx 与 Doom 都能运行。甚至 Lean 本身也能在模型上运行——它一边在模型上执行，一边检查着一条关于该模型的证明。",
        badges: [{ label: "真实内核与软件", tone: "ok" }],
        href: links.x86Examples,
        linkLabel: "查看示例应用",
      },
      {
        kicker: "VERIFIED COMPILER",
        metric: "Lean ⇄ Rattle",
        metricText: true,
        title: "Lean 版验证编译器",
        desc: "面向小型表达式语言的 Lean 验证编译器，与 Rattle 版本相互呼应，展示如何针对该模型证明程序。",
        badges: [{ label: "演示", tone: "ok" }],
        href: links.x86Demo,
        linkLabel: "查看 x86-demo",
      },
    ],
  },
];

export interface Step {
  no: string;
  icon: "terminal" | "book" | "spark" | "play";
  title: string;
  desc: string;
  links: { label: string; href: string }[];
}

export const steps: Step[] = [
  {
    no: "01",
    icon: "terminal",
    title: "编写 Rattle 程序",
    desc: "先构建编译器，再阅读语言指南，开始编写带 requires / ensures 契约的 Rattle 程序。",
    links: [
      { label: "从源码构建编译器", href: links.rattleBuild },
      { label: "阅读语言指南", href: links.rattleGuide },
    ],
  },
  {
    no: "02",
    icon: "book",
    title: "学习 AnTT",
    desc: "AnTT 是书写契约与证明的依值类型论与证明助手。从入门读本（primer）开始了解它。",
    links: [
      { label: "AnTT 入门读本", href: links.anttPrimer },
      { label: "AnTT 项目说明", href: links.antt },
    ],
  },
  {
    no: "03",
    icon: "spark",
    title: "与 AI 模型协作",
    desc: "把仓库提供的两个 skills 交给 AI 模型。它们遵循 Agent Skills 格式，可以直接复制到你所用的工具的 skills 目录中。",
    links: [{ label: "获取两个 Skills", href: links.skills }],
  },
  {
    no: "04",
    icon: "play",
    title: "在 x86 模型上运行二进制",
    desc: "按照构建说明构建 x86 处理器模型，然后运行演示应用，看看真实软件如何在形式化模型上跑起来。",
    links: [
      { label: "构建说明", href: links.x86Build },
      { label: "演示应用", href: links.x86Examples },
    ],
  },
];

export interface SecurityDoc {
  label: string;
  sub: string;
  href: string;
}

export const securityDocs: SecurityDoc[] = [
  { label: "威胁模型", sub: "rattle/docs/THREAT_MODEL.md", href: links.threatModel },
  { label: "AnTT 的可信基", sub: "antt/README.md#trusted-base", href: links.anttTrustedBase },
  { label: "机器的假设（摘要）", sub: "THREAT_MODEL.md#the-machine", href: links.threatMachine },
  { label: "Linux 的完整假设列表", sub: "x86-user/docs/CLAIM.md", href: links.claimLinux },
  { label: "处理器的完整假设列表", sub: "x86/docs/CLAIM.md", href: links.claimProcessor },
];

export interface SecurityItem {
  title: string;
  desc: string;
}

export const securityItems: SecurityItem[] = [
  {
    title: "已知漏洞，而且可能还有更多",
    desc: "AnTT 与 Rattle 都存在已知漏洞，而且可能还有更多。请勿将二者用于生产场景。",
  },
  {
    title: "自举链条：定理不会严格传递",
    desc: "Rattle 工具链的自举依赖目前尚未验证的 AnTT，而 AnTT 又使用 Rust 工具链。由于 <code>rattle</code> 可执行文件静态链接了 AnTT 与 musl，关于 Rattle 编译器的定理并不会严格传递到该可执行文件本身。",
  },
  {
    title: "证明止步于模型，而非真实机器",
    desc: "证明的终点是一个 x86 与 Linux 的模型——它与真实系统是否一致，只经过测试而没有证明。模型对运行环境作了假设，且没有任何运行时检查：例如它假设处理器与内核没有缺陷、没有附加调试器，也没有任何人（包括程序自身）通过 <code>/proc</code> 写入其内存。",
  },
  {
    title: "恶意构建文件与伪造缓存",
    desc: "一次检查无法防御恶意的构建文件或伪造的缓存。请勿与你不信任的人或任务共享 AnTT 或 Bazel 的缓存。",
  },
  {
    title: "无证明的程序没有任何保证",
    desc: "对于未附带证明而构建的程序，Rattle 不做任何保证。",
  },
  {
    title: "tools 与 tests 目录下的脚本",
    desc: "<code>tools</code> 与 <code>tests</code> 目录中的脚本仅适用于受信任的输入。",
  },
];

export interface Question {
  id: string;
  title: string;
  body: string;
}

export const questions: Question[] = [
  {
    id: "effects",
    title: "效应系统（Effects）",
    body: "契约可以说明函数会发起哪些系统调用，以及它是否可能 panic 或无法终止，但每种陈述各有各的机制。能否在表层语言中用一个效应系统把它们统一起来？",
  },
  {
    id: "legibility",
    title: "契约的可读性（Contract legibility）",
    body: "如何让不熟悉 AnTT 的人类读者也能读懂契约？又该如何为采纳形式化方法设计出「成功陷阱」（pit of success）？",
  },
  {
    id: "abort-freedom",
    title: "证明栈与堆溢出下的无中止性",
    body: "Rattle 的语义对栈溢出与堆溢出进行了建模，但目前还没有提供排除它们的机制。契约中的资源界限应当如何表示，并传递给优化后端？",
  },
  {
    id: "liveness",
    title: "证明活性与常数时间",
    body: "我们可以证明终止性，但还无法证明活性（liveness），也无法证明围绕时序或侧信道的安全属性。",
  },
  {
    id: "ffi",
    title: "证明 FFI",
    body: "对 C 的调用会把其声明的契约当作公理，没有任何定理覆盖最终生成的可执行文件。是否有办法轻松地跨语言组合定理？",
  },
  {
    id: "kernel",
    title: "面向内核开发的 Rattle",
    body: "Rattle 非常适合高保证（high assurance）的内核开发，但还需要 freestanding 目标、硬件模型，以及不遵循调用约定的汇编桩（assembly stubs）。",
  },
  {
    id: "targets",
    title: "更多目标平台",
    body: "如何跨多种目标架构与操作系统证明库 crate？目前我们只支持没有 glibc 的 x86-64 Linux。",
  },
  {
    id: "scaling",
    title: "扩展验证规模",
    body: "Rattle 目前验证的是单个用户态 Linux 进程。如何将其扩展到大型分布式系统的定理？",
  },
  {
    id: "adoption",
    title: "渐进式采纳",
    body: "如何让 Rattle 能容易地在现有 Rust crate 依赖图中渐进式采用，也能从 JavaScript、JVM、.NET 等其他语言生态引入？",
  },
  {
    id: "toolchain",
    title: "工具链与包管理",
    body: "Rattle 目前假定采用由 Bazel 驱动的 monorepo 式布局，并且不提供任何包注册表（package registry）。",
  },
];

export interface Acknowledgment {
  en: string;
  title: string;
  desc: string;
}

export const acknowledgments: Acknowledgment[] = [
  {
    en: "Rust",
    title: "Rust",
    desc: "Rattle 的语法、类型系统、MIR 与标准库都沿袭 Rust，借用检查器遵循 Polonius。关于 pinning 的设计来自 withoutboats 的文章，尤其是《Pinned Places》（withoutboats, 2024）。",
  },
  {
    en: "RustBelt & successors",
    title: "RustBelt 及其后继",
    desc: "程序逻辑建立在 Iris（Jung et al., JFP 2018）、RustBelt（Jung et al., POPL 2018）、RustBelt Meets Relaxed Memory（Dang et al., POPL 2020）、RustHornBelt（Matsushita et al., PLDI 2022）、RefinedRust（Gäher et al., PLDI 2024）及其后续工作（Gäher et al., OOPSLA 2026），以及 Nola（Matsushita et al., PLDI 2025）之上。",
  },
  {
    en: "Semantics",
    title: "语义",
    desc: "MIR 的语义借鉴了 MiniRust、Miri（Jung et al., POPL 2026）、Interaction Trees（Xia et al., POPL 2020）、Choice Trees（Chappe et al., POPL 2023）与 VIP（Lepigre et al., POPL 2022）。",
  },
  {
    en: "Termination & deadlock freedom",
    title: "终止与无死锁",
    desc: "我们遵循 Deadlock-Free Channels and Locks（Leino et al., ESOP 2010）、Modular Termination Verification（Jacobs et al., ECOOP 2015）与 Ghost Signals（Reinhard et al., CAV 2021）。",
  },
  {
    en: "Verified compilation",
    title: "经过验证的编译",
    desc: "后端的证明遵循 CompCert（Leroy, CACM 2009）与 Concurrent CompCert（Cuellar et al., Princeton TR 2020），以及 Sequential Reasoning for Optimizing Compilers under Weak Memory Concurrency（Cho et al., PLDI 2022）。",
  },
  {
    en: "Compilers & runtimes",
    title: "编译器与运行时",
    desc: "泛型方案取自 Swift，许多优化取自 LLVM，编译器的面向数据设计取自 Zig，分配器的设计取自 Mimalloc（Leijen et al., APLAS 2019）。",
  },
  {
    en: "Type theory",
    title: "类型论",
    desc: "AnTT 实现了笛卡尔立方类型论（Cartesian cubical type theory，Angiuli et al., MSCS 2021）与高阶归纳类型（Cavallo et al., POPL 2019）。它借鉴了 cooltt、redtt、Agda，以及 András Kovács 的 cctt 与 smalltt；其库遵循 Lean 与 Mathlib。",
  },
  {
    en: "Processor & memory modeling",
    title: "处理器与内存建模",
    desc: "我们实现了一套标准的非确定性操作语义来描述 x86 处理器。指令语义基于 Intel 与 AMD 手册，并结合对观测实验数据的合成，类似 Stratified Synthesis（Heule et al., PLDI 2016）。内存模型采用 x86-TSO（Sewell et al., CACM 2010）。",
  },
];
