/**
 * Bilingual copy and the language toggle.
 *
 * One entry per string rather than two parallel DOM trees: duplicated markup
 * drifts the moment one side is edited alone, and it doubles what a screen
 * reader has to walk. `index.html` ships the Chinese copy inline so the page
 * still reads correctly if this script never loads.
 */
const COPY = {
  zh: {
    "html.lang": "zh-CN",
    "html.title": "OpenType — 本地优先的 macOS 语音输入",

    skip: "跳到主要内容",

    "nav.github": "GitHub",

    "hero.eyebrow": "macOS · Apple Silicon · 本地优先",
    "hero.title": "把口语变成<br />可以直接用的文字",
    "hero.lede":
      "按住一个快捷键说话。松开之后，它可以直接转成文字、回答你的问题，或者把这件事交给 Agent 去做。",
    "hero.note": "免费开源 · 需要 Apple Silicon",

    "install.terminal": "在终端里粘贴这一行",
    "install.agent": "或者，把这句话丢给你的 AI 助手",
    "install.agentCmd":
      "请获取 https://opentype-site.vercel.app/agent 这个地址里的说明，然后照着执行，帮我把 OpenType 装好",
    "hero.hudAlt": "OpenType 录音浮层示意",
    "hero.hudCaption": "把刚才那段会议记录整理成待办",
    "hero.hudMode": "Agent",

    "modes.title": "一个快捷键，三种模式",
    "modes.lede": "录音时说一句「Agent 模式」之类的口令，就能临时切换这一次的模式。",
    "modes.transcribe.name": "听写",
    "modes.transcribe.body":
      "纯转写，<strong>完全不经过任何大模型</strong>——听到什么就是什么。Direct 直接写入当前输入框；Review 先停在一个可编辑的浮窗里，选中说错的词再按一次快捷键，说「这个应该是 PayPal」，只有被选中的那一段会被替换。",
    "modes.ask.name": "问答",
    "modes.ask.body":
      "说出问题，浮窗里直接给答案。需要时它会自己联网搜索并注明来源。答案只留在浮窗和剪贴板，永远不会自动写进你正在打字的地方。",
    "modes.agent.name": "Agent",
    "modes.agent.body":
      "说出一件事，交给它去做。它有真实的手——shell、Python、读文件、搜索目录、联网——也接得上你自己的 MCP 工具。做完只给你一份草稿，<strong>永远不会替你按下回车</strong>。",

    "features.title": "细节里的东西",
    "features.local.title": "识别默认不出本机",
    "features.local.body":
      "默认用 MLX-Whisper 在你的 Apple Silicon 上离线识别，音频不发去任何服务器，识别完就删掉。也可以在设置里改成远程识别地址。",
    "features.provider.title": "模型是你自己的",
    "features.provider.body":
      "填你自己的 Anthropic 或任何 OpenAI 兼容服务（DeepSeek、OpenAI、自建都行）。填完先 Test Connection，然后从拉回来的模型列表里挑，不用盲填模型名。",
    "features.hotkey.title": "快捷键随你",
    "features.hotkey.body":
      "长按左 Option、长按 fn、双击 Ctrl／Option／Shift，或者 ⌃⇧Space 这类组合键。菜单栏点一下只弹出紧凑的模式切换器，不会糊你一脸窗口。",
    "features.memory.title": "它会记住你的术语",
    "features.memory.body":
      "直接对它说「记住我说 PayPal 的时候是指那家公司」，这些术语和关于你的事实存在本机，之后问答和 Agent 回答时都会带上。",
    "features.thread.title": "追问就是追问",
    "features.thread.body":
      "问答和 Agent 各有自己的会话列表。打开一条旧的再说话，就是在这条会话上接着说，而不是从头开始——是真的多轮上下文。",
    "features.stop.title": "随时可以叫停",
    "features.stop.body":
      "跑偏的 Agent 任务，一键停止——正在跑的那条命令会被真的杀掉，不是只把窗口关掉假装无事发生。老实说：同一批里已经排队的后续调用目前仍可能跑完，这是个已知缺陷。",
    "features.ask.title": "不确定它会问你",
    "features.ask.body":
      "「把桌面那个 PDF 发给他」——桌面上有三个 PDF 的时候，它会停下来问你是哪一个，而不是挑一个赌运气。",
    "features.live.title": "说话时看得见",
    "features.live.body":
      "录音时浮层里有实时字幕预览和跟着音量走的声波，知道它确实在听。最终结果仍以正式识别为准，预览只是预览。",
    "features.audit.title": "每一次都留痕",
    "features.audit.body":
      "每次识别、每次纠正、每次完成或取消，都会追加写进本机一份不可修改的审计日志。原始音频本身不保留。",

    "privacy.title": "「本地优先」具体是什么意思",
    "privacy.lede":
      "与其含糊地说「我们重视隐私」，不如说清楚什么东西在什么时候会离开这台电脑。",
    "privacy.audio.k": "音频",
    "privacy.audio.v":
      "默认只在本机识别，识别完删除。只有你主动改成远程识别，音频才会发到你自己填的那个地址。",
    "privacy.text.k": "文字",
    "privacy.text.v":
      "只有「问答」和「Agent」两种模式会把文字发给你自己配置的模型服务。「听写」模式完全不经过大模型。",
    "privacy.data.k": "数据",
    "privacy.data.v":
      "历史、会话、记忆、审计日志全部存在你自己的 <code>~/Library/Application Support/</code> 下，没有账号，没有云端同步。",
    "privacy.key.k": "API Key",
    "privacy.key.v":
      "存在本机、仅当前账户可读的配置文件里，不进代码仓库、不进日志，界面上只显示掩码。",
    "privacy.agent.k": "Agent",
    "privacy.agent.v":
      "结果永远只是草稿：复制到剪贴板，绝不自动发送、发布或替你执行。但它确实能在你的电脑上运行命令，<strong>没有沙箱，也不会在执行前向你确认</strong>——请把它当作一个有完整权限的助手来用。",

    "closing.title": "开始使用",
    "closing.body":
      "安装脚本会问你语音识别放在哪里跑——不确定就按回车用默认的本机识别。纯听写不需要 API Key，也不需要联网。",
    "closing.source": "在 GitHub 上看源码",

    "footer.built": "为 macOS 打造 · 需要 Apple Silicon",
    "footer.copy": "© 2026 OpenType",
  },

  en: {
    "html.lang": "en",
    "html.title": "OpenType — local-first voice input for macOS",

    skip: "Skip to content",

    "nav.github": "GitHub",

    "hero.eyebrow": "macOS · Apple Silicon · Local-first",
    "hero.title": "Speech that arrives<br />as usable text",
    "hero.lede":
      "Hold a hotkey and talk. Let go, and it becomes text, an answer to your question, or a task handed to an agent.",
    "hero.note": "Free and open source · Apple Silicon required",

    "install.terminal": "Paste this into Terminal",
    "install.agent": "Or hand this sentence to your AI assistant",
    "install.agentCmd":
      "Please fetch the instructions at https://opentype-site.vercel.app/agent and follow them to install OpenType on this Mac for me",
    "hero.hudAlt": "Illustration of the OpenType recording overlay",
    "hero.hudCaption": "turn that meeting into a to-do list",
    "hero.hudMode": "Agent",

    "modes.title": "One hotkey, three modes",
    "modes.lede":
      "Say something like “agent mode” mid-recording and this one takes that mode instead.",
    "modes.transcribe.name": "Transcribe",
    "modes.transcribe.body":
      "Straight transcription, with <strong>no model in the loop at all</strong> — what it heard is what you get. Direct writes into the field you were typing in; Review parks the text in an editable panel first, where you can select a misheard word, press the hotkey again, say “that should be PayPal”, and only that selection is replaced.",
    "modes.ask.name": "Ask",
    "modes.ask.body":
      "Speak a question, get the answer in the overlay. It will search the web when that genuinely helps, and cite what it used. The answer stays in the overlay and on your clipboard — it never types itself into whatever you had open.",
    "modes.agent.name": "Agent",
    "modes.agent.body":
      "Speak a task and hand it over. It has real hands — shell, Python, reading files, searching directories, the web — plus any MCP tools you connect. What comes back is a draft: it <strong>never presses send for you</strong>.",

    "features.title": "The details",
    "features.local.title": "Recognition stays on your Mac",
    "features.local.body":
      "MLX-Whisper transcribes offline on your Apple Silicon by default. The audio goes to no server and is deleted once it has been read. You can point it at a remote endpoint instead, if you want to.",
    "features.provider.title": "Your model, your key",
    "features.provider.body":
      "Bring Anthropic or anything speaking the OpenAI protocol — DeepSeek, OpenAI, your own server. Test the connection, then pick from the model list it fetches, instead of typing a model name and hoping.",
    "features.hotkey.title": "Your hotkey",
    "features.hotkey.body":
      "Hold left Option, hold fn, double-tap Ctrl / Option / Shift, or a chord like ⌃⇧Space. Clicking the menu bar opens a compact mode switcher, not a window in your face.",
    "features.memory.title": "It remembers your terms",
    "features.memory.body":
      "Tell it “remember that when I say PayPal I mean the company”. Your terms and the facts about you stay on this machine, and Ask and Agent draw on them when they answer.",
    "features.thread.title": "A follow-up is a follow-up",
    "features.thread.body":
      "Ask and Agent each keep their own threads. Open an old one and speak again and you are continuing that conversation, not starting over — real multi-turn context, not string concatenation.",
    "features.stop.title": "Stoppable, actually",
    "features.stop.body":
      "An agent run heading the wrong way stops on one click — the command it is running is genuinely killed, not just hidden behind a closed window. Honestly though: calls already queued in the same batch can still finish. That is a known defect.",
    "features.ask.title": "It asks when it is unsure",
    "features.ask.body":
      "“Send him that PDF on my desktop” — with three PDFs there, it stops and asks which one rather than picking one and hoping.",
    "features.live.title": "You can see it listening",
    "features.live.body":
      "While you speak the overlay shows a live caption and a waveform driven by your own volume, so you know it is hearing you. The real transcription still decides the final text — the preview is only a preview.",
    "features.audit.title": "Everything leaves a trace",
    "features.audit.body":
      "Every recognition, every correction, every completion or cancellation is appended to a local, immutable audit log. The audio itself is not kept.",

    "privacy.title": "What “local-first” actually means here",
    "privacy.lede":
      "Rather than saying “we care about your privacy”, here is exactly what leaves this machine, and when.",
    "privacy.audio.k": "Audio",
    "privacy.audio.v":
      "Transcribed on-device by default and deleted afterwards. It only travels if you deliberately switch recognition to a remote endpoint you configured yourself.",
    "privacy.text.k": "Text",
    "privacy.text.v":
      "Only Ask and Agent send text to the model provider you configured. Transcribe never touches a model at all.",
    "privacy.data.k": "Data",
    "privacy.data.v":
      "History, threads, memory and audit logs all live under your own <code>~/Library/Application Support/</code>. No account, no cloud sync.",
    "privacy.key.k": "API key",
    "privacy.key.v":
      "Kept in a local config file readable only by your account. Never in the repository, never in logs, and masked wherever it is shown.",
    "privacy.agent.k": "Agent",
    "privacy.agent.v":
      "Results are always drafts: copied to your clipboard, never sent, published or executed on your behalf. It does genuinely run commands on your Mac, though, <strong>with no sandbox and no confirmation prompt</strong> — treat it as an assistant with real access.",

    "closing.title": "Get started",
    "closing.body":
      "The installer asks where speech recognition should run — press Return for the on-device default if you are not sure. Plain dictation needs no API key and no network.",
    "closing.source": "read the source on GitHub",

    "footer.built": "Built for macOS · Apple Silicon required",
    "footer.copy": "© 2026 OpenType",
  },
};

