# Rattle

研究预览版。本项目不再维护，也不接受贡献。

> [!WARNING]
> Rattle 尚未经过安全审计，因此不应用于部署，也不应用于验证不受信任或恶意的代码。

Rattle 是一门类 Rust 的依值类型语言，目标如下：

- **正确性**：Rattle 支持对通用程序进行端到端验证，一直下探到目标处理器上运行的可执行文件字节。它默认提供内存安全，并可扩展到大型系统的函数正确性证明，同时清晰地陈述其对运行环境所作的假设。
- **快速编译**：Rattle 的目标是让调试构建比 Rust 快 10 倍，并实现快速增量构建——在增量模式下，从一次编辑到产出二进制文件耗时不到 100 毫秒。
- **快速二进制**：Rattle 具有与 Rust 相当的表达力，适合底层系统编程——从操作系统内核与驱动，到语言运行时，再到分布式系统。它拥有一个完全经过验证、自托管的 O3 后端，可与 LLVM O3 竞争。

我们构建 Rattle，是为了以相对较小的可信代码库，开发兼具高性能与强正确性保证的通用程序。Rattle 的设计旨在扩展到大型代码库，并随模型智能的不断提升而演进——更聪明的模型能够协助将日益复杂的实现中的证明逐步机械化。我们相信，当 LLM 编写大部分代码时，程序的形式化验证是使软件得以正确、安全开发的一项关键技术。

本仓库包含以下几个主要产物：

