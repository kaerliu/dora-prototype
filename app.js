const navTitle = document.getElementById("nav-title");
const navBar = document.getElementById("nav-bar");
const navSidebar = document.getElementById("nav-sidebar");
const navNewChat = document.getElementById("nav-new-chat");
const navTimer = document.getElementById("nav-timer");
const phone = document.getElementById("phone");
const screen = document.getElementById("screen");
const inputArea = document.getElementById("input-area");
const sidebarRoot = document.getElementById("sidebar-root");
const sidebarMask = document.getElementById("sidebar-mask");
const sidebarPanel = document.getElementById("sidebar-panel");
const sbSidebarHome = document.getElementById("sb-sidebar-home");
const historyRoot = document.getElementById("history-root");
const historyBack = document.getElementById("history-back");
const historyList = document.getElementById("history-list");
const navHistory = document.getElementById("nav-history");
let currentState = "list";
let streamToken = 0;

function closeSidebar() {
  phone.classList.remove("sidebar-open");
  sidebarRoot.setAttribute("aria-hidden", "true");
  navSidebar.setAttribute("aria-expanded", "false");
}

function openSidebar() {
  closeHistory();
  phone.classList.add("sidebar-open");
  sidebarRoot.setAttribute("aria-hidden", "false");
  navSidebar.setAttribute("aria-expanded", "true");
}

function closeHistory() {
  phone.classList.remove("phone-history-open");
  if (historyRoot) {
    historyRoot.setAttribute("aria-hidden", "true");
  }
}

function openHistory() {
  if (currentState === "list") return;
  closeSidebar();
  phone.classList.add("phone-history-open");
  if (historyRoot) {
    historyRoot.setAttribute("aria-hidden", "false");
  }
  window.requestAnimationFrame(() => {
    if (historyBack) historyBack.focus();
  });
}