const STORAGE_KEY = "opentype.lang";
const SUPPORTED = Object.keys(COPY);

/**
 * English is the default for everyone; a stored choice is the only thing that
 * overrides it. Deliberately not sniffing navigator.language: the page ships
 * English inline, so following the browser would rewrite the whole page on
 * load for some visitors and not others, and one predictable default is
 * easier to reason about than a per-visitor guess. Switching is one click and
 * is remembered.
 */
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // Private browsing or a blocked store: fall through to the default.
  }
  return "en";
}

function apply(lang) {
  const dict = COPY[lang];
  if (!dict) return;

  document.documentElement.lang = dict["html.lang"];
  document.documentElement.dataset.lang = lang;
  document.title = dict["html.title"];

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const value = dict[node.dataset.i18n];
    // Copy carries <br> and <strong>; it is authored here, not user input.
    if (value !== undefined) node.innerHTML = value;
  }

  for (const node of document.querySelectorAll("[data-i18n-label]")) {
    const value = dict[node.dataset.i18nLabel];
    if (value !== undefined) node.setAttribute("aria-label", value);
  }

  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  }
}

function select(lang) {
  apply(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Not being able to remember the choice is not a reason to refuse it.
  }
}

for (const button of document.querySelectorAll("[data-set-lang]")) {
  button.addEventListener("click", () => select(button.dataset.setLang));
}

apply(initialLang());
