/**
 * Bilingual copy and the language toggle.
 *
 * One entry per string rather than two parallel DOM trees: duplicated markup
 * drifts the moment one side is edited alone, and it doubles what a screen
 * reader has to walk. `index.html` and `releases.html` ship the English copy
 * inline so each page still reads correctly if this script never loads.
 */
const COPY = {
  zh: {
    "html.lang": "zh-CN",
    "html.title": "OpenType — 本地优先的 macOS 语音输入",

    skip: "跳到主要内容",

    "nav.github": "GitHub",
    "nav.releases": "更新日志",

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
    "hero.updates": '1.2.0 有什么变化：<a href="releases.html">看更新日志</a>。',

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

    "releases.html.title": "更新日志 — OpenType",
    "releases.back": "← 回到 OpenType",
    "releases.eyebrow": "更新日志",
    "releases.title": "每个版本都改了什么",
    "releases.lede":
      "按时间倒序排列，为想知道「要不要装」「要不要更新」的人做了精简。完整说明和下载都在 GitHub 上。",
    "releases.current": "当前版本",
    "releases.fullNotes": "完整说明与下载见 GitHub →",
    "releases.heading.fixed": "修复",
    "releases.heading.new": "新增",
    "releases.heading.knownGaps": "已知未做",

    "releases.120.date": "2026年8月25日",
    "releases.120.summary":
      "修的是「产品不再做它说它在做的事」——一张接口全是空的追问卡片、一段停不下来的录音，还有四处类似的问题。",
    "releases.120.fixed.1":
      "问答卡片的追问功能是死的：文本框、麦克风按钮、「展开说说」「换个说法」都没接上任何东西，打完字按回车什么都不会发生。",
    "releases.120.fixed.2":
      "点麦克风按钮开始的录音停不下来：能停止的按钮被一个写着「松开结束」的胶囊盖住了，而那是一个你从没按过的键。现在这种录音会显示「点击结束」。",
    "releases.120.fixed.3":
      "MCP 服务器改完保存后立刻生效，而且只重连真正改动过的那一台——不会因为改一台，其余几台的工具都跟着断线几秒。",
    "releases.120.fixed.4":
      "「重置输入历史」现在真的会清掉那份记录每次提问和任务前 ~200 字的调试日志。它以前会在一次「不可撤销」的重置后原样留在磁盘上；这份日志也补上了正经的文件权限和 5 MB 大小上限。",
    "releases.120.fixed.5": "记忆整理出了问题，现在可以回滚了——从最近的一次开始，一次退一步。",
    "releases.120.fixed.6":
      "「平均等待」不再把你在 Review 面板里阅读、修改的时间算作系统延迟；听写和问答也不再合并成一个数字。",
    "releases.120.gaps.1":
      "Anthropic 作为模型提供方、远程 Whisper、真实 MCP server——这三条还没有在真实链路上验证过，都需要真实密钥或硬件才能验证。",
    "releases.120.gaps.2": "MCP 保存时如果连接失败，现在还是要重新打开面板才能看到。",

    "releases.110.date": "2026年8月15日",
    "releases.110.summary":
      "1.1.0 修的是「产品不再告诉你它在做什么」——现在它会说清楚自己在做什么，也会告诉你它悄悄学到了什么。",
    "releases.110.fixed.1":
      "首次启动那次沉默的 ~460 MB 模型下载，看起来像卡死了，现在会显示进度。下载期间说的话也会被留着，等模型就绪再识别，不会被丢掉。",
    "releases.110.fixed.2":
      "词典学习现在看得见了：被改写过的听写结果会说明改了几个词、改了哪些；一次纠正会告诉你它教会了词典什么；猜错的别名也可以撤销。",
    "releases.110.fixed.3":
      "那个有 27 种语言可选的听写语言选择器，以前选了也不会改变识别结果，现在真的会生效。",
    "releases.110.fixed.4":
      "启动时悄悄超时的 MCP 工具服务器，以前看起来和正常工作的一模一样，现在那一行会告诉你发生了什么、为什么。",
    "releases.110.new.1":
      "选用哪个模型现在能在设置里改，而不是只能通过打包后的应用根本设不了的环境变量。",
    "releases.110.new.2":
      "新增：有新版本会提醒你、开机自启、英文界面、可以搜索、逐条删除、导出的历史记录。终端不再接收自动插入的听写内容，因为在终端里一个换行就是一条命令。",

    "releases.100.date": "2026年8月15日",
    "releases.100.summary":
      "会学习你的术语的听写、按新设计重做的主窗口，还有看得见、配得了的 Agent 工具。",
    "releases.100.new.1":
      "你的术语词典现在会在识别前提示语音引擎，识别后再校正结果；在面板里改一个词，这个修正会被记住，而不是用完就扔。",
    "releases.100.new.2":
      "新增可选的「轻整理」听写：靠固定规则去掉口头禅、修正空格，不经过模型，跟纯听写一样私密、一样快。",
    "releases.100.new.3":
      "主窗口按新设计重做：一个侧边栏加一个主区域，取代了原来五个平起平坐的标签页；在打开的会话里再说一句，是接着说，不是从头开始。",
    "releases.100.new.4":
      "Agent 内置的工具集在设置里可以看到，MCP 服务器可以在界面里增删，会删除或覆盖文件的命令现在会先问你。",
    "releases.100.fixed.1":
      "部分热键预设下模式切换完全不起作用；一台有问题的 MCP server 会让整个应用起不来；听写内容会经由记忆整理悄悄传到云端，与「听写不经过模型」的承诺相悖。",
    "releases.100.note":
      "值得说清楚的是：这是一次大规模重写，不是所有部分都手动跑过。重做的窗口和模式切换在真机上跑过、确认可用。语音纠错、Agent 工具页、连接真实 MCP server 这三处只过了自动化测试，没有人手动走完整流程——如果要挑毛病，从这三处开始。",

    "footer.built": "为 macOS 打造 · 需要 Apple Silicon",
    "footer.copy": "© 2026 OpenType",
  },

  en: {
    "html.lang": "en",
    "html.title": "OpenType — local-first voice input for macOS",

    skip: "Skip to content",

    "nav.github": "GitHub",
    "nav.releases": "Releases",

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
    "hero.updates": 'New in 1.2.0: <a href="releases.html">what changed</a>.',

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

    "releases.html.title": "Release notes — OpenType",
    "releases.back": "← Back to OpenType",
    "releases.eyebrow": "Release notes",
    "releases.title": "What changed, release by release",
    "releases.lede":
      "Newest first, condensed for someone deciding whether to install or update. The full notes and the download for each version are on GitHub.",
    "releases.current": "Current",
    "releases.fullNotes": "Full notes and download on GitHub →",
    "releases.heading.fixed": "Fixed",
    "releases.heading.new": "New",
    "releases.heading.knownGaps": "Known gaps",

    "releases.120.date": "August 25, 2026",
    "releases.120.summary":
      "Fixes for things the product claimed to do and didn't — a follow-up card wired to nothing, a recording with no visible way to stop, and four more like it.",
    "releases.120.fixed.1":
      "The Ask result card's follow-up controls — the text box, the microphone button, \"say more,\" \"rephrase\" — were wired to nothing. Typing an answer and pressing Return did nothing at all.",
    "releases.120.fixed.2":
      "A recording started by that microphone button had no visible way to stop: the button was hidden under a pill reading \"release to finish,\" a key you never pressed. It now says \"click to finish\" instead.",
    "releases.120.fixed.3":
      "Saved MCP server changes now take effect immediately, and only the server you actually edited reconnects — changing one no longer drops every other server's tools for a few seconds.",
    "releases.120.fixed.4":
      "\"Reset input history\" now actually clears the debug log that kept the first ~200 characters of every question and task. It used to survive a reset the dialog called irreversible; that log also got real file permissions and a 5 MB cap.",
    "releases.120.fixed.5":
      "A bad memory-consolidation run can now be rolled back, most recent first, one run at a time.",
    "releases.120.fixed.6":
      "The \"average wait\" stat no longer counts time spent reading and editing in the Review panel as system latency, and dictation and Ask times are no longer averaged into one number.",
    "releases.120.gaps.1":
      "Anthropic as a provider, remote Whisper, and a real MCP server are all still unverified end to end — each needs a real key or real hardware to exercise.",
    "releases.120.gaps.2":
      "A save-time MCP connection failure still doesn't show up until you close and reopen the panel.",

    "releases.110.date": "August 15, 2026",
    "releases.110.summary":
      "A product that had stopped telling you what it was doing. This release makes it say so, and shows what it has quietly learned.",
    "releases.110.fixed.1":
      "The silent first-run download of the ~460 MB speech model — which looked like a hung app — now shows progress. You can talk while it downloads; your words wait for the model instead of being dropped.",
    "releases.110.fixed.2":
      "Dictionary learning is now visible: a rewritten transcript says how many words it changed and which, a correction says what it taught, and a wrong guess can be undone.",
    "releases.110.fixed.3":
      "The 27-language transcription picker used to change nothing about the result. It now actually reaches the recognizer.",
    "releases.110.fixed.4":
      "An MCP tool server that silently timed out at startup used to look identical to one that worked. The row now says which happened, and why.",
    "releases.110.new.1":
      "Model choice moved into Settings, instead of only being set through an environment variable a packaged app can't set.",
    "releases.110.new.2":
      "Update notifications, launch at login, an English interface, and history you can search, delete one entry at a time, and export. Terminals stopped receiving auto-inserted dictation, since a pasted newline there is a command.",

    "releases.100.date": "August 15, 2026",
    "releases.100.summary":
      "Dictation that learns your terms, a main window rebuilt around what you came to do, and agent tools you can actually see and configure.",
    "releases.100.new.1":
      "Your entity dictionary now biases speech recognition before it transcribes and rewrites the result afterward, and a correction teaches the dictionary instead of being thrown away.",
    "releases.100.new.2":
      "An optional \"tidy\" cleanup: filler words and spacing fixed by plain rules, no model call, so it stays as private and as fast as plain dictation.",
    "releases.100.new.3":
      "The main window was rebuilt: a sidebar and one main view instead of five equal tabs, with conversations you can continue instead of restarting.",
    "releases.100.new.4":
      "The agent's built-in toolset is listed in Settings, MCP servers can be added and removed from the UI, and commands that delete or overwrite files now ask before running.",
    "releases.100.fixed.1":
      "Mode switching didn't work at all on some hotkey presets, one bad MCP server could stop the whole app from starting, and dictation was quietly reaching the cloud through memory consolidation despite the promise that dictation never touches a model.",
    "releases.100.note":
      "Worth being honest about: this was a large rewrite, and not all of it was hand-run. The rebuilt window and mode switching were run and seen working on a real Mac. Voice correction, the Agent tools screen, and connecting a real MCP server were covered by automated tests but not exercised end to end by a person — those are the areas to be suspicious of.",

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

  // Each page can point at its own title key via data-i18n-title on <html>
  // (index.html has none, so it keeps the shared "html.title" default).
  const titleKey = document.documentElement.dataset.i18nTitle || "html.title";
  const title = dict[titleKey];
  if (title !== undefined) document.title = title;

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