const states = {
  list: {
    title: "Data Agent",
    body: `
      <div class="search">搜索</div>
      <div class="section-title">最新上线</div>
      <article class="card" data-jump="chat">
        <div class="card-head">
          <div class="card-icon"></div>
          <div class="card-main">
            <h3>某个Agent的名字</h3>
            <div class="card-meta">最新发布时间：2026-02-21</div>
          </div>
        </div>
        <div class="card-desc">描述描述描述描述描述描述描述描述描述描述描述描述描述述描述描述描述描述描述描述描述描述描述描述...</div>
      </article>
      <div class="section-title">全部智能体</div>
      <article class="card" data-jump="chat">
        <div class="card-head">
          <div class="card-icon"></div>
          <div class="card-main"><h3>某个Agent的名字1</h3><div class="card-meta">最新发布时间：2026-02-21</div></div>
        </div>
        <div class="card-desc">描述描述描述描述描述描述描述描述描述描述描述描述描述述描述描述描述描述描述描述描述描述描述描述...</div>
      </article>
      <article class="card">
        <div class="card-head">
          <div class="card-icon"></div>
          <div class="card-main"><h3>某个Agent的名字2</h3><div class="card-meta">最新发布时间：2026-02-21</div></div>
        </div>
        <div class="card-desc">描述描述描述描述描述描述描述描述描述描述描述描述描述述描述描述描述描述描述描述描述描述描述描述...</div>
      </article>
      <article class="card">
        <div class="card-head">
          <div class="card-icon"></div>
          <div class="card-main"><h3>帆查查</h3><div class="card-meta">最新发布时间：2026-02-21</div></div>
        </div>
        <div class="card-desc">描述描述描述描述描述描述描述描述描述描述描述描述描述述描述描述描述描述描述描述描述描述描述描述...</div>
      </article>
    `,
    input: "",
  },
  chat: {
    title: "某个Agent的名字1",
    body: `
      <section class="chat-layout">
        <section class="welcome">
          <div class="agent-identity">
            <div class="agent-logo" aria-hidden="true">
              <svg class="agent-logo-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="14" width="4" height="7" rx="1" fill="rgba(9,30,64,0.9)"/>
                <rect x="10" y="10" width="4" height="11" rx="1" fill="rgba(9,30,64,0.9)"/>
                <rect x="17" y="6" width="4" height="15" rx="1" fill="rgba(9,30,64,0.9)"/>
              </svg>
            </div>
            <div class="agent-name">问数</div>
          </div>
          <p>你好，我是问数。这里是用户设置的欢迎语。是以【默认卡片】样式展现的。注意它并不是一条会话消息。</p>
          <div class="tip-list">
            <div>😄你可以问我这些问题：</div>
            <div class="tip-item">做一份【公司】客户画像：工商概况、主营业务...</div>
            <div class="tip-item">做一份【公司】客户画像：工商概况、主营业务...</div>
            <div class="tip-item">做一份【公司】客户画像：工商概况、主营业务...</div>
            <div class="tip-item">做一份【公司】客户画像：工商概况、主营业务...</div>
          </div>
        </section>
      </section>
    `,
    input: `
      <div class="input-box input-activate" data-jump="longInput" role="button" aria-label="打开输入">
        <span class="placeholder">有问题，尽管问</span>
        <button class="send-btn icon-only send-icon" data-jump="longInput" aria-label="发送">
          <svg class="icon-symbol action-icon" aria-hidden="true">
            <use href="#icon-dora-fasong" xlink:href="#icon-dora-fasong"></use>
          </svg>
        </button>
      </div>
      <div class="input-system-gap"></div>
    `,
  },
  schedule: {
    title: "定时任务",
    body: `
      <section class="schedule-layout">
        <header class="schedule-header">
          <button type="button" class="schedule-back" data-jump="chat" aria-label="返回会话">‹</button>
          <h2 class="schedule-title">定时任务</h2>
        </header>
      </section>
    `,
    input: "",
  },
  longInput: {
    title: "某个Agent的名字1",
    body: `
      <div class="longinput-stage">
        <div class="longinput-fill" aria-hidden="true"></div>
        <div class="longinput-bar-outer longinput-slide-input">
          <div class="longinput-bar-inner">
            <div class="longinput-bar-text">
              <p>如果我问了一个问题非常长的问题，腾讯云助手的处理方式是：输入框变高，然后最多展示3行输入框，然后输入的内容在这个3行里出现纵向滚动↕️</p>
            </div>
            <button type="button" class="longinput-send" data-jump="thinking" aria-label="发送">
              <img src="https://www.figma.com/api/mcp/asset/ed108153-7fdc-41af-ba9c-4f8ee969f338" alt="" width="32" height="32" />
            </button>
          </div>
        </div>
        <div class="keyboard longinput-slide-keyboard">
          <p class="keyboard-label">输入法界面</p>
        </div>
      </div>
    `,
    input: "",
  },
  thinking: {
    title: "某个Agent的名字1",
    body: `
      <section class="thinking-layout stream-stage">
        <div class="bubble">
          如果我问了一个问题非常长的问题，发送出去以后还是适应内容高度。
        </div>
        <div class="middle-stream-window" id="middle-stream-window">
          <div class="middle-stream-content" id="middle-stream-content">
            <section class="thinking expanded">
              <h4 data-action="toggle-thinking">思考中 <span class="caret">⌄</span></h4>
              <div class="timeline" id="thinking-timeline">
                <div id="thinking-stream"></div>
              </div>
            </section>
          </div>
        </div>
      </section>
    `,
    input: `
      <div class="input-box">
        <span class="placeholder">有问题，尽管问</span>
        <button class="send-btn icon-only stop-icon" data-jump="result" aria-label="中止">
          <svg class="icon-symbol action-icon" aria-hidden="true">
            <use href="#icon-dora-zhongzhi" xlink:href="#icon-dora-zhongzhi"></use>
          </svg>
        </button>
      </div>
      <div class="input-system-gap"></div>
    `,
  },
  result: {
    title: "某个Agent的名字1",
    body: `
      <section class="result-layout stream-stage">
        <div class="middle-stream-window" id="middle-stream-window">
          <section class="result middle-stream-content" id="middle-stream-content">
          <div class="result-title">
            已完成思考
            <span class="fold-link" data-action="toggle-result-thought">[收起]</span>
          </div>
          <div class="result-thought expanded" id="result-thought">
            <div class="result-thought-collapsed" id="result-thought-stream"></div>
          </div>
          <div class="result-answer" id="result-answer">
            <span id="result-answer-stream"></span>
          </div>
          <div class="actions">
            <button type="button" class="action-icon-btn" aria-label="复制">
              <svg class="icon-symbol action-toolbar-icon" aria-hidden="true">
                <use href="#icon-dora-fuzhi" xlink:href="#icon-dora-fuzhi"></use>
              </svg>
            </button>
            <button type="button" class="action-icon-btn" aria-label="点赞">
              <svg class="icon-symbol action-toolbar-icon" aria-hidden="true">
                <use href="#icon-dora-dianzan" xlink:href="#icon-dora-dianzan"></use>
              </svg>
            </button>
            <button type="button" class="action-icon-btn" aria-label="点踩">
              <svg class="icon-symbol action-toolbar-icon is-down" aria-hidden="true">
                <use href="#icon-dora-dianzan" xlink:href="#icon-dora-dianzan"></use>
              </svg>
            </button>
            <button type="button" class="action-icon-btn" aria-label="分享">
              <svg class="icon-symbol action-toolbar-icon" aria-hidden="true">
                <use href="#icon-dora-fenxiang" xlink:href="#icon-dora-fenxiang"></use>
              </svg>
            </button>
            <button type="button" class="action-icon-btn" aria-label="刷新">
              <svg class="icon-symbol action-toolbar-icon" aria-hidden="true">
                <use href="#icon-dora-shuaxin" xlink:href="#icon-dora-shuaxin"></use>
              </svg>
            </button>
          </div>
          </section>
        </div>
      </section>
    `,
    input: `
      <div class="input-box">
        <span class="placeholder">有问题，尽管问</span>
        <button class="send-btn icon-only send-icon" aria-label="发送">
          <svg class="icon-symbol action-icon" aria-hidden="true">
            <use href="#icon-dora-fasong" xlink:href="#icon-dora-fasong"></use>
          </svg>
        </button>
      </div>
      <div class="input-system-gap"></div>
    `,
  },
};

