import { vecAtLines, vecAtSource } from "./code";
import {
  acknowledgments,
  annotations,
  artifacts,
  demoTabs,
  goals,
  links,
  navItems,
  pipelineSteps,
  questions,
  securityDocs,
  securityItems,
  stats,
  steps,
  type Goal,
  type Stat,
} from "./data";
import { icons, logoMark, type IconName } from "./icons";
import { escapeHtml } from "./utils";

/** External link. */
function extLink(href: string, label: string, cls = "tlink"): string {
  return `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function sectionHead(
  no: string,
  eyebrow: string,
  titleId: string,
  title: string,
  lead: string,
): string {
  return `<header class="sec-head reveal">
    <p class="sec-eyebrow"><span class="sec-no">${no}</span><span class="sec-line" aria-hidden="true"></span><span>${eyebrow}</span></p>
    <h2 class="sec-title" id="${titleId}">${title}</h2>
    <p class="sec-lead">${lead}</p>
  </header>`;
}

function icon(name: IconName): string {
  return icons[name];
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function renderHeader(): string {
  const navLinks = navItems
    .map(
      (item, i) => `<li>
        <a class="nav-link" href="#${item.id}" data-nav="${item.id}">
          <span>${item.label}</span>
          <span class="nav-idx" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        </a>
      </li>`,
    )
    .join("");

  return `<div class="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar"></span></div>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a class="brand" href="#top" aria-label="Rattle，回到顶部">
        <span class="brand-mark">${logoMark}</span>
        <span class="brand-word">Rattle<span class="brand-dot">.</span></span>
      </a>
      <nav class="nav" id="primary-nav" aria-label="主导航">
        <ul class="nav-list">${navLinks}</ul>
        <div class="nav-drawer-foot">
          <p>类 Rust 的依值类型语言</p>
          ${extLink(links.readme, "阅读官方 README")}
        </div>
      </nav>
      <div class="header-actions">
        <a class="nav-github" href="${links.repo}" target="_blank" rel="noopener noreferrer" aria-label="在 GitHub 上查看 Rattle（在新标签页打开）">${icons.github}<span>GitHub</span></a>
        <button class="nav-toggle" type="button" aria-label="打开菜单" aria-expanded="false" aria-controls="primary-nav">
          <span class="nt-bar"></span><span class="nt-bar"></span><span class="nt-bar"></span>
        </button>
      </div>
    </div>
  </header>`;
}

/* ------------------------------------------------------------------ */
/* Code window                                                         */
/* ------------------------------------------------------------------ */

interface CodeWindowOptions {
  /** Which chrome to render: hero shows a proof badge, overview shows a copy button. */
  variant: "hero" | "overview";
}

function renderCodeWindow({ variant }: CodeWindowOptions): string {
  const rows = vecAtLines
    .map(
      (line, i) =>
        `<span class="cl${line.contract ? " is-contract" : ""}"><span class="cl-ln" aria-hidden="true">${i + 1}</span><span class="cl-tx">${line.html}</span></span>`,
    )
    .join("");

  const badge =
    variant === "hero"
      ? `<span class="cw-badge">${icons.checkCircle}<span>已通过检查</span></span>`
      : `<button class="cw-copy" type="button" data-copy-target="vec-at-source" aria-label="复制示例代码"><span class="cw-copy-icon">${icons.copy}</span><span class="cw-copy-label">复制</span></button>`;

  const foot =
    variant === "hero"
      ? `<div class="cw-foot"><span class="cw-foot-tag">${icons.shield}<span>契约语言：AnTT</span></span><a href="${links.vecSource}" target="_blank" rel="noopener noreferrer">查看完整源码</a></div>`
      : `<div class="cw-foot"><span class="cw-foot-tag">${icons.file}<span>vec/src/lib.rt</span></span><a href="${links.vecSource}" target="_blank" rel="noopener noreferrer">在 GitHub 查看</a></div>`;

  const hiddenSource =
    variant === "overview" ? `<pre id="vec-at-source" hidden>${escapeHtml(vecAtSource)}</pre>` : "";

  return `<div class="code-window">
    <div class="cw-bar">
      <span class="cw-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="cw-path">rattle / … / vec / src / lib.rt</span>
      ${badge}
    </div>
    <pre class="cw-code" aria-label="Rattle 代码示例：Vec 的 at 方法">${rows}</pre>
    ${foot}
    ${hiddenSource}
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function renderStat(stat: Stat): string {
  const formatted =
    stat.decimals > 0 ? stat.value.toFixed(stat.decimals) : stat.value.toLocaleString("en-US");
  return `<div class="stat">
    <p class="stat-num-row">
      ${stat.prefix ? `<span class="stat-prefix">${stat.prefix}</span>` : ""}<span class="stat-num" data-count="${stat.value}" data-decimals="${stat.decimals}">${formatted}</span><span class="stat-suffix">${stat.suffix}</span>
    </p>
    <p class="stat-label">${stat.label}</p>
    <p class="stat-note">${stat.note}</p>
  </div>`;
}

function renderHero(): string {
  return `<section class="hero" id="top" aria-labelledby="hero-title">
    <div class="hero-bg" aria-hidden="true">
      <div class="hero-grid"></div>
      <div class="hero-glow"></div>
    </div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="hero-eyebrow reveal">
          <span class="pill pill--rust"><span class="pulse-dot" aria-hidden="true"></span>研究预览 · Research Preview</span>
          <span class="hero-eyebrow-text">Anthropic PBC · 2026</span>
        </p>
        <h1 class="hero-title reveal" id="hero-title" style="--reveal-delay:.06s">
          <span class="hero-word">Rattle<span class="accent-dot">.</span></span>
        </h1>
        <p class="hero-sub reveal" style="--reveal-delay:.12s">类 Rust 的<em>依值类型</em>语言</p>
        <p class="hero-lead reveal" style="--reveal-delay:.18s">对通用程序进行<strong>端到端</strong>的形式化验证——从源代码，一直到目标处理器上运行的可执行文件字节。默认内存安全，可扩展至大型系统的函数正确性证明，并明确陈述它对运行环境的假设。</p>
        <div class="hero-cta reveal" style="--reveal-delay:.24s">
          <a class="btn btn-primary" href="#start"><span>快速开始</span></a>
          <a class="btn btn-ghost" href="${links.repo}" target="_blank" rel="noopener noreferrer">${icons.github}<span>在 GitHub 上查看</span></a>
        </div>
        <ul class="hero-meta reveal" style="--reveal-delay:.3s">
          <li>Apache-2.0 许可</li>
          <li>x86-64 Linux · 无 glibc</li>
          <li>自托管验证编译器</li>
        </ul>
      </div>
      <div class="hero-visual reveal" style="--reveal-delay:.14s">
        ${renderCodeWindow({ variant: "hero" })}
        <div class="float-card float-proof">
          <span class="fc-icon">${icons.checkCircle}</span>
          <div>
            <p class="fc-title">契约已证明</p>
            <p class="fc-sub">requires ✓ · ensures ✓</p>
          </div>
        </div>
        <div class="float-card float-check">
          <span class="fc-zero">0</span>
          <div>
            <p class="fc-title">次边界检查</p>
            <p class="fc-sub">索引越界由调用方证明</p>
          </div>
        </div>
      </div>
    </div>
    <div class="container hero-stats-wrap">
      <div class="hero-stats reveal">${stats.map(renderStat).join("")}</div>
      <p class="stats-footnote reveal">数据摘自官方 README：标注「设计目标」者为团队的工程目标，标注「初步」者为初步结果，并非最终结论。</p>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* Notice band                                                         */
/* ------------------------------------------------------------------ */

function renderNoticeBand(): string {
  return `<section class="notice-band" aria-label="使用须知">
    <div class="container notice-inner">
      <span class="notice-tag">${icons.warning}<span>使用须知</span></span>
      <ul class="notice-list">
        <li><strong>尚未经过安全审计</strong>Rattle 不应用于部署或验证不受信任或恶意的代码。</li>
        <li><strong>研究预览版</strong>暂不维护，也不接受外部贡献。</li>
      </ul>
      <a class="notice-link" href="#security"><span>安全性考量</span></a>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 01 · Goals                                                          */
/* ------------------------------------------------------------------ */

function renderGoal(goal: Goal, index: number): string {
  return `<article class="goal-card spot reveal" style="--reveal-delay:${index * 0.08}s">
    <span class="goal-no" aria-hidden="true">${goal.no}</span>
    <span class="goal-icon goal-icon--${goal.icon}">${icon(goal.icon)}</span>
    <p class="goal-en">${goal.en}</p>
    <h3 class="goal-title">${goal.title}</h3>
    <p class="goal-desc">${goal.desc}</p>
    <div class="goal-meta">${goal.chips.map((chip) => `<span class="chip">${chip}</span>`).join("")}</div>
  </article>`;
}

function renderGoals(): string {
  return `<section class="section goals" id="goals" aria-labelledby="goals-title">
    <div class="container">
      ${sectionHead(
        "01",
        "设计目标",
        "goals-title",
        "为可信软件而生的三个目标",
        "Rattle 的目标，是在保持类 Rust 表达力的同时，把正确性证明、编译速度与运行性能一起带入底层系统编程。",
      )}
      <div class="goals-grid">${goals.map(renderGoal).join("")}</div>
      <div class="vision reveal">
        <div class="vision-main">
          <p class="vision-eyebrow"><span class="sec-line" aria-hidden="true"></span>为什么构建 Rattle</p>
          <p class="vision-quote">当 LLM 编写大部分代码时，程序的形式化验证是使软件保持正确与安全的关键技术。</p>
        </div>
        <div class="vision-body">
          <p>我们构建 Rattle，是为了以相对较小的可信代码库，开发兼具高性能与强正确性保证的通用程序。Rattle 的设计旨在随代码库规模与模型智能一同扩展——更聪明的模型可以协助把日益复杂的实现中的证明逐步机械化。</p>
          <p class="vision-tags"><span>小而可信的代码库</span><span>可扩展至大型代码库</span><span>面向模型辅助证明</span></p>
        </div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 02 · Overview                                                       */
/* ------------------------------------------------------------------ */

function renderOverview(): string {
  const annoItems = annotations
    .map(
      (a, i) => `<div class="anno reveal" style="--reveal-delay:${i * 0.07}s">
        <span class="anno-no" aria-hidden="true">${a.no}</span>
        <div>
          <h3 class="anno-title">${a.code ? `<code>${a.code}</code>` : ""}<span>${a.title}</span></h3>
          <p>${a.body}</p>
        </div>
      </div>`,
    )
    .join("");

  const pipeItems = pipelineSteps
    .map(
      (s) => `<li class="pipe-step${s.core ? " pipe-step--core" : ""}">
        <div class="pipe-top">
          <span class="pipe-no">${s.no}</span>
          <span class="pipe-tag pipe-tag--${s.tone}">${s.tag}</span>
        </div>
        <h4 class="pipe-title">${s.title}</h4>
        <p class="pipe-desc">${s.desc}</p>
      </li>`,
    )
    .join("");

  return `<section class="section overview" id="overview" aria-labelledby="overview-title">
    <div class="container">
      ${sectionHead(
        "02",
        "语言概览",
        "overview-title",
        "契约写在函数上，证明覆盖到机器码",
        "Rattle 函数使用 <code>requires</code> 与 <code>ensures</code> 契约进行标注，契约本身以 AnTT 书写。下面这个 <code>Vec</code> 的访问器，就是最好的例子。",
      )}
      <div class="overview-grid">
        <div class="overview-code reveal">${renderCodeWindow({ variant: "overview" })}</div>
        <div class="anno-col">
          ${annoItems}
          <blockquote class="pull-quote reveal">
            <p>“这个 Vec 的访问器没有任何边界检查——因为每一位调用者都证明了索引处于界内。”</p>
            <footer>—— 官方 README · Overview</footer>
          </blockquote>
        </div>
      </div>
      <div class="pipeline-block reveal">
        <div class="pipeline-head">
          <div>
            <p class="kicker">证明链 · PROOF PIPELINE</p>
            <h3 class="sub-title">从 Rattle 源码到机器码</h3>
          </div>
          <p class="sub-lead">Rattle 的语义与证明如何在编译器的各层之间衔接——以及信任究竟落在哪里。</p>
        </div>
        <ol class="pipeline">${pipeItems}</ol>
        <div class="pipeline-foot">
          ${extLink(links.rattleBootstrap, "了解编译器如何从 AnTT 自举")}
          ${extLink(links.threatModel, "阅读威胁模型")}
        </div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 03 · Artifacts                                                      */
/* ------------------------------------------------------------------ */

function renderArtifacts(): string {
  const cards = artifacts
    .map(
      (
        a,
        i,
      ) => `<a class="artifact spot reveal" style="--reveal-delay:${i * 0.08}s" href="${a.href}" target="_blank" rel="noopener noreferrer">
        <div class="artifact-top">
          <span class="artifact-path">${icons.folder}<span>${a.path}</span></span>
        </div>
        <h3 class="artifact-title">${a.title}</h3>
        <p class="artifact-en">${a.en}</p>
        <p class="artifact-desc">${a.desc}</p>
        <div class="artifact-tags">${a.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <span class="artifact-link">${a.linkLabel}</span>
      </a>`,
    )
    .join("");

  return `<section class="section artifacts" id="artifacts" aria-labelledby="artifacts-title">
    <div class="container">
      ${sectionHead(
        "03",
        "仓库组成",
        "artifacts-title",
        "三个核心构件",
        "官方仓库包含三个主要部分：从语言本身，到书写契约与证明的证明助手，再到处理器与操作系统的形式化模型。",
      )}
      <div class="artifacts-grid">${cards}</div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 04 · Demos                                                          */
/* ------------------------------------------------------------------ */

function renderDemos(): string {
  const tabs = demoTabs
    .map(
      (
        t,
        i,
      ) => `<button class="tab" role="tab" type="button" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span>${t.label}</span><span class="tab-count">${t.count}</span>
      </button>`,
    )
    .join("");

  const panels = demoTabs
    .map(
      (
        t,
        i,
      ) => `<div class="demo-panel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}" tabindex="0"${i === 0 ? "" : " hidden"}>
        ${t.cards
          .map(
            (c) => `<article class="demo-card spot reveal">
              <p class="demo-kicker">${c.kicker}</p>
              <p class="demo-metric${c.metricText ? " demo-metric--text" : ""}">${c.metric}</p>
              <h3 class="demo-title">${c.title}</h3>
              <p class="demo-desc">${c.desc}</p>
              <div class="demo-foot">
                <div class="demo-badges">${c.badges.map((b) => `<span class="badge badge--${b.tone}">${b.label}</span>`).join("")}</div>
                ${extLink(c.href, c.linkLabel, "tlink tlink--light")}
              </div>
            </article>`,
          )
          .join("")}
      </div>`,
    )
    .join("");

  return `<section class="section demos" id="demos" aria-labelledby="demos-title">
    <div class="container">
      ${sectionHead(
        "04",
        "演示与成果",
        "demos-title",
        "从编译器到数学，再到整颗处理器",
        "三组演示，分别展示 Rattle、AnTT 与 x86 形式化模型已经做到的事情。",
      )}
      <div class="tabs" role="tablist" aria-label="演示分类">${tabs}</div>
      ${panels}
      <p class="demo-note">以上内容与数据均摘自官方 README；标注「初步」「尚未同行评审」者，请留意其成熟度。</p>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 05 · Getting started                                                */
/* ------------------------------------------------------------------ */

function renderStart(): string {
  const cards = steps
    .map(
      (s, i) => `<article class="step-card spot reveal" style="--reveal-delay:${(i % 2) * 0.07}s">
        <div class="step-rail">
          <span class="step-no">STEP ${s.no}</span>
          <span class="step-icon">${icon(s.icon)}</span>
        </div>
        <div class="step-body">
          <h3 class="step-title">${s.title}</h3>
          <p class="step-desc">${s.desc}</p>
          <div class="step-links">${s.links.map((l) => extLink(l.href, l.label)).join("")}</div>
        </div>
      </article>`,
    )
    .join("");

  return `<section class="section start" id="start" aria-labelledby="start-title">
    <div class="container">
      ${sectionHead(
        "05",
        "快速开始",
        "start-title",
        "四条路径，开始上手",
        "无论你想编写 Rattle 程序、学习 AnTT，还是让 AI 模型协助证明，都可以从下面四条路径出发。",
      )}
      <div class="steps-grid">${cards}</div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 06 · Security                                                       */
/* ------------------------------------------------------------------ */

function renderSecurity(): string {
  const docRows = securityDocs
    .map(
      (d) => `<li>
        <a class="doc-link" href="${d.href}" target="_blank" rel="noopener noreferrer">
          <span class="doc-link-icon">${icons.file}</span>
          <span class="doc-link-text"><strong>${d.label}</strong><small>${d.sub}</small></span>
        </a>
      </li>`,
    )
    .join("");

  const items = securityItems
    .map(
      (it, i) => `<li class="sec-item">
        <span class="sec-item-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <div>
          <h4>${it.title}</h4>
          <p>${it.desc}</p>
        </div>
      </li>`,
    )
    .join("");

  return `<section class="section security" id="security" aria-labelledby="security-title">
    <div class="container">
      ${sectionHead(
        "06",
        "安全性考量",
        "security-title",
        "明确的信任边界",
        "Rattle 清楚地陈述它的假设。威胁模型列举了可信基并列出已知漏洞；AnTT 的 README 描述了证明检查器的可信基。",
      )}
      <div class="security-panel reveal">
        <aside class="security-intro">
          <p class="security-flag">${icons.warning}<span>请先阅读</span></p>
          <h3>请勿用于生产环境</h3>
          <p class="security-text">AnTT 与 Rattle 都仍有已知漏洞，而且可能还有更多。在用于任何严肃场景之前，请先读完下列文档与限制。</p>
          <ul class="doc-links">${docRows}</ul>
        </aside>
        <ul class="security-list">${items}</ul>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 07 · Open questions                                                 */
/* ------------------------------------------------------------------ */

function renderQuestions(): string {
  const items = questions
    .map(
      (q, i) => `<div class="q-item${i === 0 ? " is-open" : ""}">
        <h3 class="q-heading">
          <button class="q-btn" type="button" id="q-btn-${q.id}" aria-expanded="${i === 0}" aria-controls="q-panel-${q.id}">
            <span class="q-no">Q${String(i + 1).padStart(2, "0")}</span>
            <span class="q-text">${q.title}</span>
            <span class="q-icon" aria-hidden="true">${icons.plus}</span>
          </button>
        </h3>
        <div class="q-panel" id="q-panel-${q.id}" role="region" aria-labelledby="q-btn-${q.id}"${i === 0 ? "" : " inert"}>
          <div class="q-panel-inner"><p>${q.body}</p></div>
        </div>
      </div>`,
    )
    .join("");

  return `<section class="section questions" id="questions" aria-labelledby="questions-title">
    <div class="container questions-grid">
      <aside class="questions-aside reveal">
        <p class="sec-eyebrow"><span class="sec-no">07</span><span class="sec-line" aria-hidden="true"></span><span>开放问题</span></p>
        <h2 class="sec-title" id="questions-title">尚未回答的问题</h2>
        <p class="sec-lead">官方 README 列出了十个仍在思考中的开放问题——从效应系统、契约可读性，到内核开发与包管理。</p>
        <div class="aside-card">
          <p>这些问题是研究议程的一部分。完整上下文与可能的更新，请以官方仓库为准。</p>
          ${extLink(links.readme, "在 GitHub 阅读 README")}
        </div>
      </aside>
      <div class="q-list reveal">${items}</div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* 08 · Acknowledgments                                                */
/* ------------------------------------------------------------------ */

function renderAcknowledgments(): string {
  const cards = acknowledgments
    .map(
      (a, i) => `<article class="ack-card reveal" style="--reveal-delay:${(i % 2) * 0.06}s">
        <div class="ack-head">
          <span class="ack-no" aria-hidden="true">A${String(i + 1).padStart(2, "0")}</span>
          <h3 class="ack-title">${a.title}</h3>
          <span class="ack-en">${a.en}</span>
        </div>
        <p class="ack-desc">${a.desc}</p>
      </article>`,
    )
    .join("");

  return `<section class="section ack" id="acknowledgments" aria-labelledby="ack-title">
    <div class="container">
      ${sectionHead(
        "08",
        "致谢",
        "ack-title",
        "站在数十年的研究之上",
        "Rattle 建立在编程语言社区数十年的工作之上。我们最需要感谢的是——",
      )}
      <div class="ack-grid">${cards}</div>
      <p class="ack-foot reveal">完整列表见 ${extLink(links.relatedWork, "Rattle 的相关工作")}、${extLink(links.anttSources, "AnTT 的文献来源")} 与 ${extLink(links.notice, "NOTICE")}。</p>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function renderFooter(): string {
  const siteNav = navItems
    .slice(0, 5)
    .map((item) => `<li><a class="flink" href="#${item.id}">${item.label}</a></li>`)
    .join("");
  const deepNav = navItems
    .slice(5)
    .map((item) => `<li><a class="flink" href="#${item.id}">${item.label}</a></li>`)
    .join("");

  return `<footer class="site-footer" id="license">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand brand--footer" href="#top" aria-label="Rattle，回到顶部">
            <span class="brand-mark">${logoMark}</span>
            <span class="brand-word">Rattle<span class="brand-dot">.</span></span>
          </a>
          <p class="footer-tagline">类 Rust 的依值类型语言。对通用程序进行端到端验证，从源代码直到可执行文件的字节。</p>
          <a class="footer-repo" href="${links.repo}" target="_blank" rel="noopener noreferrer">${icons.github}<span>github.com/anthropics/rattle</span></a>
        </div>
        <nav class="footer-col" aria-label="站内导航">
          <h3>站内导航</h3>
          <ul>${siteNav}</ul>
        </nav>
        <nav class="footer-col" aria-label="深入阅读">
          <h3>深入阅读</h3>
          <ul>${deepNav}</ul>
        </nav>
        <nav class="footer-col" aria-label="官方资源">
          <h3>官方资源</h3>
          <ul>
            <li>${extLink(links.rattleGuide, "Rattle 语言指南", "flink")}</li>
            <li>${extLink(links.anttPrimer, "AnTT 入门读本", "flink")}</li>
            <li>${extLink(links.threatModel, "威胁模型", "flink")}</li>
            <li>${extLink(links.license, "Apache-2.0 许可证", "flink")}</li>
          </ul>
        </nav>
      </div>
      <div class="footer-legal">
        <p>Copyright © 2026 Anthropic PBC · 代码基于 <a href="${links.license}" target="_blank" rel="noopener noreferrer">Apache License 2.0</a> 许可，除非某个文件夹的 <a href="${links.notice}" target="_blank" rel="noopener noreferrer">NOTICE</a> 或许可证文件另有说明。</p>
      </div>
      <div class="footer-bottom">
        <span>内容来源：Rattle 官方 README</span>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------------ */
/* Assembly                                                            */
/* ------------------------------------------------------------------ */

export function renderApp(): string {
  return `${renderHeader()}
  <main id="main">
    ${renderHero()}
    ${renderNoticeBand()}
    ${renderGoals()}
    ${renderOverview()}
    ${renderArtifacts()}
    ${renderDemos()}
    ${renderStart()}
    ${renderSecurity()}
    ${renderQuestions()}
    ${renderAcknowledgments()}
  </main>
  ${renderFooter()}
  <button class="back-to-top" id="back-to-top" type="button" aria-label="回到顶部">${icons.arrowUpRight}</button>`;
}