| 文件夹                                                                             | 内容                                                            |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [`rattle/`](https://github.com/anthropics/rattle/blob/main/rattle/README.md)       | Rattle 语言：其编译器、程序逻辑、标准库与示例                   |
| [`antt/`](https://github.com/anthropics/rattle/blob/main/antt/README.md)           | AnTT，用于书写契约与证明的依值类型论与证明助手                  |
| [`x86-model/`](https://github.com/anthropics/rattle/blob/main/x86-model/README.md) | x86 处理器与 Linux 进程的形式化模型，同时提供 Lean 与 AnTT 版本 |

## 概览

Rattle 函数使用 `requires` 与 `ensures` 契约进行标注，这些契约以 AnTT 表达。例如，下面这个 [`Vec`](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/vec/vec/src/lib.rt) 的访问器就没有边界检查，因为每一位调用者都证明了索引处于界内。

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

Rattle 为其 MIR（编译器的中间表示）定义了完整的形式语义，函数的契约会被提升为关于其 MIR 的证明义务。随后，编译器通过经过验证的后端把 MIR 降级为 x86 Linux 可执行文件，每个后端都必须证明自己保持了原程序的语义。由于表层语言目前尚未定义语义，前端将 Rattle 源码编译到 MIR 的过程是可信的。

编译器本身[直接从 AnTT 自举](https://github.com/anthropics/rattle/blob/main/rattle/README.md#bootstrapping)。更多细节请参阅[威胁模型](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)。

## 演示

### Rattle

- [一个经过验证的编译器](https://github.com/anthropics/rattle/blob/main/rattle/examples/exprc/README.md)：将一门小型表达式语言编译为 x86 可执行文件。它的规约就是一个解释器，而它的定理只有一句话：当 Linux 加载并运行它生成的字节时，这些字节打印出的内容与解释器返回的结果一致。
- [一个经过验证的 zlib](https://github.com/anthropics/rattle/blob/main/rattle/examples/zlib/README.md)：解压整个文件的速度约为 libdeflate 的 1.5 倍，后者是我们初步基准测试中最快的未经验证的库。三种实现都满足同一份 500 行的规约，甚至连内联的 AVX-512 汇编也经过了证明。
- [一个经过验证的光线追踪器](https://github.com/anthropics/rattle/blob/main/rattle/examples/ray_tracer/README.md)：从实数上的物理规律一路证明到浮点数、SIMD 与线程。其规约被证明收敛于渲染方程，并且在包含数百万个形状的场景下，其实现可与业界的光线追踪器竞争（初步结果）。

### AnTT

- [几乎全部 Lean Mathlib](https://github.com/anthropics/rattle/blob/main/antt/mathlib/README.md)，以 AnTT 库的形式提供：超过 230,000 条定理已完成翻译并通过检查。
- [广义黎曼假设的一个现有 Lean 证明](https://github.com/anthropics/rattle/blob/main/antt/mathlib/README.md)：基于 Levent Alpöge 与 Claude 合作完成的证明，被翻译成 1.4 GB 的 AnTT 证明项并通过检查。用来验证你的 Rattle 程序的同一个检查器，同样能够扩展到研究级数学。请注意，该证明尚未经过同行评审。

### x86 处理器的形式化模型

- [Linux 可在该模型上启动](https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/README.md)：从复位开始，直至在四个处理器上启动一个 shell。它还能在虚拟机中启动第二个 Linux。该模型是可执行的（使用 Lean），并且足够完整，能够运行真实的内核。
- [完整的用户态应用程序](https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/README.md)，例如 GCC、Python、带 JIT 的 Java、nginx 与 Doom 都能运行。甚至 Lean 本身也能在该模型上运行——它在模型上运行的同时，检查着关于该模型的一个证明。
- [一个用 Lean 编写的、针对小型表达式语言的经过验证的编译器](https://github.com/anthropics/rattle/blob/main/x86-model/x86-demo/README.md)，它是 Rattle 版本的对偶，展示了如何针对该模型证明程序。

## 快速开始

- 若要编写 Rattle 程序，请[构建编译器](https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-from-source)并阅读[指南](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)。
- 若要学习 AnTT，请阅读[入门读本](https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md)。
- 若要配合 AI 模型工作，请把[这两个技能](https://github.com/anthropics/rattle/tree/main/skills)交给它。它们遵循 Agent Skills 格式，因此你可以将它们复制到你所用工具的 skills 文件夹中。
- 若要在 x86 处理器模型上运行二进制文件，请按照[其构建说明](https://github.com/anthropics/rattle/blob/main/x86-model/README.md#building)操作，并查看[演示应用](https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/README.md)。

## 安全性考量

[威胁模型](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)列举了可信基，并列出了已知漏洞。[AnTT 的 README](https://github.com/anthropics/rattle/blob/main/antt/README.md#trusted-base)描述了证明检查器的可信基。

- AnTT 与 Rattle 都存在已知漏洞，而且可能还有更多。请勿将二者用于生产用途。
- Rattle 工具链的自举依赖于目前尚未验证的 AnTT，而 AnTT 又使用了 Rust 工具链。由于 `rattle` 可执行文件静态链接了 AnTT 与 musl，关于 Rattle 编译器的定理并不严格适用于该可执行文件本身。
- 我们的证明终止于 x86 与 Linux 的模型，它们与真实系统是否吻合是经过测试的，而不是经过证明的。该模型对其运行环境作出了假设，而运行时没有任何机制检查这些假设。例如，它假设处理器与内核没有缺陷、没有附加调试器，并且没有任何主体（包括程序自身）通过 `/proc` 写入其内存。请参阅[威胁模型摘要](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md#the-machine)，以及 [Linux](https://github.com/anthropics/rattle/blob/main/x86-model/x86-user/docs/CLAIM.md) 与[处理器](https://github.com/anthropics/rattle/blob/main/x86-model/x86/docs/CLAIM.md)的完整假设列表。
- 一次检查并不能防御恶意的构建文件或伪造的缓存。请不要与你所不信任的人或任务共享 AnTT 或 Bazel 的缓存。
- 对于未经证明而构建的程序，Rattle 不作任何保证。
- `tools` 与 `tests` 文件夹下的脚本仅适用于可信输入。

## 开放问题

- **效应（Effects）**：契约可以说明一个函数发起了哪些系统调用，以及它是否可能 panic 或无法终止，但每种陈述都有各自的机制。我们能否在表层语言中用一个效应系统将它们统一起来？
- **契约的可读性（Contract legibility）**：如何让不熟悉 AnTT 的人类读者也能读懂契约？又该如何为采纳形式化方法设计出“成功之坑”（pit of success）？
- **证明栈溢出与堆溢出下的无异常中止**：Rattle 的语义对栈溢出与堆溢出进行了建模，但目前并未提供排除它们的机制。资源界限在契约中应当如何表述，又该如何传递给优化后端？
- **活性与常数时间的证明**：我们能够证明终止性，但还无法证明活性，也无法证明与计时或侧信道相关的安全性质。
- **FFI 的证明**：对 C 的调用将其声明的契约作为公理，没有任何定理覆盖由此产生的可执行文件。是否存在一种简便的方法，可以跨语言组合定理？
- **面向内核开发的 Rattle**：Rattle 非常适合高保障要求的内核开发，但还需要独立（freestanding）目标、硬件模型，以及不符合调用约定的汇编桩（assembly stubs）。
- **更多目标平台**：库 crate 应如何跨多种目标架构与操作系统进行证明？目前我们仅支持不带 glibc 的 x86-64 Linux。
- **验证的可扩展性**：Rattle 目前验证的是单个用户态 Linux 进程。它如何才能扩展到大型分布式系统的定理？
- **渐进式采纳**：如何让 Rattle 便于渐进式地引入现有的 Rust crate 依赖图，以及来自其他语言生态（如 JavaScript、JVM 与 .NET）的项目？
- **工具链与包管理**：Rattle 目前假定采用由 Bazel 驱动的类 monorepo 结构，并且不提供任何包注册表。

## 致谢

Rattle 建立在编程语言社区数十年工作的基础之上。我们最需要感谢的是：

- **Rust**：Rattle 的语法、类型系统、MIR 与标准库都遵循 Rust，我们的借用检查器遵循 Polonius。我们为 pinning 所做的设计来自 withoutboats 的文章，尤其是 Pinned Places（withoutboats, 2024）。
- **RustBelt 及其后继工作**：我们的程序逻辑建立在 Iris（Jung et al., JFP 2018）、RustBelt（Jung et al., POPL 2018）、RustBelt Meets Relaxed Memory（Dang et al., POPL 2020）、RustHornBelt（Matsushita et al., PLDI 2022）、RefinedRust（Gäher et al., PLDI 2024）及其后续工作（Gäher et al., OOPSLA 2026），以及 Nola（Matsushita et al., PLDI 2025）之上。
- **语义**：MIR 的语义借鉴了 MiniRust、Miri（Jung et al., POPL 2026）、Interaction Trees（Xia et al., POPL 2020）、Choice Trees（Chappe et al., POPL 2023）以及 VIP（Lepigre et al., POPL 2022）。
- **终止与无死锁**：我们遵循 Deadlock-Free Channels and Locks（Leino et al., ESOP 2010）、Modular Termination Verification（Jacobs et al., ECOOP 2015）以及 Ghost Signals（Reinhard et al., CAV 2021）。
- **经过验证的编译**：我们后端的证明遵循 CompCert（Leroy, CACM 2009）与 Concurrent CompCert（Cuellar et al., Princeton TR 2020）的论文，以及 Sequential Reasoning for Optimizing Compilers under Weak Memory Concurrency（Cho et al., PLDI 2022）。
- **编译器与运行时**：我们的泛型方案取自 Swift，许多优化取自 LLVM，编译器的面向数据设计取自 Zig，分配器的设计则取自 Mimalloc（Leijen et al., APLAS 2019）。
- **类型论**：AnTT 实现了带高阶归纳类型（Cavallo et al., POPL 2019）的笛卡尔立方类型论（Cartesian cubical type theory，Angiuli et al., MSCS 2021）。它借鉴了 cooltt、redtt、Agda，以及 András Kovács 的 cctt 与 smalltt；其库遵循 Lean 与 Mathlib。
- **处理器与内存建模**：我们实现了一套标准的非确定性操作语义来描述 x86 处理器。指令语义以 Intel 与 AMD 手册为基础，并结合了对观测实验数据的综合，类似于 Stratified Synthesis（Heule et al., PLDI 2016）。我们实现了 x86-TSO 内存模型（Sewell et al., CACM 2010）。

完整列表请参阅 [Rattle 的相关工作](https://github.com/anthropics/rattle/blob/main/rattle/RELATED_WORK.md)、[AnTT 的文献来源](https://github.com/anthropics/rattle/blob/main/antt/docs/sources.md)与 [NOTICE](https://github.com/anthropics/rattle/blob/main/NOTICE)。

## 许可证

Copyright 2026 Anthropic PBC

除某个文件夹的 `NOTICE` 或许可证文件另有说明外，代码采用 [Apache License 2.0](https://github.com/anthropics/rattle/blob/main/LICENSE) 许可。[`NOTICE`](https://github.com/anthropics/rattle/blob/main/NOTICE) 列出了他人工作的声明。