const thoughtChunks = [
  { kind: "skill", text: "使用技能1：XXXXXX\n" },
  { kind: "step", text: "第1步，XXXXXXX\n" },
  { kind: "body", text: "这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。\n" },
  { kind: "step", text: "第2步，XXXXXXX\n" },
  { kind: "body", text: "这里技能下第2步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第2步的思考产出内容。\n" },
  { kind: "summary", text: "这里是使用【技能1】全部结束后的一句总结。[查看详情]\n" },
  { kind: "skill", text: "使用技能2：XXXXXX\n" },
  { kind: "step", text: "第1步，XXXXXXX\n" },
  { kind: "body", text: "这里技能2下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第2步的思考产出内容。\n" },
  { kind: "summary", text: "这里是使用【技能2】全部结束后的一句总结。[查看详情]" }
];

const finalThoughtText =
  "使用技能1：XXXXXX\n" +
  "第1步，XXXXXXX\n" +
  "这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。\n" +
  "第2步，XXXXXXX\n" +
  "这里技能下第2步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第2步的思考产出内容。\n" +
  "这里是使用【技能1】全部结束后的一句总结。[查看详情]\n" +
  "使用技能2：XXXXXX\n" +
  "第1步，XXXXXXX\n" +
  "这里技能2下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第1步的思考产出内容。采用纯文字“流式输出”的方式呈现思考内容。如果有图片生成或者引用，则另起一行展示。这里技能下第2步的思考产出内容。\n" +
  "这里是使用【技能2】全部结束后的一句总结。[查看详情]";

const finalAnswerHtml =
  "已为你查询到上个月销量最高的商品：<br />" +
  "根据2025年12月的销售数据，销量最高的商品是<br />" +
  "<strong>三全960g奶香馒头</strong><span class=\"tag\">1</span>，其销售数量为 <strong>20,438</strong><br />" +
  "<span class=\"tag\">2</span>。";
const resultAnswerChunks = [
  { text: "已为你查询到上个月销量最高的商品：\n", interval: 24, pause: 220 },
  { text: "根据2025年12月的销售数据，销量最高的商品是\n", interval: 16, pause: 120 },
  { text: "三全960g奶香馒头1，其销售数量为20,438。\n", interval: 12, pause: 100 },
  { text: "2。", interval: 20, pause: 0 }
];

function stopAllStreams() {
  streamToken += 1;
}

function scrollMiddleWindowToBottom() {
  const win = document.getElementById("middle-stream-window");
  if (win) {
    win.scrollTop = win.scrollHeight;
  }
}

function settleResultViewport() {
  const win = document.getElementById("middle-stream-window");
  const content = document.getElementById("middle-stream-content");
  const actions = content ? content.querySelector(".actions") : null;
  if (!win) return;

  const maxScroll = Math.max(0, win.scrollHeight - win.clientHeight);
  if (!content || !actions) {
    const fallbackTop = 374;
    win.scrollTop = Math.min(fallbackTop, maxScroll);
    return;
  }

  // Figma iPhone17-23: actions top is around 524px in content coordinates.
  const desiredActionsTopInViewport = 524;
  const actionTopInContent = actions.offsetTop;
  const targetScroll = actionTopInContent - desiredActionsTopInViewport;
  win.scrollTop = Math.min(maxScroll, Math.max(0, targetScroll));
}

function streamText({ target, text, interval = 35, onDone, allowHtml = false, token }) {
  if (!target) return;
  let i = 0;
  const timer = window.setInterval(() => {
    if (token !== streamToken) {
      window.clearInterval(timer);
      return;
    }
    i += 1;
    const next = text.slice(0, i);
    if (allowHtml) {
      target.innerHTML = next;
    } else {
      target.textContent = next;
    }
    scrollMiddleWindowToBottom();
    if (i >= text.length) {
      window.clearInterval(timer);
      if (typeof onDone === "function") onDone();
    }
  }, interval);
}

function startThinkingStream() {
  const localToken = streamToken;
  const streamEl = document.getElementById("thinking-stream");
  const timelineEl = document.getElementById("thinking-timeline");
  if (!streamEl || !timelineEl) return;

  let chunkIndex = 0;
  function pushNextChunk() {
    if (localToken !== streamToken) return;
    if (chunkIndex >= thoughtChunks.length) {
      window.setTimeout(() => {
        if (localToken !== streamToken) return;
        render("result", { streamAnswer: true });
      }, 280);
      return;
    }
    const chunk = thoughtChunks[chunkIndex];
    const chunkInterval = chunk.kind === "body" ? 10 : chunk.kind === "step" ? 18 : 22;
    const chunkPause = chunk.kind === "summary" ? 260 : chunk.kind === "skill" ? 180 : 120;
    let i = 0;
    const timer = window.setInterval(() => {
      if (localToken !== streamToken) {
        window.clearInterval(timer);
        return;
      }
      i += 1;
      streamEl.textContent += chunk.text.slice(i - 1, i);
      timelineEl.scrollTop = timelineEl.scrollHeight;
      scrollMiddleWindowToBottom();
      if (i >= chunk.text.length) {
        window.clearInterval(timer);
        chunkIndex += 1;
        window.setTimeout(pushNextChunk, chunkPause);
      }
    }, chunkInterval);
  }
  pushNextChunk();
}

function startResultStream() {
  const localToken = streamToken;
  const thoughtEl = document.getElementById("result-thought-stream");
  const answerEl = document.getElementById("result-answer-stream");
  if (!thoughtEl || !answerEl) return;

  streamText({
    target: thoughtEl,
    text: finalThoughtText,
    interval: 8,
    token: localToken,
    onDone: () => {
      if (localToken !== streamToken) return;
      let idx = 0;
      function streamAnswerChunk() {
        if (localToken !== streamToken) return;
        if (idx >= resultAnswerChunks.length) {
          answerEl.innerHTML = finalAnswerHtml;
          window.requestAnimationFrame(() => {
            settleResultViewport();
            window.requestAnimationFrame(() => settleResultViewport());
          });
          return;
        }
        const part = resultAnswerChunks[idx];
        const current = answerEl.textContent || "";
        streamText({
          target: answerEl,
          text: current + part.text,
          interval: part.interval,
          token: localToken,
          onDone: () => {
            if (localToken !== streamToken) return;
            idx += 1;
            window.setTimeout(streamAnswerChunk, part.pause);
          }
        });
      }
      streamAnswerChunk();
    }
  });
}

function render(stateKey, options = {}) {
  stopAllStreams();
  const noTransition = !!options.noTransition;
  if (noTransition) {
    phone.classList.add("no-transition");
  }
  const state = states[stateKey];
  currentState = stateKey;
  phone.className = `phone state-${stateKey}`;
  const isList = stateKey === "list";
  const isSchedule = stateKey === "schedule";
  navBar.className = isList ? "nav nav-mode-list" : isSchedule ? "nav nav-mode-hidden" : "nav nav-mode-session";
  navTitle.textContent = options.navTitle != null ? options.navTitle : state.title;
  const transitionClass = noTransition ? "" : "state-transition";
  screen.innerHTML = `<div class="${transitionClass}">${state.body}</div>`;
  inputArea.innerHTML = state.input;

  if (stateKey === "result") {
    const thoughtSlot = document.getElementById("result-thought");
    const answerSlot = document.getElementById("result-answer");
    if (thoughtSlot) {
      thoughtSlot.innerHTML = `<div class="result-thought-collapsed" id="result-thought-stream"></div>`;
    }
    if (answerSlot) {
      answerSlot.innerHTML = `<span id="result-answer-stream"></span>`;
    }
  }

  closeSidebar();
  closeHistory();
  bindJumps();

  if (stateKey === "thinking") {
    startThinkingStream();
  }
  if (stateKey === "result") {
    if (options.streamAnswer) {
      startResultStream();
    } else {
      const thoughtEl = document.getElementById("result-thought-stream");
      const answerEl = document.getElementById("result-answer-stream");
      if (thoughtEl) thoughtEl.textContent = finalThoughtText;
      if (answerEl) answerEl.innerHTML = finalAnswerHtml;
      window.requestAnimationFrame(() => settleResultViewport());
    }
  }

  if (noTransition) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          phone.classList.remove("no-transition");
        }, 120);
      });
    });
  }
}

function bindJumps() {
  [...document.querySelectorAll("[data-jump]")].forEach((el) => {
    el.addEventListener("click", () => render(el.getAttribute("data-jump")));
  });
  const thinkingToggle = document.querySelector("[data-action='toggle-thinking']");
  if (thinkingToggle) {
    thinkingToggle.addEventListener("click", () => {
      const card = thinkingToggle.closest(".thinking");
      card.classList.toggle("expanded");
    });
  }
  const resultToggle = document.querySelector("[data-action='toggle-result-thought']");
  if (resultToggle) {
    resultToggle.addEventListener("click", () => {
      const thought = document.getElementById("result-thought");
      const expanded = thought.classList.toggle("expanded");
      resultToggle.textContent = expanded ? "[收起]" : "[展开]";
    });
  }
}

navSidebar.addEventListener("click", () => openSidebar());
if (navNewChat) {
  navNewChat.addEventListener("click", () => render("chat"));
}
if (navHistory) {
  navHistory.addEventListener("click", () => openHistory());
}
if (navTimer) {
  navTimer.addEventListener("click", () => render("schedule", { noTransition: true }));
}
if (historyBack) {
  historyBack.addEventListener("click", () => closeHistory());
}
if (historyList) {
  historyList.addEventListener("click", (event) => {
    const row = event.target.closest(".history-row[data-history-jump]");
    if (!row) return;
    historyList.querySelectorAll(".history-row").forEach((r) => {
      r.classList.remove("history-row--active");
    });
    row.classList.add("history-row--active");
    const label = row.querySelector(".history-row-text");
    const title = label ? label.textContent.trim() : states.chat.title;
    closeHistory();
    render(row.getAttribute("data-history-jump") || "chat", { navTitle: title });
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!phone.classList.contains("phone-history-open")) return;
  event.preventDefault();
  closeHistory();
});
sidebarMask.addEventListener("click", () => closeSidebar());
if (sbSidebarHome) {
  sbSidebarHome.addEventListener("click", () => render("list"));
}
sidebarPanel.addEventListener("click", (event) => {
  const newChatTrigger = event.target.closest(".sb-new-chat");
  if (newChatTrigger) {
    render("chat");
    return;
  }
  const scheduleTrigger = event.target.closest(".sb-schedule-task");
  if (scheduleTrigger) {
    render("schedule");
  }
});

render("list");
